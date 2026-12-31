import { queryDatabase } from '../../config/database.js';

export type CourseMessageRow = {
  id: string;
  /** A bigint, so it arrives as text. */
  seq: string;
  author_user_id: string;
  author_name: string;
  body: string;
  created_at: Date;
  pinned_at: Date | null;
  removed_at: Date | null;
  reply_id: string | null;
  reply_author_name: string | null;
  reply_body: string | null;
  reply_removed_at: Date | null;
};

const messageSelect = `SELECT m.id, m.seq, m.author_user_id, u.full_name AS author_name, m.body, m.created_at, m.pinned_at, m.removed_at,
    r.id AS reply_id, ru.full_name AS reply_author_name, r.body AS reply_body, r.removed_at AS reply_removed_at
  FROM course_messages m
  JOIN users u ON u.id = m.author_user_id
  LEFT JOIN course_messages r ON r.id = m.reply_to_id
  LEFT JOIN users ru ON ru.id = r.author_user_id`;

export const courseChatRepository = {
  /** Newest first. `before` is the seq of the oldest message the reader already has. */
  messages: async (offeringId: string, before: string | null, limit: number) => (await queryDatabase<CourseMessageRow>(
    `${messageSelect} WHERE m.offering_id = $1 AND ($2::bigint IS NULL OR m.seq < $2::bigint) ORDER BY m.seq DESC LIMIT $3`,
    [offeringId, before, limit]
  )).rows,

  find: async (offeringId: string, messageId: string): Promise<CourseMessageRow | null> => (await queryDatabase<CourseMessageRow>(
    `${messageSelect} WHERE m.offering_id = $1 AND m.id = $2`,
    [offeringId, messageId]
  )).rows[0] ?? null,

  pinned: async (offeringId: string) => (await queryDatabase<CourseMessageRow>(
    `${messageSelect} WHERE m.offering_id = $1 AND m.pinned_at IS NOT NULL ORDER BY m.pinned_at DESC, m.seq DESC`,
    [offeringId]
  )).rows,

  /**
   * Returns the ID of the message, or null when the author is blocked. The check is in the same
   * statement, so nothing that calls this can skip it. Sending the same `clientMessageId` again
   * returns the first message.
   */
  create: async (input: { offeringId: string; authorId: string; body: string; replyToId: string | null; clientMessageId: string | null }): Promise<string | null> => (await queryDatabase<{ id: string }>(
    `INSERT INTO course_messages (offering_id, author_user_id, body, reply_to_id, client_message_id)
     SELECT $1::uuid, $2::uuid, $3::varchar, $4::uuid, $5::uuid
     WHERE NOT EXISTS (SELECT 1 FROM course_chat_blocks WHERE offering_id = $1::uuid AND user_id = $2::uuid)
     ON CONFLICT (author_user_id, offering_id, client_message_id) DO UPDATE SET body = course_messages.body
     RETURNING id`,
    [input.offeringId, input.authorId, input.body, input.replyToId, input.clientMessageId]
  )).rows[0]?.id ?? null,

  /** False when nothing changed: the message is not there, or it already was like that. */
  setPinned: async (offeringId: string, messageId: string, pinnedBy: string | null) => ((await queryDatabase(
    `UPDATE course_messages SET pinned_at = CASE WHEN $3::uuid IS NULL THEN NULL ELSE NOW() END, pinned_by = $3::uuid
     WHERE offering_id = $1 AND id = $2 AND removed_at IS NULL AND (pinned_at IS NULL) = ($3::uuid IS NOT NULL)`,
    [offeringId, messageId, pinnedBy]
  )).rowCount ?? 0) > 0,

  /** Never goes back, and never past the last message that exists. */
  markRead: async (userId: string, offeringId: string, seq: string) => {
    await queryDatabase(
      `INSERT INTO course_chat_reads (user_id, offering_id, last_read_seq)
       SELECT $1, $2, LEAST($3::bigint, COALESCE(MAX(seq), 0)) FROM course_messages WHERE offering_id = $2
       ON CONFLICT (user_id, offering_id)
       DO UPDATE SET last_read_seq = GREATEST(course_chat_reads.last_read_seq, EXCLUDED.last_read_seq), updated_at = NOW()`,
      [userId, offeringId, seq]
    );
  },

  /** Messages by other people after the last one read. Conversations with none are left out. */
  unreadCounts: async (userId: string, offeringIds: string[]) => (await queryDatabase<{ offering_id: string; unread: number }>(
    `SELECT m.offering_id, COUNT(*)::int AS unread
     FROM course_messages m
     LEFT JOIN course_chat_reads r ON r.offering_id = m.offering_id AND r.user_id = $1
     WHERE m.offering_id = ANY($2::uuid[]) AND m.author_user_id <> $1 AND m.removed_at IS NULL AND m.seq > COALESCE(r.last_read_seq, 0)
     GROUP BY m.offering_id`,
    [userId, offeringIds]
  )).rows
};
