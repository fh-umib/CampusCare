import { queryDatabase } from '../../config/database.js';

export type AnnouncementKind = 'ligjerate' | 'provim' | 'afat' | 'salle' | 'tjeter';
export type ChangeableField = 'startsAt' | 'room' | 'deadlineAt';
export type PreviousValues = Partial<Record<ChangeableField, string | null>>;

export type AnnouncementRow = {
  id: string;
  title: string;
  body: string;
  course: string | null;
  kind: AnnouncementKind;
  starts_at: Date | null;
  room: string | null;
  deadline_at: Date | null;
  source_url: string | null;
  posted_by: string | null;
  posted_role: 'mentor' | 'admin';
  previous: PreviousValues | null;
  cancelled_at: Date | null;
  created_at: Date;
  updated_at: Date;
};

// Search ignores case and ë/ç on both sides, so "pergjigje" finds "përgjigje".
const plain = (column: string) => `translate(lower(${column}), 'ëç', 'ec')`;

export const announcementsRepository = {
  list: async (filter: { q: string | null; course: string | null }) => {
    const result = await queryDatabase<AnnouncementRow>(
      `SELECT * FROM announcements
       WHERE ($1::text IS NULL OR ${plain(`title || ' ' || body || ' ' || COALESCE(course, '') || ' ' || COALESCE(room, '')`)} LIKE '%' || translate(lower($1), 'ëç', 'ec') || '%')
         AND ($2::text IS NULL OR ${plain(`COALESCE(course, '')`)} = translate(lower($2), 'ëç', 'ec'))
       ORDER BY created_at DESC, id DESC
       LIMIT 200`,
      [filter.q, filter.course]
    );
    return result.rows;
  },

  find: async (id: string) => (await queryDatabase<AnnouncementRow>('SELECT * FROM announcements WHERE id = $1', [id])).rows[0] ?? null,

  create: async (input: {
    title: string; body: string; course: string | null; kind: AnnouncementKind; startsAt: string | null; room: string | null;
    deadlineAt: string | null; sourceUrl: string | null; postedBy: string; postedRole: 'mentor' | 'admin';
  }) => (await queryDatabase<AnnouncementRow>(
    `INSERT INTO announcements (title, body, course, kind, starts_at, room, deadline_at, source_url, posted_by, posted_role)
     VALUES ($1, $2, $3, $4, $5, $6, $7, $8, $9, $10) RETURNING *`,
    [input.title, input.body, input.course, input.kind, input.startsAt, input.room, input.deadlineAt, input.sourceUrl, input.postedBy, input.postedRole]
  )).rows[0],

  update: async (id: string, values: { startsAt: string | null; room: string | null; deadlineAt: string | null; previous: PreviousValues | null }) => (await queryDatabase<AnnouncementRow>(
    `UPDATE announcements SET starts_at = $2, room = $3, deadline_at = $4, previous = $5
     WHERE id = $1 AND cancelled_at IS NULL RETURNING *`,
    [id, values.startsAt, values.room, values.deadlineAt, values.previous ? JSON.stringify(values.previous) : null]
  )).rows[0] ?? null,

  cancel: async (id: string) => (await queryDatabase<AnnouncementRow>(
    'UPDATE announcements SET cancelled_at = COALESCE(cancelled_at, NOW()) WHERE id = $1 RETURNING *',
    [id]
  )).rows[0] ?? null
};
