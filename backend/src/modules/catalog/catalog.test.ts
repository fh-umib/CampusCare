import assert from 'node:assert/strict';
import { once } from 'node:events';
import test from 'node:test';
import express from 'express';
import { errorHandler } from '../../middleware/errorHandler.js';
import type { PublicUser } from '../../types/user.js';
import { roleAssignmentsService } from '../adminUsers/roleAssignments.service.js';
import { auditService } from '../security/audit.service.js';
import { catalogRepository, type Program } from './catalog.repository.js';
import { catalogRoutes } from './catalog.routes.js';
import { addSampleCourses, assertLocalDatabase, sampleCourses, sampleSemesters } from './catalog.sample.js';
import { catalogService } from './catalog.service.js';

const ID = 'c1000000-0000-4000-8000-000000000001';
const student: PublicUser = { id: '10000000-0000-4000-8000-000000000301', role: 'student', fullName: 'Test student', email: 'student@example.invalid', createdAt: new Date(), updatedAt: new Date() };
const program: Program = { id: ID, name: 'Shembull', level: 'bachelor', studyPlan: '2022', semesterCount: null, isSample: true, facultyId: ID, facultyName: 'Fakulteti' };

function patch(values: Partial<typeof catalogRepository>) {
  const originals = { ...catalogRepository };
  Object.assign(catalogRepository, values);
  return () => Object.assign(catalogRepository, originals);
}

test('every address needs a login', async () => {
  const app = express();
  app.use('/catalog', catalogRoutes);
  app.use(errorHandler);
  const server = app.listen(0);
  await once(server, 'listening');
  try {
    const { port } = server.address() as { port: number };
    for (const path of ['faculties', 'programs', `programs/${ID}/courses`, 'semesters', 'offerings', `offerings/${ID}/enrolments`, 'me']) {
      const response = await fetch(`http://127.0.0.1:${port}/catalog/${path}`);
      assert.equal(response.status, 401, path);
    }
  } finally {
    server.close();
  }
});

test('a wrong ID is refused before the database is asked', async () => {
  const restore = patch({ programs: async () => assert.fail('asked the database'), offerings: async () => assert.fail('asked the database') });
  try {
    assert.throws(() => catalogService.programs({ facultyId: 'x' }), /valid UUID/);
    assert.throws(() => catalogService.programs({ facultyId: [ID, ID] }), /single ID/);
    assert.throws(() => catalogService.offerings({ semesterId: "' OR 1=1" }), /valid UUID/);
    assert.throws(() => catalogService.isEnrolled(student.id, 'x'), /valid UUID/);
    await assert.rejects(catalogService.programCourses('x'), /valid UUID/);
  } finally {
    restore();
  }
});

test('filters reach the repository, and a missing filter is null', async () => {
  const seen: unknown[] = [];
  const restore = patch({ offerings: async (filter) => { seen.push(filter); return []; } });
  try {
    await catalogService.offerings({ programId: ID });
    await catalogService.offerings({ semesterId: '' });
    assert.deepEqual(seen, [{ semesterId: null, programId: ID }, { semesterId: null, programId: null }]);
  } finally {
    restore();
  }
});

test('an unknown program is 404', async () => {
  const restore = patch({ program: async () => null });
  try {
    await assert.rejects(catalogService.programCourses(ID), { statusCode: 404 });
  } finally {
    restore();
  }
});

test('"mine" reads only the signed-in user, also before the student has chosen anything', async () => {
  const asked: string[] = [];
  const restore = patch({
    studentProgram: async (userId) => { asked.push(userId); return null; },
    enrolledOfferings: async (userId) => { asked.push(userId); return []; }
  });
  try {
    assert.deepEqual(await catalogService.mine(student), { program: null, studyYear: null, offerings: [] });
    assert.deepEqual(asked, [student.id, student.id]);
    await assert.rejects(catalogService.mine(undefined));
    patch({ studentProgram: async () => ({ studyYear: 2, program }) });
    assert.deepEqual(await catalogService.mine(student), { program, studyYear: 2, offerings: [] });
  } finally {
    restore();
  }
});

test('only the representative of the course, or Admin, sees and confirms its students', async () => {
  const other = '10000000-0000-4000-8000-000000000302';
  const asked: unknown[] = [], written: unknown[] = [], audited: string[] = [];
  const services = { role: roleAssignmentsService.hasRoleForOffering, record: auditService.record };
  let representative = false, changed = true, enrolled = true;
  roleAssignmentsService.hasRoleForOffering = async (...args) => { asked.push(args); return representative; };
  auditService.record = async (input) => { audited.push(`${input.action} ${input.entityId}`); return true; };
  const restore = patch({
    enrolments: async () => [{ studentId: other, fullName: 'Test', confirmedAt: null }],
    isEnrolled: async () => enrolled,
    setConfirmed: async (...args) => { written.push(args); return changed; }
  });
  try {
    await assert.rejects(catalogService.enrolments(ID, student), { statusCode: 403 });
    await assert.rejects(catalogService.confirm(ID, other, student), { statusCode: 403 });
    await assert.rejects(catalogService.unconfirm(ID, other, student), { statusCode: 403 });
    await assert.rejects(catalogService.enrolments(ID, undefined));
    await assert.rejects(catalogService.confirm('x', other, student), /valid UUID/);
    assert.deepEqual(written, []);
    assert.deepEqual(asked[0], [student.id, 'perfaqesues', ID]);

    representative = true;
    assert.equal((await catalogService.enrolments(ID, student)).length, 1);
    assert.deepEqual(await catalogService.confirm(ID, other, student), { confirmed: true });
    assert.deepEqual(await catalogService.unconfirm(ID, other, student), { confirmed: false });
    assert.deepEqual(written, [[ID, other, student.id], [ID, other, null]]);

    // Confirming twice is fine and is not written again. A student who did not choose the course is 404.
    changed = false;
    assert.deepEqual(await catalogService.confirm(ID, other, student), { confirmed: true });
    enrolled = false;
    await assert.rejects(catalogService.confirm(ID, other, student), { statusCode: 404 });
    assert.deepEqual(audited, [`enrolment_confirmed ${other}`, `enrolment_unconfirmed ${other}`]);

    representative = false;
    assert.equal((await catalogService.enrolments(ID, { ...student, role: 'admin' })).length, 1);
  } finally {
    restore();
    roleAssignmentsService.hasRoleForOffering = services.role;
    auditService.record = services.record;
  }
});

test('every invented course says "Shembull", and an unpublished end of semester stays empty', async () => {
  assert.ok(sampleCourses.every((course) => course.name.startsWith('Shembull')));
  assert.deepEqual(sampleCourses.filter((course) => course.season === 'veror').map((course) => course.studySemester), [2, 2, 4, 4]);
  assert.equal(sampleSemesters.find((semester) => semester.season === 'dimeror')?.endsOn, null);
  const statements: string[] = [];
  await addSampleCourses({ query: async (sql) => statements.push(sql) });
  assert.ok(statements.every((sql) => sql.includes('ON CONFLICT DO NOTHING')));
});

test('sample courses are refused outside this computer', () => {
  for (const url of [undefined, '', 'not a url', 'postgresql://u:p@db.example.invalid/campuscare', 'postgresql://u:p@localhost.example.invalid/campuscare', 'postgresql://u:p@localhost/campuscare?host=db.example.invalid']) {
    assert.throws(() => assertLocalDatabase(url), /only for a local database/, String(url));
  }
  for (const url of ['postgresql://u:p@localhost:5432/campuscare', 'postgresql://u:p@127.0.0.1/campuscare']) assert.doesNotThrow(() => assertLocalDatabase(url));
});
