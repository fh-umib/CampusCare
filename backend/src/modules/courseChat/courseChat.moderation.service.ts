import type { PublicUser } from '../../types/user.js';
import { AppError } from '../../utils/httpError.js';
import { optionalString, requireEnum, requireObject, requireUuid } from '../../utils/moduleValidation.js';
import { roleAssignmentsService } from '../adminUsers/roleAssignments.service.js';
import { auditService } from '../security/audit.service.js';
import { courseChatAccess, courseMessageNotFound, requireCourseModerator } from './courseChat.access.js';
import { courseChatModerationRepository, MODERATION_REASONS } from './courseChat.moderation.repository.js';
import { courseChatRepository } from './courseChat.repository.js';

/**
 * Reports, removals and blocks. A moderator is often a fellow student, so they see what was
 * reported and why, but never who reported it, and they never decide about their own message.
 */

async function findMessage(offeringId: string, messageId: string) {
  requireUuid(messageId, 'messageId');
  const row = await courseChatRepository.find(offeringId, messageId);
  if (!row) throw courseMessageNotFound();
  return row;
}

const readReason = (payload: unknown) => requireEnum(requireObject(payload).reason, MODERATION_REASONS, 'reason');

export const courseChatModerationService = {
  report: async (offeringId: string, messageId: string, payload: unknown, user?: PublicUser) => {
    const { current } = await courseChatAccess(offeringId, user);
    const reason = readReason(payload);
    const note = optionalString(requireObject(payload).note, 'note', 500);
    const message = await findMessage(offeringId, messageId);
    if (message.removed_at) throw courseMessageNotFound();
    if (message.author_user_id === current.id) throw new AppError(400, 'Nuk mund ta raportosh mesazhin tënd.', [], 'COURSE_CHAT_OWN_MESSAGE');
    await courseChatModerationRepository.report({ messageId, reporterId: current.id, reason, note });
    return { reported: true };
  },

  reports: async (offeringId: string, user?: PublicUser) => {
    const current = await requireCourseModerator(offeringId, user);
    return (await courseChatModerationRepository.openReports(offeringId, current.id)).map((row) => ({
      messageId: row.id,
      authorName: row.author_name,
      body: row.body,
      createdAt: row.created_at.toISOString(),
      reports: row.reports
    }));
  },

  remove: async (offeringId: string, messageId: string, payload: unknown, user?: PublicUser) => {
    const current = await requireCourseModerator(offeringId, user);
    const reason = readReason(payload);
    await findMessage(offeringId, messageId);
    if (await courseChatModerationRepository.remove(offeringId, messageId, current.id)) {
      await auditService.record({ actor: current, action: 'course_message_removed', entityType: 'course_message', entityId: messageId, metadata: { offeringId, reason } });
    }
    return { removed: true };
  },

  /** The message stays. */
  dismissReports: async (offeringId: string, messageId: string, user?: PublicUser) => {
    const current = await requireCourseModerator(offeringId, user);
    const message = await findMessage(offeringId, messageId);
    if (message.author_user_id === current.id) throw new AppError(403, 'Nuk mund të vendosësh për mesazhin tënd.', [], 'COURSE_CHAT_OWN_MESSAGE');
    if (await courseChatModerationRepository.dismissReports(messageId, current.id)) {
      await auditService.record({ actor: current, action: 'course_reports_dismissed', entityType: 'course_message', entityId: messageId, metadata: { offeringId } });
    }
    return { dismissed: true };
  },

  /** The person is chosen by one of their messages, so user IDs never leave the server. */
  blockAuthor: async (offeringId: string, messageId: string, payload: unknown, user?: PublicUser) => {
    const current = await requireCourseModerator(offeringId, user);
    const reason = readReason(payload);
    const { author_user_id: userId } = await findMessage(offeringId, messageId);
    if (await roleAssignmentsService.hasRoleForOffering(userId, 'moderator', offeringId)) {
      throw new AppError(409, 'Moderatori nuk mund të bllokohet.', [], 'COURSE_CHAT_MODERATOR_TARGET');
    }
    if (await courseChatModerationRepository.block({ offeringId, userId, reason, blockedBy: current.id })) {
      await auditService.record({ actor: current, action: 'course_chat_blocked', entityType: 'user', entityId: userId, metadata: { offeringId, reason } });
    }
    return { blocked: true };
  },

  blocks: async (offeringId: string, user?: PublicUser) => {
    await requireCourseModerator(offeringId, user);
    return (await courseChatModerationRepository.blocks(offeringId)).map((row) => ({ id: row.id, name: row.full_name, reason: row.reason, blockedAt: row.created_at.toISOString() }));
  },

  unblock: async (offeringId: string, blockId: string, user?: PublicUser) => {
    const current = await requireCourseModerator(offeringId, user);
    requireUuid(blockId, 'blockId');
    const userId = await courseChatModerationRepository.unblock(offeringId, blockId);
    if (!userId) throw new AppError(404, 'Bllokimi nuk u gjet.', [], 'COURSE_CHAT_BLOCK_NOT_FOUND');
    await auditService.record({ actor: current, action: 'course_chat_unblocked', entityType: 'user', entityId: userId, metadata: { offeringId } });
    return { blocked: false };
  }
};
