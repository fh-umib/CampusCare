import assert from 'node:assert/strict';
import test from 'node:test';
import { authRepository } from '../repositories/auth.repository.js';
import { auditService } from '../modules/security/audit.service.js';
import { passwordUtils } from '../utils/password.js';
import { tokenUtils } from '../utils/token.js';
import type { MentorStatus, User } from '../types/user.js';
import { authService } from './auth.service.js';

const statusCode = (code: number, appCode?: string) => (error: unknown) =>
  Boolean(
    error &&
      typeof error === 'object' &&
      'statusCode' in error &&
      error.statusCode === code &&
      (!appCode || ('code' in error && error.code === appCode))
  );

test('mentor accounts wait for Admin approval', async (t) => {
  const users = new Map<string, User>();
  const original = {
    createUser: authRepository.createUser,
    findByEmail: authRepository.findByEmail,
    findById: authRepository.findById,
    record: auditService.record,
    hash: passwordUtils.hash,
    compare: passwordUtils.compare,
    sign: tokenUtils.sign
  };
  let nextId = 1;
  authRepository.createUser = async (input) => {
    const user: User = {
      id: `30000000-0000-4000-8000-${String(nextId++).padStart(12, '0')}`,
      fullName: input.fullName,
      email: input.email,
      passwordHash: input.passwordHash,
      role: input.role,
      mentorStatus: input.mentorStatus ?? 'approved',
      createdAt: new Date(),
      updatedAt: new Date()
    };
    users.set(user.id, user);
    return user;
  };
  authRepository.findByEmail = async (email) => [...users.values()].find((u) => u.email === email) ?? null;
  authRepository.findById = async (id) => users.get(id) ?? null;
  const audited: string[] = [];
  auditService.record = async (input) => {
    audited.push(input.action);
    return true;
  };
  passwordUtils.hash = async (value) => `hash:${value}`;
  passwordUtils.compare = async (value, hash) => hash === `hash:${value}`;
  tokenUtils.sign = (payload) => `token-for-${payload.userId}`;
  const setStatus = (email: string, status: MentorStatus) => {
    const user = [...users.values()].find((u) => u.email === email)!;
    users.set(user.id, { ...user, mentorStatus: status });
    return user.id;
  };

  try {
    await t.test('new mentor is pending and the response says so', async () => {
      const result = await authService.register({ fullName: 'New Mentor', email: 'mentor@example.invalid', password: 'password123', role: 'mentor' });
      assert.equal('pendingApproval' in result && result.pendingApproval, true);
      assert.equal([...users.values()][0].mentorStatus, 'pending');
      assert.ok(audited.includes('mentor_registration_pending'));
    });

    await t.test('new student is approved and gets no pending flag', async () => {
      const result = await authService.register({ fullName: 'New Student', email: 'student@example.invalid', password: 'password123', role: 'student' });
      assert.equal('pendingApproval' in result, false);
    });

    await t.test('pending mentor cannot log in', async () => {
      await assert.rejects(
        authService.login({ email: 'mentor@example.invalid', password: 'password123' }),
        statusCode(403, 'MENTOR_PENDING_APPROVAL')
      );
    });

    await t.test('pending mentor token works only for onboarding', async () => {
      const id = [...users.values()].find((u) => u.email === 'mentor@example.invalid')!.id;
      await assert.rejects(authService.getCurrentUser(id), statusCode(403, 'MENTOR_PENDING_APPROVAL'));
      const user = await authService.getCurrentUser(id, { allowPendingMentor: true });
      assert.equal(user.role, 'mentor');
      assert.equal('mentorStatus' in user, false);
    });

    await t.test('rejected mentor stays blocked, even on onboarding', async () => {
      const id = setStatus('mentor@example.invalid', 'rejected');
      await assert.rejects(authService.getCurrentUser(id, { allowPendingMentor: true }), statusCode(403, 'MENTOR_REJECTED'));
      await assert.rejects(
        authService.login({ email: 'mentor@example.invalid', password: 'password123' }),
        statusCode(403, 'MENTOR_REJECTED')
      );
    });

    await t.test('approved mentor logs in normally', async () => {
      const id = setStatus('mentor@example.invalid', 'approved');
      const result = await authService.login({ email: 'mentor@example.invalid', password: 'password123' });
      assert.ok('token' in result);
      assert.equal((await authService.getCurrentUser(id)).role, 'mentor');
    });
  } finally {
    authRepository.createUser = original.createUser;
    authRepository.findByEmail = original.findByEmail;
    authRepository.findById = original.findById;
    auditService.record = original.record;
    passwordUtils.hash = original.hash;
    passwordUtils.compare = original.compare;
    tokenUtils.sign = original.sign;
  }
});
