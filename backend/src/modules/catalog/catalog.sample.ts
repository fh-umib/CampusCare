/**
 * One sample program, so people can build before we have the real course lists.
 *
 * Real: the faculty and program names, and the dates of the summer semester (official
 * calendar 2026/27, same as `modules/ask/facts.ts`).
 * Invented: every course. Names start with "Shembull" and `is_sample` is true.
 *
 * Fixed IDs, so running it twice adds nothing twice. To run it on a local database, from `backend/`:
 *   npx tsx src/modules/catalog/catalog.sample.run.ts
 */
export type Queryable = { query: (sql: string, params?: unknown[]) => Promise<unknown> };

const id = (kind: number, n: number) => `c${kind}000000-0000-4000-8000-${String(n).padStart(12, '0')}`;

export const sampleIds = { faculty: id(0, 1), program: id(1, 1), semester: id(3, 1) };

/** Two courses for each of the first four semesters of study. */
export const sampleCourses = ['A', 'B', 'C', 'D', 'E', 'F', 'G', 'H'].map((letter, index) => ({
  id: id(2, index + 1),
  offeringId: id(4, index + 1),
  name: `Shembull: Lënda ${letter}`,
  studySemester: Math.floor(index / 2) + 1,
  kind: letter === 'H' ? 'zgjedhore' : 'obligative'
}));

/** Only courses of an even semester of study are taught in the summer semester. */
export const taughtInSummer = sampleCourses.filter((course) => course.studySemester % 2 === 0);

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
    `INSERT INTO programs (id, faculty_id, name, level, is_sample)
     SELECT $1, id, 'Shembull: Shkenca Kompjuterike dhe Inxhinieri', 'bachelor', TRUE FROM faculties WHERE code = 'fimk'
     ON CONFLICT DO NOTHING`,
    [sampleIds.program]
  );
  await db.query(
    `INSERT INTO semesters (id, academic_year, season, starts_on, ends_on)
     VALUES ($1, '2026/27', 'veror', '2027-02-16', '2027-05-31') ON CONFLICT DO NOTHING`,
    [sampleIds.semester]
  );
  for (const course of sampleCourses) {
    await db.query('INSERT INTO courses (id, name, is_sample) VALUES ($1, $2, TRUE) ON CONFLICT DO NOTHING', [course.id, course.name]);
    await db.query(
      'INSERT INTO program_courses (program_id, course_id, study_semester, kind) VALUES ($1, $2, $3, $4) ON CONFLICT DO NOTHING',
      [sampleIds.program, course.id, course.studySemester, course.kind]
    );
  }
  for (const course of taughtInSummer) {
    await db.query(
      `INSERT INTO course_offerings (id, course_id, semester_id)
       SELECT $1, $2, id FROM semesters WHERE academic_year = '2026/27' AND season = 'veror' ON CONFLICT DO NOTHING`,
      [course.offeringId, course.id]
    );
  }
}
