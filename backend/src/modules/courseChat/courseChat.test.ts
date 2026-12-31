import assert from 'node:assert/strict';
import test from 'node:test';
import { authenticate } from '../../middleware/authenticate.js';
import type { PublicUser } from '../../types/user.js';
import { roleAssignmentsService } from '../adminUsers/roleAssignments.service.js';
import { catalogService } from '../catalog/catalog.service.js';
import { auditService } from '../security/audit.service.js';
import { courseChatModerationRepository } from './courseChat.moderation.repository.js';
import { courseChatModerationService } from './courseChat.moderation.service.js';
import { courseChatRepository, type CourseMessageRow } from './courseChat.repository.js';
import { courseChatRoutes } from './courseChat.routes.js';
import { courseChatService } from './courseChat.service.js';

let people = 0;
/** A new person each time, so the limit on fast sending never carries over between tests. */
const person = (role: PublicUser['role'] = 'student'): PublicUser => {
  const n = String(++people).padStart(3, '0');
  return { id: `10000000-0000-4000-8000-000000000${n}`, role, fullName: `Person ${n}`, email: `person${n}@example.com`, createdAt: new Date(), updatedAt: new Date() };
};
const OFFERING = '20000000-0000-4000-8000-000000000001';
const MESSAGE = '30000000-0000-4000-8000-000000000001';
const OTHER_MESSAGE = '30000000-0000-4000-8000-000000000002';

const row = (over: Partial<CourseMessageRow> = {}): CourseMessageRow => ({
  id: MESSAGE, seq: '7', author_user_id: '10000000-0000-4000-8000-000000000999', author_name: 'Autori', body: 'Teksti',
  created_at: new Date('2027-01-10T10:00:00Z'), pinned_at: null, removed_at: null,
  reply_id: null, reply_author_name: null, reply_body: null, reply_removed_at: null, ...over
});

type Audited = { action: string; entityId?: string; metadata?: Record<string, unknown> };
type Options = { enrolled?: boolean; moderator?: boolean; repository?: Record<string, unknown>; moderation?: Record<string, unknown> };

/** Replaces everything that would reach the database. A repository call that a test did not expect fails. */
async function withChat(options: Options, run: (audited: Audited[]) => Promise<void>) {
  const audited: Audited[] = [];
  const unexpected = (target: object) => Object.fromEntries(Object.keys(target).map((key) => [key, async () => assert.fail(`unexpected repository call: ${key}`)]));
  const replaced: Array<[object, Record<string, unknown>]> = [
    [courseChatRepository, { ...unexpected(courseChatRepository), ...options.repository }],
    [courseChatModerationRepository, { ...unexpected(courseChatModerationRepository), isBlocked: async () => false, ...options.moderation }],
    [catalogService, { isEnrolled: async () => options.enrolled ?? false }],
    [roleAssignmentsService, { hasRoleForOffering: async (_id: string, role: string) => role === 'moderator' && (options.moderator ?? false) }],
    [auditService, { record: async (entry: Audited) => { audited.push(entry); return true; } }]
  ];
  const originals = replaced.map(([target]) => ({ ...target }));
  replaced.forEach(([target, values]) => Object.assign(target, values));
  try {
    await run(audited);
  } finally {
    replaced.forEach(([target], index) => Object.assign(target, originals[index]));
  }
}

const rejectsWith = (promise: Promise<unknown>, statusCode: number, code?: string) => assert.rejects(promise, (error: { statusCode?: number; code?: string }) => {
  assert.equal(error.statusCode, statusCode);
  if (code) assert.equal(error.code, code);
  return true;
});

test('every chat route needs an account', () => {
  const stack = (courseChatRoutes as unknown as { stack: Array<{ handle: unknown; route?: unknown }> }).stack;
  assert.equal(stack[0].handle, authenticate);
  assert.equal(stack[0].route, undefined);
});

test('someone who is not in the course gets nothing, admin and mentor accounts included', async () => {
  await withChat({}, async () => {
    for (const user of [person(), person('mentor'), person('admin')]) {
      await rejectsWith(courseChatService.messages(OFFERING, {}, user), 403, 'COURSE_CHAT_FORBIDDEN');
      await rejectsWith(courseChatService.pinned(OFFERING, user), 403, 'COURSE_CHAT_FORBIDDEN');
      await rejectsWith(courseChatService.send(OFFERING, { body: 'x' }, user), 403, 'COURSE_CHAT_FORBIDDEN');
      await rejectsWith(courseChatService.markRead(OFFERING, { cursor: '1' }, user), 403, 'COURSE_CHAT_FORBIDDEN');
      await rejectsWith(courseChatService.pin(OFFERING, MESSAGE, user), 403, 'COURSE_CHAT_FORBIDDEN');
      await rejectsWith(courseChatService.unpin(OFFERING, MESSAGE, user), 403, 'COURSE_CHAT_FORBIDDEN');
    }
    await rejectsWith(courseChatService.messages(OFFERING, {}, undefined), 401);
  });
});

test('a page is oldest first, says if there is more, and has no user ID or e-mail', async () => {
  const student = person();
  let asked: unknown[] = [];
  const messages = async (...args: unknown[]) => { asked = args; return [row({ seq: '9' }), row({ seq: '8', author_user_id: student.id }), row({ seq: '7' })]; };
  await withChat({ enrolled: true, repository: { messages } }, async () => {
    const page = await courseChatService.messages(OFFERING, { limit: '2', before: '10' }, student);
    assert.deepEqual(asked, [OFFERING, '10', 3]);
    assert.deepEqual(page.messages.map((message) => message.cursor), ['8', '9']);
    assert.deepEqual(page.messages.map((message) => message.isMine), [true, false]);
    assert.equal(page.hasMore, true);
    assert.equal(page.canModerate, false);
    assert.equal(page.canWrite, true);
    const text = JSON.stringify(page);
    assert.equal(text.includes(student.id), false);
    assert.equal(text.includes(row().author_user_id), false);
    assert.equal(text.includes('@'), false);
    await rejectsWith(courseChatService.messages(OFFERING, { before: '1; DROP' }, student), 400);
    await rejectsWith(courseChatService.messages(OFFERING, { limit: '1000' }, student), 400);
  });
});

test('a message is trimmed, and an empty or too long one is refused', async () => {
  let saved: Record<string, unknown> | undefined;
  const repository = { create: async (input: Record<string, unknown>) => { saved = input; return MESSAGE; }, find: async () => row() };
  await withChat({ enrolled: true, repository }, async () => {
    const student = person();
    await rejectsWith(courseChatService.send(OFFERING, { body: '   ' }, student), 400);
    await rejectsWith(courseChatService.send(OFFERING, { body: 'x'.repeat(2001) }, student), 400);
    assert.equal(saved, undefined);
    await courseChatService.send(OFFERING, { body: '  Kur e kemi provimin?  ' }, student);
    assert.deepEqual(saved, { offeringId: OFFERING, authorId: student.id, body: 'Kur e kemi provimin?', replyToId: null, clientMessageId: null });
  });
});

test('a reply must belong to the same course', async () => {
  let created = 0;
  const repository = {
    find: async (_offering: string, id: string) => (id === OTHER_MESSAGE ? null : row({ reply_id: MESSAGE, reply_author_name: 'Autori', reply_body: 'x'.repeat(500) })),
    create: async () => { created += 1; return MESSAGE; }
  };
  await withChat({ enrolled: true, repository }, async () => {
    const student = person();
    await rejectsWith(courseChatService.send(OFFERING, { body: 'Po', replyToId: OTHER_MESSAGE }, student), 404, 'COURSE_MESSAGE_NOT_FOUND');
    assert.equal(created, 0);
    const sent = await courseChatService.send(OFFERING, { body: 'Po', replyToId: MESSAGE }, student);
    assert.equal(sent.replyTo?.id, MESSAGE);
    assert.equal(sent.replyTo?.preview?.length, 140);
  });
});

test('sending too fast is refused, for that person only', async () => {
  await withChat({ enrolled: true, repository: { create: async () => MESSAGE, find: async () => row() } }, async () => {
    const student = person();
    await courseChatService.send(OFFERING, { body: 'Një' }, student);
    await rejectsWith(courseChatService.send(OFFERING, { body: 'Dy' }, student), 429, 'COURSE_CHAT_RATE_LIMITED');
    await courseChatService.send(OFFERING, { body: 'Tre' }, person());
  });
});

test('only the moderator pins, and only a real change goes to the audit log', async () => {
  let changed = true;
  const repository = { setPinned: async () => changed, find: async () => row({ pinned_at: new Date('2027-01-11T10:00:00Z') }) };
  await withChat({ enrolled: true, repository }, async () => {
    await rejectsWith(courseChatService.pin(OFFERING, MESSAGE, person()), 403, 'COURSE_CHAT_MODERATOR_ONLY');
    await rejectsWith(courseChatService.unpin(OFFERING, MESSAGE, person()), 403, 'COURSE_CHAT_MODERATOR_ONLY');
  });
  await withChat({ moderator: true, repository }, async (audited) => {
    const moderator = person();
    assert.equal((await courseChatService.pin(OFFERING, MESSAGE, moderator)).pinnedAt, '2027-01-11T10:00:00.000Z');
    changed = false;
    await courseChatService.pin(OFFERING, MESSAGE, moderator);
    changed = true;
    await courseChatService.unpin(OFFERING, MESSAGE, moderator);
    assert.deepEqual(audited.map((entry) => entry.action), ['course_message_pinned', 'course_message_unpinned']);
  });
  await withChat({ moderator: true, repository: { setPinned: async () => false, find: async () => null } }, async () => {
    await rejectsWith(courseChatService.pin(OFFERING, MESSAGE, person()), 404, 'COURSE_MESSAGE_NOT_FOUND');
  });
});

test('the list has every course of the student, with zero when nothing is unread', async () => {
  const original = catalogService.mine;
  const offerings = [{ id: OFFERING }, { id: MESSAGE }];
  (catalogService as unknown as Record<string, unknown>).mine = async () => ({ offerings });
  try {
    await withChat({ repository: { unreadCounts: async () => [{ offering_id: OFFERING, unread: 3 }] } }, async () => {
      const list = await courseChatService.list(person());
      assert.deepEqual(list.map((item) => [item.offering.id, item.unreadCount]), [[OFFERING, 3], [MESSAGE, 0]]);
    });
  } finally {
    catalogService.mine = original;
  }
});

test('a removed message keeps its place but never its text, also inside a reply', async () => {
  const gone = new Date('2027-01-12T10:00:00Z');
  const messages = async () => [row({ id: OTHER_MESSAGE, reply_id: MESSAGE, reply_author_name: 'Autori', reply_body: 'fshehtas', reply_removed_at: gone }), row({ body: 'fshehtas', removed_at: gone })];
  await withChat({ enrolled: true, repository: { messages, find: async () => row({ removed_at: gone }) } }, async () => {
    const page = await courseChatService.messages(OFFERING, {}, person());
    assert.deepEqual(page.messages.map((message) => message.isRemoved), [true, false]);
    assert.equal(JSON.stringify(page).includes('fshehtas'), false);
    await rejectsWith(courseChatService.send(OFFERING, { body: 'Po', replyToId: MESSAGE }, person()), 404, 'COURSE_MESSAGE_NOT_FOUND');
    await rejectsWith(courseChatModerationService.report(OFFERING, MESSAGE, { reason: 'spam' }, person()), 404, 'COURSE_MESSAGE_NOT_FOUND');
  });
});

test('a blocked student reads but does not write', async () => {
  await withChat({ enrolled: true, repository: { messages: async () => [], create: async () => null }, moderation: { isBlocked: async () => true } }, async () => {
    const student = person();
    assert.equal((await courseChatService.messages(OFFERING, {}, student)).canWrite, false);
    await rejectsWith(courseChatService.send(OFFERING, { body: 'x' }, student), 403, 'COURSE_CHAT_BLOCKED');
  });
});

test('anyone in the course can report, with a known reason, but not their own message', async () => {
  const author = person(), student = person();
  let saved: Record<string, unknown> | undefined;
  await withChat({ enrolled: true, repository: { find: async () => row({ author_user_id: author.id }) }, moderation: { report: async (input: Record<string, unknown>) => { saved = input; } } }, async (audited) => {
    await rejectsWith(courseChatModerationService.report(OFFERING, MESSAGE, { reason: 'nuk më pëlqen' }, student), 400);
    await rejectsWith(courseChatModerationService.report(OFFERING, MESSAGE, { reason: 'spam' }, author), 400, 'COURSE_CHAT_OWN_MESSAGE');
    assert.equal(saved, undefined);
    await courseChatModerationService.report(OFFERING, MESSAGE, { reason: 'spam', note: ' reklamë ' }, student);
    assert.deepEqual(saved, { messageId: MESSAGE, reporterId: student.id, reason: 'spam', note: 'reklamë' });
    assert.deepEqual(audited, [], 'who reported must not show up in the admin log');
  });
});

test('students cannot moderate, and people outside the course cannot report', async () => {
  const actions = (user: PublicUser) => [
    () => courseChatModerationService.reports(OFFERING, user),
    () => courseChatModerationService.dismissReports(OFFERING, MESSAGE, user),
    () => courseChatModerationService.remove(OFFERING, MESSAGE, { reason: 'spam' }, user),
    () => courseChatModerationService.blockAuthor(OFFERING, MESSAGE, { reason: 'spam' }, user),
    () => courseChatModerationService.blocks(OFFERING, user),
    () => courseChatModerationService.unblock(OFFERING, MESSAGE, user)
  ];
  await withChat({ enrolled: true }, async () => {
    for (const action of actions(person())) await rejectsWith(action(), 403, 'COURSE_CHAT_MODERATOR_ONLY');
  });
  await withChat({}, async () => {
    for (const action of actions(person('admin'))) await rejectsWith(action(), 403, 'COURSE_CHAT_FORBIDDEN');
    await rejectsWith(courseChatModerationService.report(OFFERING, MESSAGE, { reason: 'spam' }, person()), 403, 'COURSE_CHAT_FORBIDDEN');
  });
});

test('every action of the moderator is logged once, without the text of the message', async () => {
  let changed = true;
  const author = person(), moderator = person();
  const moderation = { remove: async () => changed, dismissReports: async () => changed, unblock: async () => author.id };
  await withChat({ moderator: true, repository: { find: async () => row({ author_user_id: author.id, body: 'fshehtas' }) }, moderation }, async (audited) => {
    await courseChatModerationService.remove(OFFERING, MESSAGE, { reason: 'ofendim' }, moderator);
    await courseChatModerationService.dismissReports(OFFERING, MESSAGE, moderator);
    changed = false;
    await courseChatModerationService.remove(OFFERING, MESSAGE, { reason: 'ofendim' }, moderator);
    await courseChatModerationService.dismissReports(OFFERING, MESSAGE, moderator);
    await courseChatModerationService.unblock(OFFERING, OTHER_MESSAGE, moderator);
    assert.deepEqual(audited.map((entry) => entry.action), ['course_message_removed', 'course_reports_dismissed', 'course_chat_unblocked']);
    assert.deepEqual(audited[0].metadata, { offeringId: OFFERING, reason: 'ofendim' });
    assert.equal(JSON.stringify(audited).includes('fshehtas'), false);
  });
});

test('a moderator does not decide about their own message', async () => {
  const moderator = person();
  await withChat({ moderator: true, repository: { find: async () => row({ author_user_id: moderator.id }) } }, async () => {
    await rejectsWith(courseChatModerationService.dismissReports(OFFERING, MESSAGE, moderator), 403, 'COURSE_CHAT_OWN_MESSAGE');
  });
});

test('blocking finds the author through the message, and never blocks a moderator', async () => {
  const author = person(), moderator = person();
  let blocked: Record<string, unknown> | undefined;
  await withChat({ repository: { find: async () => row({ author_user_id: author.id }) }, moderation: { block: async (input: Record<string, unknown>) => { blocked = input; return true; } } }, async (audited) => {
    const roles = roleAssignmentsService as unknown as Record<string, unknown>;
    roles.hasRoleForOffering = async () => true;
    await rejectsWith(courseChatModerationService.blockAuthor(OFFERING, MESSAGE, { reason: 'spam' }, moderator), 409, 'COURSE_CHAT_MODERATOR_TARGET');
    assert.equal(blocked, undefined);
    roles.hasRoleForOffering = async (id: string) => id === moderator.id;
    assert.deepEqual(await courseChatModerationService.blockAuthor(OFFERING, MESSAGE, { reason: 'spam' }, moderator), { blocked: true });
    assert.deepEqual(blocked, { offeringId: OFFERING, userId: author.id, reason: 'spam', blockedBy: moderator.id });
    assert.deepEqual(audited.map((entry) => [entry.action, entry.entityId]), [['course_chat_blocked', author.id]]);
  });
});
