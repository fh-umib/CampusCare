import type { PublicUser } from '../../types/user.js';
import { AppError } from '../../utils/httpError.js';
import { requireCurrentUser, requireIntegerRange, requireObject, requireString, requireUuid } from '../../utils/moduleValidation.js';
import { roleAssignmentsService } from '../adminUsers/roleAssignments.service.js';
import { catalogService } from '../catalog/catalog.service.js';
import { auditService } from '../security/audit.service.js';
import { courseChatRepository, type CourseMessageRow } from './courseChat.repository.js';

/**
 * The chat of one course in one semester. Only its students and its moderators get in.
 * Admin accounts have no automatic access. Names are shown, user IDs and e-mails never.
 */

const MAX_LENGTH = 2000;
const PAGE_SIZE = 50;
const REPLY_PREVIEW = 140;
const MIN_GAP_MS = 750;
const lastSent = new Map<string, number>();

async function access(offeringId: string, user?: PublicUser) {
  const current = requireCurrentUser(user);
  requireUuid(offeringId, 'offeringId');
  const [enrolled, isModerator] = await Promise.all([
    catalogService.isEnrolled(current.id, offeringId),
    roleAssignmentsService.hasRoleForOffering(current.id, 'moderator', offeringId)
  ]);
  // The same answer for a course that does not exist, so nobody can test IDs.
  if (!enrolled && !isModerator) throw new AppError(403, 'Kjo bisedë është vetëm për studentët e lëndës.', [], 'COURSE_CHAT_FORBIDDEN');
  return { current, isModerator };
}

function requireCursor(value: unknown, field: string) {
  if (typeof value !== 'string' || !/^\d{1,18}$/.test(value)) throw new AppError(400, `${field} must be the cursor of a message`);
  return value;
}

function present(row: CourseMessageRow, userId: string) {
  return {
    id: row.id,
    /** For `before` when loading older messages, and for marking as read. */
    cursor: row.seq,
    authorName: row.author_name,
    isMine: row.author_user_id === userId,
    body: row.body,
    replyTo: row.reply_id ? { id: row.reply_id, authorName: row.reply_author_name ?? '', preview: Array.from(row.reply_body ?? '').slice(0, REPLY_PREVIEW).join('') } : null,
    pinnedAt: row.pinned_at ? row.pinned_at.toISOString() : null,
    createdAt: row.created_at.toISOString()
  };
}

async function setPinned(offeringId: string, messageId: string, pinned: boolean, user?: PublicUser) {
  const { current, isModerator } = await access(offeringId, user);
  requireUuid(messageId, 'messageId');
  if (!isModerator) throw new AppError(403, 'Vetëm moderatori i lëndës mund të fiksojë mesazhe.', [], 'COURSE_CHAT_MODERATOR_ONLY');
  const changed = await courseChatRepository.setPinned(offeringId, messageId, pinned ? current.id : null);
  const row = await courseChatRepository.find(offeringId, messageId);
  if (!row) throw new AppError(404, 'Mesazhi nuk u gjet.', [], 'COURSE_MESSAGE_NOT_FOUND');
  if (changed) {
    await auditService.record({ actor: current, action: pinned ? 'course_message_pinned' : 'course_message_unpinned', entityType: 'course_message', entityId: messageId, metadata: { offeringId } });
  }
  return present(row, current.id);
}

export const courseChatService = {
  /** The signed-in student's courses, each with its number of unread messages. */
  list: async (user?: PublicUser) => {
    const current = requireCurrentUser(user);
    const { offerings } = await catalogService.mine(current);
    if (!offerings.length) return [];
    const counts = await courseChatRepository.unreadCounts(current.id, offerings.map((offering) => offering.id));
    const unread = new Map(counts.map((row) => [row.offering_id, row.unread]));
    return offerings.map((offering) => ({ offering, unreadCount: unread.get(offering.id) ?? 0 }));
  },

  /** One page, oldest first, so it can be shown as it is. */
  messages: async (offeringId: string, query: Record<string, unknown>, user?: PublicUser) => {
    const { current, isModerator } = await access(offeringId, user);
    const before = query.before === undefined ? null : requireCursor(query.before, 'before');
    const limit = query.limit === undefined ? PAGE_SIZE : requireIntegerRange(query.limit, 'limit', 1, 100);
    const rows = await courseChatRepository.messages(offeringId, before, limit + 1);
    return {
      messages: rows.slice(0, limit).reverse().map((row) => present(row, current.id)),
      hasMore: rows.length > limit,
      canModerate: isModerator
    };
  },

  pinned: async (offeringId: string, user?: PublicUser) => {
    const { current } = await access(offeringId, user);
    return (await courseChatRepository.pinned(offeringId)).map((row) => present(row, current.id));
  },

  send: async (offeringId: string, payload: unknown, user?: PublicUser) => {
    const { current } = await access(offeringId, user);
    const data = requireObject(payload);
    const body = requireString(data.body, 'body', MAX_LENGTH);
    const replyToId = data.replyToId === undefined || data.replyToId === null ? null : requireUuid(data.replyToId, 'replyToId');
    const clientMessageId = data.clientMessageId === undefined ? null : requireUuid(data.clientMessageId, 'clientMessageId');
    // A reply must stay in the same course, or it would show text from another conversation.
    if (replyToId && !(await courseChatRepository.find(offeringId, replyToId))) throw new AppError(404, 'Mesazhi nuk u gjet.', [], 'COURSE_MESSAGE_NOT_FOUND');

    const now = Date.now();
    if (now - (lastSent.get(current.id) ?? 0) < MIN_GAP_MS) throw new AppError(429, 'Prit pak para se të dërgosh mesazhin tjetër.', [], 'COURSE_CHAT_RATE_LIMITED');
    lastSent.set(current.id, now);

    const id = await courseChatRepository.create({ offeringId, authorId: current.id, body, replyToId, clientMessageId });
    const row = await courseChatRepository.find(offeringId, id);
    if (!row) throw new AppError(404, 'Mesazhi nuk u gjet.', [], 'COURSE_MESSAGE_NOT_FOUND');
    return present(row, current.id);
  },

  markRead: async (offeringId: string, payload: unknown, user?: PublicUser) => {
    const { current } = await access(offeringId, user);
    await courseChatRepository.markRead(current.id, offeringId, requireCursor(requireObject(payload).cursor, 'cursor'));
    return { read: true };
  },

  pin: (offeringId: string, messageId: string, user?: PublicUser) => setPinned(offeringId, messageId, true, user),
  unpin: (offeringId: string, messageId: string, user?: PublicUser) => setPinned(offeringId, messageId, false, user)
};
