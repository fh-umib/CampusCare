import { queryDatabase } from '../../config/database.js';

export const MODERATION_REASONS = ['ofendim', 'urrejtje', 'seksuale', 'te_dhena', 'spam', 'tjeter'] as const;
export type ModerationReason = (typeof MODERATION_REASONS)[number];

export type ReportedMessageRow = {
  id: string;
  author_name: string;
  body: string;
  created_at: Date;
  reports: Array<{ reason: ModerationReason; note: string | null }>;
};
export type BlockRow = { id: string; full_name: string; reason: ModerationReason; created_at: Date };

export const courseChatModerationRepository = {
  /** One report for each person and message. Reporting again changes nothing. */
  report: async (input: { messageId: string; reporterId: string; reason: ModerationReason; note: string | null }) => {
    await queryDatabase(
      `INSERT INTO course_message_reports (message_id, reporter_user_id, reason, note) VALUES ($1, $2, $3, $4)
       ON CONFLICT (message_id, reporter_user_id) DO NOTHING`,
      [input.messageId, input.reporterId, input.reason, input.note]
    );
  },

  /** Messages that wait for a decision, longest wait first. Never the moderator's own, and never who reported. */
  openReports: async (offeringId: string, moderatorId: string) => (await queryDatabase<ReportedMessageRow>(
    `SELECT m.id, u.full_name AS author_name, m.body, m.created_at,
       json_agg(json_build_object('reason', p.reason, 'note', p.note) ORDER BY p.created_at) AS reports
     FROM course_message_reports p
     JOIN course_messages m ON m.id = p.message_id
     JOIN users u ON u.id = m.author_user_id
     WHERE m.offering_id = $1 AND m.author_user_id <> $2 AND m.removed_at IS NULL AND p.resolved_at IS NULL
     GROUP BY m.id, u.full_name
     ORDER BY MIN(p.created_at), m.id`,
    [offeringId, moderatorId]
  )).rows,

  /** Hides the message and closes its reports in one step. False when it was already removed. */
  remove: async (offeringId: string, messageId: string, moderatorId: string) => (await queryDatabase<{ id: string }>(
    `WITH removed AS (
       UPDATE course_messages SET removed_at = NOW(), removed_by = $3, pinned_at = NULL, pinned_by = NULL
       WHERE offering_id = $1 AND id = $2 AND removed_at IS NULL RETURNING id
     ), closed AS (
       UPDATE course_message_reports SET outcome = 'removed', resolved_at = NOW(), resolved_by = $3
       WHERE message_id IN (SELECT id FROM removed) AND resolved_at IS NULL
     )
     SELECT id FROM removed`,
    [offeringId, messageId, moderatorId]
  )).rows.length > 0,

  /** False when there was no open report. */
  dismissReports: async (messageId: string, moderatorId: string) => ((await queryDatabase(
    `UPDATE course_message_reports SET outcome = 'dismissed', resolved_at = NOW(), resolved_by = $2
     WHERE message_id = $1 AND resolved_at IS NULL`,
    [messageId, moderatorId]
  )).rowCount ?? 0) > 0,

  isBlocked: async (userId: string, offeringId: string) => (await queryDatabase<{ blocked: boolean }>(
    'SELECT EXISTS (SELECT 1 FROM course_chat_blocks WHERE user_id = $1 AND offering_id = $2) AS blocked',
    [userId, offeringId]
  )).rows[0].blocked,

  /** False when the person was already blocked. */
  block: async (input: { offeringId: string; userId: string; reason: ModerationReason; blockedBy: string }) => (await queryDatabase<{ id: string }>(
    `INSERT INTO course_chat_blocks (offering_id, user_id, reason, blocked_by) VALUES ($1, $2, $3, $4)
     ON CONFLICT (offering_id, user_id) DO NOTHING RETURNING id`,
    [input.offeringId, input.userId, input.reason, input.blockedBy]
  )).rows.length > 0,

  blocks: async (offeringId: string) => (await queryDatabase<BlockRow>(
    `SELECT b.id, u.full_name, b.reason, b.created_at FROM course_chat_blocks b JOIN users u ON u.id = b.user_id
     WHERE b.offering_id = $1 ORDER BY b.created_at DESC, b.id`,
    [offeringId]
  )).rows,

  /** Returns who may write again, or null when there is no such block in this course. */
  unblock: async (offeringId: string, blockId: string) => (await queryDatabase<{ user_id: string }>(
    'DELETE FROM course_chat_blocks WHERE offering_id = $1 AND id = $2 RETURNING user_id',
    [offeringId, blockId]
  )).rows[0]?.user_id ?? null
};
