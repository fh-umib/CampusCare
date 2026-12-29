import assert from 'node:assert/strict';
import { once } from 'node:events';
import test from 'node:test';
import express from 'express';
import jwt from 'jsonwebtoken';
import { pool } from '../../config/database.js';
import { errorHandler } from '../../middleware/errorHandler.js';
import { authService } from '../../services/auth.service.js';
import type { PublicUser } from '../../types/user.js';
import { tokenUtils } from '../../utils/token.js';
import { catalogRoutes } from '../catalog/catalog.routes.js';
import { auditService } from '../security/audit.service.js';
import { adminUsersRoutes } from './adminUsers.routes.js';
import { roleAssignmentsRepository, type NewRoleAssignment } from './roleAssignments.repository.js';
import { roleAssignmentsService } from './roleAssignments.service.js';

const [admin, student, mentor] = (['admin', 'student', 'mentor'] as const).map((role, i): PublicUser => ({
  id: `10000000-0000-4000-8000-00000000040${i + 1}`, role, fullName: `Test ${role}`, email: `${role}@example.invalid`, createdAt: new Date(), updatedAt: new Date()
}));
const PLACE = 'c1000000-0000-4000-8000-000000000001';
const ASSIGNMENT = 'c1000000-0000-4000-8000-000000000002';
const accounts: Record<string, string> = { [admin.id]: 'admin', [student.id]: 'student', [mentor.id]: 'mentor' };

function fakes() {
  const repository = { ...roleAssignmentsRepository }, record = auditService.record;
  const created: NewRoleAssignment[] = [], audited: Parameters<typeof record>[0][] = [];
  Object.assign(roleAssignmentsRepository, {
    accountRole: async (id: string) => accounts[id] ?? null,
    scopeExists: async (_scope: string, id: string) => id === PLACE,
    create: async (input: NewRoleAssignment) => { created.push(input); return ASSIGNMENT; },
    revoke: async (_userId: string, id: string) => (id === ASSIGNMENT ? 'moderator' : null),
    list: async () => [],
    active: async () => []
  } satisfies Partial<typeof roleAssignmentsRepository>);
  auditService.record = async (input) => { audited.push(input); return true; };
  return { created, audited, restore: () => { Object.assign(roleAssignmentsRepository, repository); auditService.record = record; } };
}

test('only Admin gives, reads or takes back roles over the API, and everyone reads only their own', async () => {
  const fake = fakes();
  const { getCurrentUser } = authService, { verify } = tokenUtils;
  const secret = 'role-tests-only-secret-never-used-by-the-app';
  tokenUtils.verify = (token) => jwt.verify(token, secret) as ReturnType<typeof verify>;
  authService.getCurrentUser = async (id) => [admin, student, mentor].find((user) => user.id === id)!;
  const asked: string[] = [];
  roleAssignmentsRepository.active = async (id) => { asked.push(id); return []; };
  const app = express();
  app.use(express.json());
  app.use('/users', adminUsersRoutes);
  app.use('/catalog', catalogRoutes);
  app.use(errorHandler);
  const server = app.listen(0, '127.0.0.1');
  await once(server, 'listening');
  try {
    const { port } = server.address() as { port: number };
    const send = async (user: PublicUser | null, method: string, path: string, body?: unknown) => (await fetch(`http://127.0.0.1:${port}${path}`, {
      method,
      headers: { 'Content-Type': 'application/json', ...(user ? { Authorization: `Bearer ${jwt.sign({ userId: user.id, role: user.role }, secret)}` } : {}) },
      body: body ? JSON.stringify(body) : undefined
    })).status;
    const roles = `/users/${student.id}/roles`, body = { role: 'moderator', scope: 'course', scopeId: PLACE };

    for (const [user, status] of [[null, 401], [student, 403], [mentor, 403]] as const) {
      assert.equal(await send(user, 'GET', roles), status);
      assert.equal(await send(user, 'POST', roles, body), status);
      assert.equal(await send(user, 'DELETE', `${roles}/${ASSIGNMENT}`), status);
    }
    assert.equal(fake.created.length, 0);
    assert.equal(await send(admin, 'GET', roles), 200);
    assert.equal(await send(admin, 'POST', roles, body), 201);
    assert.equal(await send(admin, 'DELETE', `${roles}/${ASSIGNMENT}`), 200);

    assert.equal(await send(null, 'GET', '/catalog/me/roles'), 401);
    assert.equal(await send(student, 'GET', '/catalog/me/roles'), 200);
    assert.deepEqual(asked, [student.id]);
  } finally {
    server.closeAllConnections();
    server.close();
    tokenUtils.verify = verify;
    authService.getCurrentUser = getCurrentUser;
    fake.restore();
  }
});

test('the service refuses anyone but Admin, also without the route', async () => {
  const fake = fakes();
  try {
    for (const user of [student, mentor]) {
      await assert.rejects(roleAssignmentsService.list(student.id, user), { statusCode: 403 });
      await assert.rejects(roleAssignmentsService.grant(student.id, { role: 'staf', scope: 'faculty', scopeId: PLACE }, user), { statusCode: 403 });
      await assert.rejects(roleAssignmentsService.revoke(student.id, ASSIGNMENT, user), { statusCode: 403 });
    }
    assert.equal(fake.created.length, 0);
  } finally {
    fake.restore();
  }
});

test('each role is given with its place, and who gave it is written down', async () => {
  const fake = fakes();
  try {
    await roleAssignmentsService.grant(student.id, { role: 'perfaqesues', scope: 'program', scopeId: PLACE }, admin);
    await roleAssignmentsService.grant(mentor.id, { role: 'staf', scope: 'faculty', scopeId: PLACE, endsAt: '2099-09-30T23:59:00+02:00' }, admin);
    await roleAssignmentsService.grant(student.id, { role: 'moderator', scope: 'course', scopeId: PLACE }, admin);
    assert.deepEqual(fake.created.map(({ role, scope, grantedBy }) => [role, scope, grantedBy]), [['perfaqesues', 'program', admin.id], ['staf', 'faculty', admin.id], ['moderator', 'course', admin.id]]);
    assert.equal(fake.created[1].endsAt?.toISOString(), '2099-09-30T21:59:00.000Z');
    await roleAssignmentsService.revoke(student.id, ASSIGNMENT, admin);
    assert.deepEqual(fake.audited.map(({ action, entityId }) => [action, entityId]), [['role_granted', student.id], ['role_granted', mentor.id], ['role_granted', student.id], ['role_revoked', student.id]]);
  } finally {
    fake.restore();
  }
});

test('a role that makes no sense is refused', async () => {
  const fake = fakes();
  const grant = (body: unknown, userId = student.id) => roleAssignmentsService.grant(userId, body, admin);
  const good = { role: 'staf', scope: 'faculty', scopeId: PLACE };
  try {
    for (const scope of ['program', 'faculty']) await assert.rejects(grant({ role: 'moderator', scope, scopeId: PLACE }), { statusCode: 400 });
    await assert.rejects(grant({ role: 'perfaqesues', scope: 'program', scopeId: PLACE }, mentor.id), { statusCode: 400 });
    for (const wrong of [{ role: 'admin' }, { scope: 'users' }, { scopeId: 'x' }, { endsAt: '2020-01-01T00:00:00Z' }, { endsAt: '2099-01-01' }, { startsAt: '2099-02-01T00:00:00Z', endsAt: '2099-01-01T00:00:00Z' }]) {
      await assert.rejects(grant({ ...good, ...wrong }), { statusCode: 400 }, JSON.stringify(wrong));
    }
    await assert.rejects(grant({ ...good, scopeId: ASSIGNMENT }), { statusCode: 404 });
    await assert.rejects(grant(good, PLACE), { statusCode: 404 });
    await assert.rejects(roleAssignmentsService.revoke(student.id, PLACE, admin), { statusCode: 404 });
    assert.equal(fake.created.length, 0);
    roleAssignmentsRepository.create = async () => null;
    await assert.rejects(grant(good), { statusCode: 409 });
    assert.equal(fake.audited.length, 0);
  } finally {
    fake.restore();
  }
});

test('the check for other modules reads the database each time and passes values as parameters', async () => {
  const db = pool as unknown as Record<string, unknown>, original = db.query;
  const queries: { sql: string; params: unknown[] }[] = [];
  let allowed = true;
  db.query = async (sql: string, params: unknown[]) => { queries.push({ sql, params }); return { rows: [{ allowed }] }; };
  try {
    assert.equal(await roleAssignmentsService.hasRoleForOffering(student.id, 'moderator', PLACE), true);
    allowed = false;
    assert.equal(await roleAssignmentsService.hasRoleForOffering(student.id, 'moderator', PLACE), false);
    assert.equal(await roleAssignmentsService.hasRoleForFaculty(student.id, 'staf', PLACE), false);
    assert.deepEqual(queries.map((query) => query.params), [[student.id, 'moderator', PLACE], [student.id, 'moderator', PLACE], [student.id, 'staf', PLACE]]);
    assert.ok(queries.every(({ sql }) => sql.includes('r.ends_at > NOW()')));
    await assert.rejects(roleAssignmentsService.hasRoleForOffering(student.id, 'moderator', 'x'), /valid UUID/);
  } finally {
    db.query = original;
  }
});
