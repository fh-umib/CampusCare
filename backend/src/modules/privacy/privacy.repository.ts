import type { PoolClient } from 'pg';
import { pool, queryDatabase } from '../../config/database.js';

/**
 * What a person gets when they download their data. `$1` is always their own ID.
 * The names are what the person reads in the file, so they are in Albanian.
 * Other people are never named: a mentor's answer is only "mentori".
 */
export const exportSections: readonly { name: string; sql: string }[] = [
  { name: 'llogaria', sql: 'SELECT full_name AS "emri", email AS "emaili", role AS "roli", created_at AS "krijuar" FROM users WHERE id = $1' },
  {
    name: 'profili',
    sql: `SELECT study_year AS "viti", department AS "drejtimi", reason_for_joining AS "arsyeja e anëtarësimit", support_interest AS "ndihma që kërkon",
      preferred_support_type AS "lloji i ndihmës", expertise_areas AS "fushat", can_help_with AS "me çka ndihmon", availability AS "kur je i lirë",
      mentoring_reason AS "pse mentor", admin_position AS "pozita", admin_department_unit AS "njësia", admin_access_reason AS "arsyeja e qasjes", updated_at AS "ndryshuar"
      FROM user_profiles WHERE user_id = $1`
  },
  {
    name: 'programi',
    sql: `SELECT p.name AS "programi", p.study_plan AS "plani", sp.study_year AS "viti i studimit"
      FROM student_programs sp JOIN programs p ON p.id = sp.program_id WHERE sp.user_id = $1`
  },
  {
    name: 'lëndët',
    sql: `SELECT c.name AS "lënda", s.academic_year AS "viti akademik", s.season AS "semestri"
      FROM enrolments e JOIN course_offerings o ON o.id = e.offering_id JOIN courses c ON c.id = o.course_id JOIN semesters s ON s.id = o.semester_id
      WHERE e.user_id = $1 ORDER BY s.starts_on, c.name`
  },
  {
    // Ended roles too. Who gave the role is another person, so it is not here.
    name: 'rolet',
    sql: `SELECT CASE WHEN r.role = 'perfaqesues' THEN 'përfaqësues' ELSE r.role END AS "roli", COALESCE(f.name, p.name, c.name) AS "vendi", r.starts_at AS "prej", r.ends_at AS "deri"
      FROM role_assignments r LEFT JOIN faculties f ON f.id = r.faculty_id LEFT JOIN programs p ON p.id = r.program_id LEFT JOIN courses c ON c.id = r.course_id
      WHERE r.user_id = $1 ORDER BY r.starts_at, r.id`
  },
  { name: 'aftësitë', sql: 'SELECT s.name AS "aftësia", us.level AS "niveli", us.availability AS "a je i lirë", us.created_at AS "shtuar" FROM student_skills us JOIN skills s ON s.id = us.skill_id WHERE us.user_id = $1 ORDER BY s.name' },
  { name: 'stresi', sql: 'SELECT recorded_at AS "data", stress_level AS "niveli", subject AS "lënda", note AS "shënimi" FROM stress_records WHERE user_id = $1 ORDER BY recorded_at' },
  { name: 'disponimi', sql: 'SELECT recorded_at AS "data", mood AS "disponimi", note AS "shënimi" FROM mood_records WHERE user_id = $1 ORDER BY recorded_at' },
  { name: 'kërkesat për ndihmë', sql: 'SELECT created_at AS "data", title AS "titulli", category AS "lloji", description AS "teksti", is_anonymous AS "pa emër", status AS "gjendja" FROM help_requests WHERE user_id = $1 ORDER BY created_at' },
  {
    // The title is the student's own words, so a mentor does not get it.
    name: 'përgjigjet te ndihma',
    sql: `SELECT r.created_at AS "data", CASE WHEN h.user_id = $1 THEN h.title ELSE 'kërkesë e dikujt tjetër' END AS "kërkesa", CASE WHEN r.user_id = $1 THEN 'ti' ELSE 'dikush tjetër' END AS "kush", r.message AS "teksti"
      FROM help_replies r JOIN help_requests h ON h.id = r.help_request_id WHERE r.user_id = $1 OR h.user_id = $1 ORDER BY r.created_at`
  },
  {
    // A mentor gets only what the mentor wrote. The student's own words belong to the student.
    name: 'biseda me mentorin',
    sql: `SELECT m.created_at AS "data", CASE WHEN m.sender_user_id = $1 THEN 'ti' WHEN m.sender_role = 'mentor' THEN 'mentori' ELSE 'studenti' END AS "kush", m.message AS "teksti"
      FROM support_messages m JOIN support_conversations c ON c.id = m.conversation_id
      WHERE m.deleted_at IS NULL AND (m.sender_user_id = $1 OR c.student_user_id = $1) ORDER BY m.created_at`
  },
  {
    name: 'bisedat me ndihmësin AI',
    sql: `SELECT m.created_at AS "data", c.title AS "biseda", CASE WHEN m.role = 'student' THEN 'ti' ELSE 'ndihmësi AI' END AS "kush", m.content AS "teksti"
      FROM ai_messages m JOIN ai_conversations c ON c.id = m.conversation_id WHERE c.user_id = $1 ORDER BY m.created_at`
  },
  { name: 'përdorimi i ndihmësit AI', sql: 'SELECT usage_date::text AS "dita", request_count AS "pyetje" FROM ai_usage_daily WHERE user_id = $1 ORDER BY usage_date' },
  { name: 'të humburat dhe të gjeturat', sql: 'SELECT created_at AS "data", item_type AS "lloji", title AS "titulli", description AS "teksti", location AS "vendi", item_date::text AS "data e sendit", status AS "gjendja" FROM lost_found_items WHERE user_id = $1 ORDER BY created_at' },
  { name: 'ngjarjet që të interesojnë', sql: 'SELECT e.title AS "ngjarja", i.created_at AS "shënuar" FROM event_interests i JOIN campus_events e ON e.id = i.event_id WHERE i.user_id = $1 ORDER BY i.created_at' },
  {
    name: 'ekipet',
    sql: `SELECT t.name AS "ekipi", (t.leader_user_id = $1) AS "udhëheqës", m.status AS "gjendja", m.contribution_skills AS "aftësitë", m.joined_at AS "data"
      FROM event_team_members m JOIN event_teams t ON t.id = m.team_id WHERE m.user_id = $1 ORDER BY m.joined_at`
  },
  { name: 'mesazhet e tua në ekipe', sql: 'SELECT m.created_at AS "data", t.name AS "ekipi", m.message AS "teksti" FROM event_team_messages m JOIN event_teams t ON t.id = m.team_id WHERE m.sender_user_id = $1 ORDER BY m.created_at' },
  { name: 'njoftimet për ty', sql: 'SELECT created_at AS "data", title AS "titulli", message AS "teksti" FROM notifications WHERE user_id = $1 ORDER BY created_at' },
  { name: 'veprimet', sql: 'SELECT created_at AS "data", action AS "veprimi", metadata AS "hollësi", ip_address AS "adresa IP", user_agent AS "shfletuesi" FROM audit_logs WHERE actor_user_id = $1 ORDER BY created_at' }
];

const LEADERS_NEXT = `SELECT m.user_id FROM event_team_members m
  WHERE m.team_id = t.id AND m.status = 'accepted' AND m.user_id <> $1 ORDER BY m.joined_at, m.user_id LIMIT 1`;
const EMPTY_TEAMS = 'SELECT id FROM event_teams WHERE leader_user_id = $1';

/**
 * Runs in this order, in one transaction: either everything goes or nothing does.
 * Everything the student wrote is deleted, not only unlinked, because a text without
 * a name can still point to the person. Rows with ON DELETE CASCADE go with the account.
 */
export const deletionSteps: readonly string[] = [
  // A place opens in a full team the student was in.
  `UPDATE event_teams SET status = 'recruiting', updated_at = NOW()
   WHERE status = 'full' AND id IN (SELECT team_id FROM event_team_members WHERE user_id = $1 AND status = 'accepted')`,
  // By now, teams that still have this leader have no other member.
  `DELETE FROM notifications n USING event_teams t WHERE t.leader_user_id = $1 AND n.link = '/opportunities/' || t.event_id || '/teams/' || t.id`,
  `DELETE FROM event_team_messages WHERE sender_user_id = $1 OR team_id IN (${EMPTY_TEAMS})`,
  `DELETE FROM event_team_members WHERE user_id = $1 OR team_id IN (${EMPTY_TEAMS})`,
  'DELETE FROM event_teams WHERE leader_user_id = $1',
  'DELETE FROM event_interests WHERE user_id = $1',
  // The title of a help request is copied into the notifications of the mentors.
  `DELETE FROM notifications WHERE link IN (SELECT '/silent-help?request=' || id FROM help_requests WHERE user_id = $1)`,
  'DELETE FROM help_requests WHERE user_id = $1',
  'DELETE FROM help_replies WHERE user_id = $1',
  'DELETE FROM support_messages WHERE sender_user_id = $1',
  'DELETE FROM lost_found_items WHERE user_id = $1',
  // Holds the IP address, and the stress level and mood of each check-in.
  'DELETE FROM audit_logs WHERE actor_user_id = $1',
  'DELETE FROM users WHERE id = $1'
];

export type NewLeader = { userId: string; teamId: string; eventId: string; teamName: string };

async function transaction<T>(operation: (client: PoolClient) => Promise<T>) {
  const client = await pool.connect();
  try {
    await client.query('BEGIN');
    const result = await operation(client);
    await client.query('COMMIT');
    return result;
  } catch (error) {
    await client.query('ROLLBACK').catch(() => undefined);
    throw error;
  } finally {
    client.release();
  }
}

export const privacyRepository = {
  exportData: async (userId: string) => {
    const data: Record<string, unknown[]> = {};
    for (const { name, sql } of exportSections) data[name] = (await queryDatabase(sql, [userId])).rows;
    return data;
  },

  /** Returns the students who now lead a team in place of the deleted one, or null when there is no such student. */
  deleteStudent: (userId: string) => transaction(async (client): Promise<NewLeader[] | null> => {
    const student = await client.query("SELECT id FROM users WHERE id = $1 AND role = 'student' FOR UPDATE", [userId]);
    if (!student.rows.length) return null;
    const leaders = await client.query<NewLeader>(
      `UPDATE event_teams t SET leader_user_id = (${LEADERS_NEXT}), updated_at = NOW()
       WHERE t.leader_user_id = $1 AND EXISTS (${LEADERS_NEXT})
       RETURNING t.leader_user_id AS "userId", t.id AS "teamId", t.event_id AS "eventId", t.name AS "teamName"`,
      [userId]
    );
    for (const sql of deletionSteps) await client.query(sql, [userId]);
    return leaders.rows;
  })
};
