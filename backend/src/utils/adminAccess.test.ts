import assert from 'node:assert/strict';
import test from 'node:test';
import { isApprovedAdminEmail } from './adminAccess.js';

test('the approved admin address matches regardless of case and spaces', () => {
  assert.equal(isApprovedAdminEmail('Admin@Example.com', ' admin@example.com '), true);
});

test('another address is not approved', () => {
  assert.equal(isApprovedAdminEmail('someone@example.com', 'admin@example.com'), false);
});

test('without ADMIN_EMAIL nobody is approved, not even an empty email', () => {
  assert.equal(isApprovedAdminEmail('admin@example.com', ''), false);
  assert.equal(isApprovedAdminEmail('', ''), false);
  assert.equal(isApprovedAdminEmail('', '   '), false);
});
