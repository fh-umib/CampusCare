/**
 * One sample program, so people can build before we have the real course lists.
 *
 * Real:
 * - the faculty and the program, with 6 semesters:
 *   https://umib.net/fakulteti-inxhinierise-mekanike-dhe-kompjuterike/syllabusi-informatike-inxhinierike/
 * - the start of the winter semester, from the official timetable. Its end is not published:
 *   https://umib.net/wp-content/uploads/2026/10/Shkenca-Kompjuterike-dhe-Inxhinieri.pdf
 * - the summer semester, from the official calendar 2026/27 (same as `modules/ask/facts.ts`).
 * Invented: every course. Names start with "Shembull" and `is_sample` is true.
 *
 * Fixed IDs, so running it twice adds nothing twice. To run it on a local database, from `backend/`:
 *   npx tsx src/modules/catalog/catalog.sample.run.ts
 */
export type Queryable = { query: (sql: string, params?: unknown[]) => Promise<unknown> };

const id = (kind: number, n: number) => `c${kind}000000-0000-4000-8000-${String(n).padStart(12, '0')}`;

export const sampleIds = { faculty: id(0, 1), program: id(1, 1) };

export const sampleSemesters = [
  { id: id(3, 2), season: 'dimeror', startsOn: '2026-10-01', endsOn: null },
  { id: id(3, 1), season: 'veror', startsOn: '2027-02-16', endsOn: '2027-05-31' }
] as const;

/** Two courses for each of the first four semesters of study. Odd semesters are taught in winter, even ones in summer. */
export const sampleCourses = ['A', 'B', 'C', 'D', 'E', 'F', 'G', 'H'].map((letter, index) => ({
  id: id(2, index + 1),
  offeringId: id(4, index + 1),
  name: `Shembull: Lënda ${letter}`,
  studySemester: Math.floor(index / 2) + 1,
  season: Math.floor(index / 2) % 2 === 0 ? 'dimeror' : 'veror',
  kind: letter === 'H' ? 'zgjedhore' : 'obligative'
}));

const LOCAL_HOSTS = ['localhost', '127.0.0.1', '[::1]'];

/** Refuses everything that is not a database on this computer. */
export function assertLocalDatabase(url: string | undefined) {
  let host = '';
  try {
    const parsed = new URL(url ?? '');
    // `?host=` in the address wins over the host name in the driver, so it is refused too.
    host = parsed.searchParams.has('host') ? '' : parsed.hostname;
  } catch {
    // An empty or broken address is refused below.
  }
  if (!LOCAL_HOSTS.includes(host)) throw new Error('Sample courses are only for a local database. Nothing was added.');
}

export async function addSampleCourses(db: Queryable) {
  await db.query(
    `INSERT INTO faculties (id, code, name) VALUES ($1, 'fimk', 'Fakulteti i Inxhinierisë Mekanike dhe Kompjuterike') ON CONFLICT DO NOTHING`,
    [sampleIds.faculty]
  );
  await db.query(
    `INSERT INTO programs (id, faculty_id, name, level, study_plan, semester_count, is_sample)
     SELECT $1, id, 'Shembull: Shkenca Kompjuterike dhe Inxhinieri', 'bachelor', '2026-2031', 6, TRUE FROM faculties WHERE code = 'fimk'
     ON CONFLICT DO NOTHING`,
    [sampleIds.program]
  );
  for (const semester of sampleSemesters) {
    await db.query(
      `INSERT INTO semesters (id, academic_year, season, starts_on, ends_on)
       VALUES ($1, '2026/27', $2, $3, $4) ON CONFLICT DO NOTHING`,
      [semester.id, semester.season, semester.startsOn, semester.endsOn]
    );
  }
  for (const course of sampleCourses) {
    await db.query('INSERT INTO courses (id, name, is_sample) VALUES ($1, $2, TRUE) ON CONFLICT DO NOTHING', [course.id, course.name]);
    await db.query(
      'INSERT INTO program_courses (program_id, course_id, study_semester, kind) VALUES ($1, $2, $3, $4) ON CONFLICT DO NOTHING',
      [sampleIds.program, course.id, course.studySemester, course.kind]
    );
    await db.query(
      `INSERT INTO course_offerings (id, course_id, semester_id)
       SELECT $1, $2, id FROM semesters WHERE academic_year = '2026/27' AND season = $3 ON CONFLICT DO NOTHING`,
      [course.offeringId, course.id, course.season]
    );
  }
}
