import assert from 'node:assert/strict';
import test from 'node:test';
import { helpRequestService } from './helpRequest.service.js';
import { helpRequestRepository } from '../repositories/helpRequest.repository.js';
import { notificationService } from './notification.service.js';
import { supportRepository } from '../modules/support/support.repository.js';
import { auditRepository } from '../modules/security/audit.repository.js';
import { auditService, PRIVATE_STUDENT_ACTIONS } from '../modules/security/audit.service.js';
import type { PublicUser } from '../types/user.js';

// T1: every role, every help-request endpoint. The real name, e-mail and ID of the student
// must never reach a mentor or an admin when the request is anonymous.

const person = (role: PublicUser['role'], n: number): PublicUser => ({ id: `10000000-0000-4000-8000-00000000010${n}`, role, fullName: `Real Name ${role}`, email: `${role}${n}@example.com`, createdAt: new Date(), updatedAt: new Date() });
const owner = person('student', 1), otherStudent = person('student', 2), mentor = person('mentor', 3), otherMentor = person('mentor', 4), admin = person('admin', 5);

const anonymousRequest = {
  id: '30000000-0000-4000-8000-000000000101',
  userId: owner.id,
  title: 'Stres para provimit',
  category: 'academic_stress',
  description: 'Teksti privat i studentit',
  isAnonymous: true,
  status: 'open',
  studentName: owner.fullName,
  createdAt: new Date(),
  updatedAt: new Date(),
  replies: [
    { id: 'r1', helpRequestId: '30000000-0000-4000-8000-000000000101', userId: owner.id, message: 'Shtesë nga studenti', replierName: owner.fullName, replierRole: 'student', createdAt: new Date() },
    { id: 'r2', helpRequestId: '30000000-0000-4000-8000-000000000101', userId: mentor.id, message: 'Përgjigje', replierName: mentor.fullName, replierRole: 'mentor', createdAt: new Date() }
  ]
};

function patch(target: object, values: Record<string, unknown>) {
  const record = target as Record<string, unknown>;
  const originals = Object.fromEntries(Object.keys(values).map((key) => [key, record[key]]));
  Object.assign(record, values);
  return () => Object.assign(record, originals);
}

const leaks = (value: unknown) => {
  const text = JSON.stringify(value);
  return text.includes(owner.id) || text.includes(owner.fullName) || text.includes(owner.email);
};

async function withRepo(run: () => Promise<void>, mentorOnConversation: string | null = mentor.id) {
  let closed = false;
  const restore = [
    patch(helpRequestRepository, {
      findAll: async () => [anonymousRequest],
      findById: async () => (closed ? { ...anonymousRequest, status: 'closed' } : anonymousRequest),
      updateStatus: async (_id: string, status: string) => ({ ...anonymousRequest, status })
    }),
    patch(supportRepository, {
      close: async () => { closed = true; return { id: 'c1', status: 'closed' }; },
      findByHelpRequest: async (_id: string, actor: { id: string }) => (mentorOnConversation === null || mentorOnConversation === actor.id ? { id: 'c1', helpRequestId: anonymousRequest.id, mentorUserId: mentorOnConversation } : { id: 'c1', helpRequestId: anonymousRequest.id, mentorUserId: mentorOnConversation })
    }),
    patch(notificationService, { create: async () => ({}) }),
    patch(auditService, { record: async () => true })
  ];
  try {
    await run();
  } finally {
    restore.forEach((undo) => undo());
  }
}

test('the student who wrote it still sees their whole request and history', () => withRepo(async () => {
  const list = await helpRequestService.list({}, owner);
  assert.equal(list.length, 1);
  assert.equal(list[0]?.userId, owner.id);
  const detail = await helpRequestService.getById(anonymousRequest.id, owner);
  assert.equal(detail?.description, anonymousRequest.description);
  assert.equal(detail?.replies?.length, 2);
}));

test('another student sees nothing', () => withRepo(async () => {
  assert.deepEqual(await helpRequestService.list({}, otherStudent), []);
  await assert.rejects(helpRequestService.getById(anonymousRequest.id, otherStudent), /not found/i);
}));

test('a mentor sees the request but no ID, name or e-mail, in the list, the detail and the replies', () => withRepo(async () => {
  const list = await helpRequestService.list({}, mentor);
  const detail = await helpRequestService.getById(anonymousRequest.id, mentor);
  assert.equal(list[0]?.description, anonymousRequest.description, 'the mentor needs the text to help');
  assert.equal(leaks(list), false);
  assert.equal(leaks(detail), false);
  assert.equal(detail?.replies?.[0]?.replierName, 'Anonymous Student');
}));

test('an admin sees only category, status and dates', () => withRepo(async () => {
  const list = await helpRequestService.list({}, admin);
  const detail = await helpRequestService.getById(anonymousRequest.id, admin);
  for (const view of [list[0], detail]) {
    assert.equal(leaks(view), false);
    assert.equal(JSON.stringify(view).includes(anonymousRequest.title), false);
    assert.equal(JSON.stringify(view).includes(anonymousRequest.description), false);
    assert.equal(view?.category, 'academic_stress');
  }
}));

test('only the assigned mentor changes the status', () => withRepo(async () => {
  const updated = await helpRequestService.updateStatus(anonymousRequest.id, { status: 'closed' }, mentor);
  assert.equal(updated?.status, 'closed');
  assert.equal(leaks(updated), false, 'the answer to the mentor has no student identity either');
  await assert.rejects(helpRequestService.updateStatus(anonymousRequest.id, { status: 'closed' }, otherMentor), /assigned/);
  await assert.rejects(helpRequestService.updateStatus(anonymousRequest.id, { status: 'closed' }, admin), /assigned/);
  await assert.rejects(helpRequestService.updateStatus(anonymousRequest.id, { status: 'closed' }, owner), /assigned/);
}));

test('nobody changes the status of a request that no mentor has taken', () => withRepo(async () => {
  await assert.rejects(helpRequestService.updateStatus(anonymousRequest.id, { status: 'answered' }, mentor), /assigned/);
}, null));

test('the admin audit log hides private student actions, also when searching by name', async () => {
  let received: Record<string, unknown> | undefined;
  const restore = patch(auditRepository, { list: async (input: Record<string, unknown>) => { received = input; return []; } });
  try {
    await auditService.adminList({ actor: owner.fullName }, admin);
    assert.deepEqual(received?.hideStudentActions, PRIVATE_STUDENT_ACTIONS);
    for (const action of ['support_request_created', 'stress_check_in_recorded', 'mood_recorded', 'ai_request_attempted']) {
      assert.ok((PRIVATE_STUDENT_ACTIONS as readonly string[]).includes(action), action);
    }
    await auditService.activity(owner);
    assert.equal(received?.hideStudentActions, undefined, 'the student still sees their own history');
  } finally {
    restore();
  }
});
