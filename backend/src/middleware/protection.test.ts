import assert from 'node:assert/strict';
import type { AddressInfo } from 'node:net';
import test from 'node:test';
import express from 'express';
import { createAttemptLimiter } from './attemptLimiter.js';
import { app } from '../app.js';

async function serve(handler: express.Express) {
  const server = handler.listen(0);
  await new Promise((resolve) => server.once('listening', resolve));
  const { port } = server.address() as AddressInfo;
  return { url: `http://127.0.0.1:${port}`, close: () => new Promise((resolve) => server.close(resolve)) };
}

test('repeated failures lock one account, not the others, and success clears the count', async () => {
  let clock = 1_000_000;
  const limiter = createAttemptLimiter({ key: (req) => `email:${String(req.body?.email)}`, maxFailures: 5, windowMs: 60_000, lockMs: 60_000, now: () => clock });
  const mini = express();
  mini.use(express.json());
  mini.post('/login', limiter, (req, res) => { res.status(req.body.password === 'right' ? 200 : 401).json({}); });
  const server = await serve(mini);
  const login = (email: string, password: string) => fetch(`${server.url}/login`, { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ email, password }) });
  try {
    for (let i = 0; i < 4; i += 1) assert.equal((await login('a@x.com', 'wrong')).status, 401);
    assert.equal((await login('a@x.com', 'right')).status, 200, 'four mistakes and then the right password still works');
    for (let i = 0; i < 5; i += 1) assert.equal((await login('a@x.com', 'wrong')).status, 401);
    const locked = await login('a@x.com', 'right');
    assert.equal(locked.status, 429);
    const body = await locked.json() as { message: string; code: string };
    assert.equal(body.code, 'TOO_MANY_ATTEMPTS');
    assert.match(body.message, /Provo përsëri pas 1 minute/);
    assert.equal((await login('b@x.com', 'right')).status, 200, 'another student on the same Wi-Fi is not blocked');
    clock += 61_000;
    assert.equal((await login('a@x.com', 'right')).status, 200, 'the lock ends on time');
  } finally {
    await server.close();
  }
});

test('the API sends standard security headers and hides the framework', async () => {
  const server = await serve(app);
  try {
    const response = await fetch(`${server.url}/health`);
    assert.equal(response.headers.get('x-powered-by'), null);
    assert.equal(response.headers.get('x-content-type-options'), 'nosniff');
    assert.equal(response.headers.get('x-frame-options'), 'DENY');
    assert.equal(response.headers.get('referrer-policy'), 'no-referrer');
    assert.match(response.headers.get('content-security-policy') ?? '', /default-src 'none'/);
  } finally {
    await server.close();
  }
});

test('broken JSON gets a clean 400, with no parser details', async () => {
  const server = await serve(app);
  try {
    const response = await fetch(`${server.url}/api/auth/login`, { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: '{"email": "a@x.com", ' });
    assert.equal(response.status, 400);
    const text = await response.text();
    assert.match(text, /INVALID_JSON/);
    assert.equal(/Unexpected|SyntaxError|position|at \w+ \(/.test(text), false);
  } finally {
    await server.close();
  }
});
