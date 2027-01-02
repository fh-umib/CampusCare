import assert from 'node:assert/strict';
import { once } from 'node:events';
import { readFile } from 'node:fs/promises';
import test from 'node:test';
import express from 'express';
import jwt from 'jsonwebtoken';
import { pool } from '../../config/database.js';
import { listMigrationFiles } from '../../database/migrationFiles.js';
import { errorHandler } from '../../middleware/errorHandler.js';
import { authRepository } from '../../repositories/auth.repository.js';
import { authService } from '../../services/auth.service.js';
import { notificationService } from '../../services/notification.service.js';
import type { PublicUser } from '../../types/user.js';
import { passwordUtils } from '../../utils/password.js';
import { tokenUtils } from '../../utils/token.js';
import { auditService } from '../security/audit.service.js';
import { deletionSteps, exportSections, privacyRepository } from './privacy.repository.js';
import { deleteAccountLimiter, privacyRoutes } from './privacy.routes.js';

const [student, mentor, admin] = (['student', 'mentor', 'admin'] as const).map((role, i): PublicUser => ({
  id: `10000000-0000-4000-8000-00000000050${i + 1}`, role, fullName: `Test ${role}`, email: `${role}@example.invalid`, createdAt: new Date(), updatedAt: new Date()
}));

test('download and deletion over the API', async (t) => {
  const originals = [{ ...privacyRepository }, { ...authRepository }, { ...passwordUtils }, { ...tokenUtils }, { ...authService }, { ...auditService }, { ...notificationService }];
  const targets = [privacyRepository, authRepository, passwordUtils, tokenUtils, authService, auditService, notificationService];
  const secret = 'privacy-tests-only-secret-never-used-by-the-app';
  const exported: string[] = [], deleted: string[] = [], notified: string[] = [];
  const audited: Parameters<typeof auditService.record>[0][] = [];
  tokenUtils.verify = (token) => jwt.verify(token, secret) as ReturnType<typeof tokenUtils.verify>;
  authService.getCurrentUser = async (id) => [student, mentor, admin].find((user) => user.id === id)!;
  authRepository.findById = async () => ({ ...student, passwordHash: 'hash', mentorStatus: 'approved' });
  passwordUtils.compare = async (password) => password === 'right';
  auditService.record = async (input) => { audited.push(input); return true; };
  notificationService.create = async (input) => { notified.push(input.userId!); throw new Error('must not undo the deletion'); };
  privacyRepository.exportData = async (id) => { exported.push(id); return { stresi: [] }; };
  privacyRepository.deleteStudent = async (id) => { deleted.push(id); return [{ userId: mentor.id, teamId: 't', eventId: 'e', teamName: 'Ekipi' }]; };

  const app = express();
  app.use(express.json());
  app.use(privacyRoutes);
  app.use(errorHandler);
  const server = app.listen(0, '127.0.0.1');
  await once(server, 'listening');
  const { port } = server.address() as { port: number };
  const send = (user: PublicUser | null, path: string, body?: unknown) => fetch(`http://127.0.0.1:${port}${path}`, {
    method: body ? 'POST' : 'GET',
    headers: { 'Content-Type': 'application/json', ...(user ? { Authorization: `Bearer ${jwt.sign({ userId: user.id, role: user.role }, secret)}` } : {}) },
    body: body ? JSON.stringify(body) : undefined
  });

  try {
    await t.test('nothing works without a login', async () => {
      assert.equal((await send(null, '/export')).status, 401);
      assert.equal((await send(null, '/delete-account', { password: 'right' })).status, 401);
    });
    await t.test('the download is only the signed-in person’s own, also when another ID is sent', async () => {
      const response = await send(student, `/export?userId=${mentor.id}`);
      assert.equal(response.status, 200);
      assert.equal(response.headers.get('cache-control'), 'no-store');
      assert.deepEqual(exported, [student.id]);
    });
    await t.test('mentor and Admin accounts are not deleted here', async () => {
      for (const user of [mentor, admin]) assert.equal((await send(user, '/delete-account', { password: 'right' })).status, 403);
      assert.deepEqual(deleted, []);
    });
    await t.test('without the right password nothing is deleted, and it is not a 401', async () => {
      assert.equal((await send(student, '/delete-account', { password: 5 })).status, 400);
      const wrong = await send(student, '/delete-account', { password: 'wrong' });
      assert.equal(wrong.status, 403);
      assert.equal((await wrong.json()).code, 'WRONG_PASSWORD');
      assert.deepEqual(deleted, []);
    });
    await t.test('the right password deletes only the own account, and the log does not say whose', async () => {
      audited.length = 0;
      const response = await send(student, '/delete-account', { password: 'right', userId: mentor.id });
      assert.equal(response.status, 200);
      assert.deepEqual(deleted, [student.id]);
      assert.deepEqual(audited, [{ action: 'account_deleted', entityType: 'user' }]);
      assert.deepEqual(notified, [mentor.id]);
    });
    await t.test('after 5 wrong passwords even the right one waits', async () => {
      deleted.length = 0;
      for (let i = 0; i < 5; i++) await send(student, '/delete-account', { password: 'wrong' });
      assert.equal((await send(student, '/delete-account', { password: 'right' })).status, 429);
      assert.deepEqual(deleted, []);
    });
  } finally {
    server.closeAllConnections();
    server.close();
    deleteAccountLimiter.reset();
    targets.forEach((target, i) => Object.assign(target, originals[i]));
  }
});

test('deletion is one transaction: an error undoes everything, and only a student row starts it', async () => {
  const db = pool as unknown as { connect: unknown }, original = db.connect;
  let ran: string[] = [], released = 0, found = true, failAt = '';
  db.connect = async () => ({
    query: async (sql: string) => {
      ran.push(sql);
      if (failAt && sql.startsWith(failAt)) throw new Error('stop');
      return { rows: sql.startsWith('SELECT id FROM users') && found ? [{ id: student.id }] : [] };
    },
    release: () => { released++; }
  });
  try {
    assert.deepEqual(await privacyRepository.deleteStudent(student.id), []);
    assert.equal(ran[0], 'BEGIN');
    assert.match(ran[1], /role = 'student' FOR UPDATE/);
    assert.deepEqual(ran.slice(-2), ['DELETE FROM users WHERE id = $1', 'COMMIT']);

    ran = []; failAt = 'DELETE FROM audit_logs';
    await assert.rejects(privacyRepository.deleteStudent(student.id), /stop/);
    assert.equal(ran.at(-1), 'ROLLBACK');

    ran = []; failAt = ''; found = false;
    assert.equal(await privacyRepository.deleteStudent(student.id), null);
    assert.ok(!ran.some((sql) => /^(DELETE|UPDATE)/.test(sql.trim())));
    assert.equal(released, 3);
  } finally {
    db.connect = original;
  }
});

test('no password, token or secret can be in the download', () => {
  for (const { name, sql } of exportSections) {
    assert.ok(!/password|totp|2fa|\*(?!\))|discord|provider_response/i.test(sql), name);
    assert.ok(sql.includes('$1'), name);
  }
});

test('the download has the roles, and the title of a help request only for its author', () => {
  const sql = (name: string) => exportSections.find((section) => section.name === name)!.sql;
  for (const field of ['"roli"', '"vendi"', '"prej"', '"deri"', 'r.user_id = $1']) assert.ok(sql('rolet').includes(field), field);
  assert.ok(!sql('rolet').includes('granted_by'));
  assert.match(sql('përgjigjet te ndihma'), /CASE WHEN h\.user_id = \$1 THEN h\.title ELSE/);
  assert.equal(sql('përgjigjet te ndihma').match(/h\.title/g)?.length, 1);
});

// A table that points to users without ON DELETE stops the whole deletion. If this fails for
// your new table: use ON DELETE CASCADE or SET NULL, or add a step in privacy.repository.ts.
test('every table that would block the deletion has a step here', async () => {
  const folder = new URL('../../database/', import.meta.url);
  const blocking: string[] = [];
  for (const file of await listMigrationFiles(folder)) {
    const sql = (await readFile(new URL(file, folder), 'utf8')).replace(/--.*$/gm, '');
    for (const [, table, body] of sql.matchAll(/CREATE TABLE IF NOT EXISTS (\w+)\s*\(([\s\S]*?)\n\s*\);/g)) {
      for (const [, column, rest] of body.matchAll(/(\w+) UUID[^,]*?REFERENCES users\(id\)([^,]*)/g)) if (!/ON DELETE/.test(rest)) blocking.push(`${table}.${column}`);
    }
  }
  // Only an Admin creates events, and an Admin account is not deleted here.
  const handled = blocking.filter((item) => item !== 'campus_events.created_by');
  assert.deepEqual(handled.sort(), ['event_interests.user_id', 'event_team_members.user_id', 'event_team_messages.sender_user_id', 'event_teams.leader_user_id']);
  for (const item of handled) {
    const [table, column] = item.split('.');
    assert.ok(deletionSteps.some((sql) => sql.startsWith(`DELETE FROM ${table} WHERE ${column} = $1`)), item);
  }
});
