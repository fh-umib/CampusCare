import { queryDatabase } from '../../config/database.js';
import type { AssignedRole } from '../../types/roles.js';

export type RoleScope = 'faculty' | 'program' | 'course';
export type RoleAssignment = {
  id: string;
  role: AssignedRole;
  scope: RoleScope;
  scopeId: string;
  scopeName: string;
  startsAt: Date;
  /** Null when no end is set. */
  endsAt: Date | null;
  active: boolean;
};
export type NewRoleAssignment = {
  userId: string;
  role: AssignedRole;
  scope: RoleScope;
  scopeId: string;
  grantedBy: string;
  /** Null means from now. */
  startsAt: Date | null;
  endsAt: Date | null;
};

const activeNow = 'r.starts_at <= NOW() AND (r.ends_at IS NULL OR r.ends_at > NOW())';
const columns = `r.id, r.role,
  CASE WHEN r.faculty_id IS NOT NULL THEN 'faculty' WHEN r.program_id IS NOT NULL THEN 'program' ELSE 'course' END AS scope,
  COALESCE(r.faculty_id, r.program_id, r.course_id) AS "scopeId",
  COALESCE(f.name, p.name, c.name) AS "scopeName",
  r.starts_at AS "startsAt", r.ends_at AS "endsAt", (${activeNow}) AS active`;
const joins = `LEFT JOIN faculties f ON f.id = r.faculty_id
  LEFT JOIN programs p ON p.id = r.program_id
  LEFT JOIN courses c ON c.id = r.course_id`;
// Fixed names, never user input: the only parts of the SQL that are not parameters.
const scopeTables: Record<RoleScope, string> = { faculty: 'faculties', program: 'programs', course: 'courses' };

export const roleAssignmentsRepository = {
  accountRole: async (userId: string): Promise<string | null> =>
    (await queryDatabase<{ role: string }>('SELECT role FROM users WHERE id = $1', [userId])).rows[0]?.role ?? null,

  scopeExists: async (scope: RoleScope, scopeId: string) =>
    (await queryDatabase<{ id: string }>(`SELECT id FROM ${scopeTables[scope]} WHERE id = $1`, [scopeId])).rows.length > 0,

  /** Everything the person has or had, newest first. */
  list: async (userId: string) => (await queryDatabase<RoleAssignment & { grantedByName: string | null }>(
    `SELECT ${columns}, g.full_name AS "grantedByName"
     FROM role_assignments r ${joins} LEFT JOIN users g ON g.id = r.granted_by
     WHERE r.user_id = $1 ORDER BY r.starts_at DESC, r.id`,
    [userId]
  )).rows,

  active: async (userId: string) => (await queryDatabase<RoleAssignment>(
    `SELECT ${columns} FROM role_assignments r ${joins}
     WHERE r.user_id = $1 AND ${activeNow} ORDER BY r.role, "scopeName", r.id`,
    [userId]
  )).rows,

  /** Null when the person already has this role for the same place in an overlapping period. */
  create: async (input: NewRoleAssignment): Promise<string | null> => (await queryDatabase<{ id: string }>(
    `INSERT INTO role_assignments (user_id, role, faculty_id, program_id, course_id, granted_by, starts_at, ends_at)
     SELECT $1::uuid, $2::varchar, $3::uuid, $4::uuid, $5::uuid, $6::uuid, COALESCE($7::timestamptz, NOW()), $8::timestamptz
     WHERE NOT EXISTS (
       SELECT 1 FROM role_assignments r
       WHERE r.user_id = $1::uuid AND r.role = $2::varchar
         AND COALESCE(r.faculty_id, r.program_id, r.course_id) = COALESCE($3::uuid, $4::uuid, $5::uuid)
         AND (r.ends_at IS NULL OR r.ends_at > COALESCE($7::timestamptz, NOW()))
         AND ($8::timestamptz IS NULL OR r.starts_at < $8::timestamptz)
         AND (r.ends_at IS NULL OR r.ends_at > r.starts_at)
     )
     RETURNING id`,
    [
      input.userId, input.role,
      input.scope === 'faculty' ? input.scopeId : null,
      input.scope === 'program' ? input.scopeId : null,
      input.scope === 'course' ? input.scopeId : null,
      input.grantedBy, input.startsAt, input.endsAt
    ]
  )).rows[0]?.id ?? null,

  /** Ends the role now. A role that has not started yet never starts. Null when there is nothing to end. */
  revoke: async (userId: string, assignmentId: string): Promise<AssignedRole | null> => (await queryDatabase<{ role: AssignedRole }>(
    `UPDATE role_assignments SET ends_at = GREATEST(NOW(), starts_at)
     WHERE id = $1 AND user_id = $2 AND (ends_at IS NULL OR ends_at > GREATEST(NOW(), starts_at))
     RETURNING role`,
    [assignmentId, userId]
  )).rows[0]?.role ?? null,

  /** A role for a program or a faculty also counts for the courses inside it. */
  hasForOffering: async (userId: string, role: AssignedRole, offeringId: string) => (await queryDatabase<{ allowed: boolean }>(
    `SELECT EXISTS (
       SELECT 1 FROM role_assignments r
       JOIN course_offerings o ON o.id = $3
       WHERE r.user_id = $1 AND r.role = $2 AND ${activeNow}
         AND (r.course_id = o.course_id OR EXISTS (
           SELECT 1 FROM program_courses pc JOIN programs p ON p.id = pc.program_id
           WHERE pc.course_id = o.course_id AND (p.id = r.program_id OR p.faculty_id = r.faculty_id)
         ))
     ) AS allowed`,
    [userId, role, offeringId]
  )).rows[0].allowed,

  /** Only a role for the whole faculty counts here, not one for a program or course in it. */
  hasForFaculty: async (userId: string, role: AssignedRole, facultyId: string) => (await queryDatabase<{ allowed: boolean }>(
    `SELECT EXISTS (
       SELECT 1 FROM role_assignments r
       WHERE r.user_id = $1 AND r.role = $2 AND r.faculty_id = $3 AND ${activeNow}
     ) AS allowed`,
    [userId, role, facultyId]
  )).rows[0].allowed
};
