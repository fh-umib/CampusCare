import { createHash } from 'node:crypto';
import type { NextFunction, Request, Response } from 'express';
import { errorResponse } from '../utils/apiResponse.js';

/**
 * T7: limit repeated failed tries, by account first.
 *
 * On campus Wi-Fi many students share one address, so a limit by address alone would
 * lock out a whole lecture hall. We count failures per account (the e-mail, or the 2FA
 * challenge), and only failures: a correct login clears the count. No new package; the
 * counts live in memory, which is enough for one server.
 */

type Entry = { failures: number; firstFailureAt: number; lockedUntil: number };

export type AttemptLimiterOptions = {
  /** Which account the request is about, or null to skip limiting. */
  key: (request: Request) => string | null;
  maxFailures: number;
  windowMs: number;
  lockMs: number;
  /** Responses that count as a failed try. */
  isFailure?: (statusCode: number) => boolean;
  now?: () => number;
};

const hash = (value: string) => createHash('sha256').update(value).digest('hex').slice(0, 32);

export function createAttemptLimiter(options: AttemptLimiterOptions) {
  const entries = new Map<string, Entry>();
  const now = options.now ?? Date.now;
  const isFailure = options.isFailure ?? ((status: number) => status === 401 || status === 403);

  const middleware = (request: Request, response: Response, next: NextFunction) => {
    const raw = options.key(request);
    if (!raw) {
      next();
      return;
    }
    const key = hash(raw);
    const current = entries.get(key);
    const time = now();
    if (current && current.lockedUntil > time) {
      const minutes = Math.ceil((current.lockedUntil - time) / 60000);
      response.setHeader('Retry-After', String(Math.ceil((current.lockedUntil - time) / 1000)));
      errorResponse(response, `Shumë prova pa sukses. Provo përsëri pas ${minutes} ${minutes === 1 ? 'minute' : 'minutash'}.`, [], 429, 'TOO_MANY_ATTEMPTS');
      return;
    }

    response.on('finish', () => {
      const at = now();
      if (response.statusCode >= 200 && response.statusCode < 300) {
        entries.delete(key);
        return;
      }
      if (!isFailure(response.statusCode)) return;
      const entry = entries.get(key);
      const fresh = !entry || at - entry.firstFailureAt > options.windowMs;
      const next: Entry = fresh ? { failures: 1, firstFailureAt: at, lockedUntil: 0 } : { ...entry, failures: entry.failures + 1 };
      if (next.failures >= options.maxFailures) next.lockedUntil = at + options.lockMs;
      entries.set(key, next);
    });

    next();
  };

  return Object.assign(middleware, { reset: () => entries.clear(), size: () => entries.size });
}

const email = (request: Request) => {
  const value = (request.body as { email?: unknown } | undefined)?.email;
  return typeof value === 'string' && value.trim() ? `email:${value.trim().toLowerCase()}` : null;
};

/** 5 wrong passwords for one account in 15 minutes: that account waits 15 minutes. */
export const loginLimiter = createAttemptLimiter({ key: email, maxFailures: 5, windowMs: 15 * 60_000, lockMs: 15 * 60_000 });

/** 5 wrong codes for one 2FA challenge: wait 15 minutes. */
export const twoFactorLimiter = createAttemptLimiter({
  key: (request) => {
    const token = (request.body as { challengeToken?: unknown } | undefined)?.challengeToken;
    return typeof token === 'string' && token ? `2fa:${token}` : null;
  },
  maxFailures: 5,
  windowMs: 15 * 60_000,
  lockMs: 15 * 60_000,
  isFailure: (status) => status === 400 || status === 401 || status === 403
});

/** Register: 5 refused tries for one e-mail in 15 minutes, then wait 15 minutes. */
export const signupLimiter = createAttemptLimiter({ key: email, maxFailures: 5, windowMs: 15 * 60_000, lockMs: 15 * 60_000, isFailure: () => true });
