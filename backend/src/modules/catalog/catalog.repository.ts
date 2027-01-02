import { queryDatabase } from '../../config/database.js';

export type Faculty = { id: string; code: string; name: string };
export type Program = {
  id: string;
  name: string;
  level: 'bachelor' | 'master';
  /** "2022" or "2026-2031". The same program has one row per plan. */
  studyPlan: string;
  semesterCount: number | null;
  isSample: boolean;
  facultyId: string;
  facultyName: string;
};
export type Course = { id: string; name: string; code: string | null; ects: number | null; isSample: boolean };
export type ProgramCourse = Course & { studySemester: number; kind: 'obligative' | 'zgjedhore' };
/** Dates are plain days, "2027-02-16", with no time zone. `endsOn` is null until it is published. */
export type Semester = { id: string; academicYear: string; season: 'dimeror' | 'veror'; startsOn: string; endsOn: string | null };
/** `id` is the offering: the course in one semester. */
export type Offering = { id: string; course: Course; semester: Semester };
/** The student's own course. `confirmed` is false until a representative confirms it. */
export type EnrolledOffering = Offering & { confirmed: boolean };
export type Enrolment = { studentId: string; fullName: string; confirmedAt: Date | null };
export type StudentProgram = { studyYear: number; program: Program };

const programColumns = `p.id, p.name, p.level, p.study_plan AS "studyPlan", p.semester_count AS "semesterCount", p.is_sample AS "isSample",
  f.id AS "facultyId", f.name AS "facultyName"`;
const semesterColumns = `s.id, s.academic_year AS "academicYear", s.season, s.starts_on::text AS "startsOn", s.ends_on::text AS "endsOn"`;
const offeringColumns = `o.id,
    json_build_object('id', c.id, 'name', c.name, 'code', c.code, 'ects', c.ects, 'isSample', c.is_sample) AS course,
    json_build_object('id', s.id, 'academicYear', s.academic_year, 'season', s.season,
                      'startsOn', s.starts_on::text, 'endsOn', s.ends_on::text) AS semester`;
const offeringFrom = `FROM course_offerings o
  JOIN courses c ON c.id = o.course_id
  JOIN semesters s ON s.id = o.semester_id`;
const offeringOrder = 'ORDER BY s.starts_on DESC, c.name, o.id';

export const catalogRepository = {
  faculties: async () => (await queryDatabase<Faculty>('SELECT id, code, name FROM faculties ORDER BY name')).rows,

  programs: async (facultyId: string | null) => (await queryDatabase<Program>(
    `SELECT ${programColumns} FROM programs p JOIN faculties f ON f.id = p.faculty_id
     WHERE $1::uuid IS NULL OR p.faculty_id = $1
     ORDER BY f.name, p.level, p.name, p.study_plan DESC`,
    [facultyId]
  )).rows,

  program: async (id: string): Promise<Program | null> => (await queryDatabase<Program>(
    `SELECT ${programColumns} FROM programs p JOIN faculties f ON f.id = p.faculty_id WHERE p.id = $1`,
    [id]
  )).rows[0] ?? null,

  programCourses: async (programId: string) => (await queryDatabase<ProgramCourse>(
    `SELECT c.id, c.name, c.code, c.ects, c.is_sample AS "isSample", pc.study_semester AS "studySemester", pc.kind
     FROM program_courses pc JOIN courses c ON c.id = pc.course_id
     WHERE pc.program_id = $1
     ORDER BY pc.study_semester, pc.kind, c.name, c.id`,
    [programId]
  )).rows,

  semesters: async () => (await queryDatabase<Semester>(`SELECT ${semesterColumns} FROM semesters s ORDER BY s.starts_on DESC`)).rows,

  offerings: async (filter: { semesterId: string | null; programId: string | null }) => (await queryDatabase<Offering>(
    `SELECT ${offeringColumns} ${offeringFrom}
     WHERE ($1::uuid IS NULL OR o.semester_id = $1)
       AND ($2::uuid IS NULL OR EXISTS (SELECT 1 FROM program_courses pc WHERE pc.course_id = o.course_id AND pc.program_id = $2))
     ${offeringOrder}`,
    [filter.semesterId, filter.programId]
  )).rows,

  studentProgram: async (userId: string): Promise<StudentProgram | null> => {
    const row = (await queryDatabase<Program & { studyYear: number }>(
      `SELECT ${programColumns}, sp.study_year AS "studyYear"
       FROM student_programs sp JOIN programs p ON p.id = sp.program_id JOIN faculties f ON f.id = p.faculty_id
       WHERE sp.user_id = $1`,
      [userId]
    )).rows[0];
    if (!row) return null;
    const { studyYear, ...program } = row;
    return { studyYear, program };
  },

  enrolledOfferings: async (userId: string) => (await queryDatabase<EnrolledOffering>(
    `SELECT ${offeringColumns}, (e.confirmed_at IS NOT NULL) AS confirmed ${offeringFrom} JOIN enrolments e ON e.offering_id = o.id WHERE e.user_id = $1 ${offeringOrder}`,
    [userId]
  )).rows,

  isEnrolled: async (userId: string, offeringId: string) => (await queryDatabase<{ enrolled: boolean }>(
    'SELECT EXISTS (SELECT 1 FROM enrolments WHERE user_id = $1 AND offering_id = $2) AS enrolled',
    [userId, offeringId]
  )).rows[0].enrolled,

  isConfirmed: async (userId: string, offeringId: string) => (await queryDatabase<{ confirmed: boolean }>(
    'SELECT EXISTS (SELECT 1 FROM enrolments WHERE user_id = $1 AND offering_id = $2 AND confirmed_at IS NOT NULL) AS confirmed',
    [userId, offeringId]
  )).rows[0].confirmed,

  /** Everyone who chose the course. Those who wait come first. */
  enrolments: async (offeringId: string) => (await queryDatabase<Enrolment>(
    `SELECT u.id AS "studentId", u.full_name AS "fullName", e.confirmed_at AS "confirmedAt"
     FROM enrolments e JOIN users u ON u.id = e.user_id
     WHERE e.offering_id = $1 ORDER BY (e.confirmed_at IS NOT NULL), u.full_name, u.id`,
    [offeringId]
  )).rows,

  /** `confirmedBy` null takes the confirmation back. False when nothing changed. */
  setConfirmed: async (offeringId: string, studentId: string, confirmedBy: string | null) => ((await queryDatabase(
    `UPDATE enrolments SET confirmed_at = CASE WHEN $3::uuid IS NULL THEN NULL ELSE NOW() END, confirmed_by = $3::uuid
     WHERE offering_id = $1 AND user_id = $2 AND (confirmed_at IS NULL) = ($3::uuid IS NOT NULL)`,
    [offeringId, studentId, confirmedBy]
  )).rowCount ?? 0) > 0
};
