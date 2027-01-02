import { Router } from 'express';
import { env } from '../../config/env.js';
import { successResponse } from '../../utils/apiResponse.js';
import { asyncHandler } from '../../utils/asyncHandler.js';
import { AppError } from '../../utils/httpError.js';
import { answerWithAi, configuredAi } from './ask.ai.js';
import { MAX_QUESTION_LENGTH } from './ask.match.js';

/**
 * POST /api/ask  { question }  →  { status, facts, passages, byAi? }
 *
 * Open without an account. The question text is never stored or logged. We only count
 * how often we had no answer, so we know what is missing.
 */

// Unchecked facts are served only outside production, and only when asked for, so the
// team can try the page before the second check (T6) is done.
const includeUnchecked = env.nodeEnv !== 'production' && process.env.ASK_INCLUDE_UNCHECKED === 'true';

let unknownCount = 0;
export const askStats = () => ({ unknownCount });

export function readQuestion(body: unknown) {
  const value = body && typeof body === 'object' ? (body as { question?: unknown }).question : undefined;
  if (typeof value !== 'string' || !value.trim()) {
    throw new AppError(400, 'Shkruaj një pyetje.');
  }
  const question = value.trim();
  if (question.length > MAX_QUESTION_LENGTH) {
    throw new AppError(400, `Pyetja është shumë e gjatë. Më së shumti ${MAX_QUESTION_LENGTH} shkronja.`);
  }
  return question;
}

export const askRoutes = Router();

askRoutes.post(
  '/',
  asyncHandler(async (request, response) => {
    const question = readQuestion(request.body);
    const result = await answerWithAi(question, { includeUnchecked }, configuredAi());
    if (result.status === 'unknown') unknownCount += 1;
    successResponse(response, 'OK', result);
  })
);
