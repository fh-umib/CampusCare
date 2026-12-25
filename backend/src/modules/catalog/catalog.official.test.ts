import assert from 'node:assert/strict';
import { readdir, readFile } from 'node:fs/promises';
import test from 'node:test';

const folder = new URL('../../database/', import.meta.url);

test('FIMK courses 2026-2031: codes are unique and every semester gives 30 ECTS', async () => {
  const file = (await readdir(folder)).find((name) => name.endsWith('_fimk_courses_2026.sql'));
  assert.ok(file);
  const sql = await readFile(new URL(file, folder), 'utf8');
  const courses = [...sql.matchAll(/\('(\d{3}SHKI)', '(.+)', (\d+), (\d), '(obligative|zgjedhore)'\)/g)]
    .map(([, code, name, ects, semester, kind]) => ({ code, name, ects: Number(ects), semester: Number(semester), kind }));

  assert.equal(courses.length, 47);
  assert.equal(new Set(courses.map((course) => course.code)).size, 47);
  for (const semester of [1, 2, 3, 4, 5, 6]) {
    const inSemester = courses.filter((course) => course.semester === semester);
    const required = inSemester.filter((course) => course.kind === 'obligative').reduce((sum, course) => sum + course.ects, 0);
    const electives = inSemester.filter((course) => course.kind === 'zgjedhore');
    // The first digit of a code is the year of study.
    assert.ok(inSemester.every((course) => Number(course.code[0]) === Math.ceil(semester / 2)), `year of semester ${semester}`);
    // Electives of one semester all have the same ECTS, so a whole number of them must fill the rest.
    const size = electives[0]?.ects ?? 1;
    assert.ok(electives.every((course) => course.ects === size), `electives of semester ${semester}`);
    assert.equal((30 - required) % size, 0, `semester ${semester}`);
    assert.ok((30 - required) / size <= electives.length, `enough electives in semester ${semester}`);
  }
});
