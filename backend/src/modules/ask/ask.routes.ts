import { Router } from 'express';
import { successResponse } from '../../utils/apiResponse.js';
import { AppError } from '../../utils/httpError.js';
import { answerQuestion, MAX_QUESTION_LENGTH } from './ask.match.js';

/**
 * POST /api/ask  { question }  →  { status, facts }
 *
 * Open without an account. The question text is never stored or logged. We only count
 * how often we had no answer, so we know what is missing.
 */

// DEMO SWITCH. Facts without the second check (T6), and the "Shembull" examples, are
// served only when ASK_INCLUDE_UNCHECKED=true is set on the server. Set it on the demo
// server only; the page then marks every such answer. Without it, nothing unchecked
// is ever shown.
const includeUnchecked = process.env.ASK_INCLUDE_UNCHECKED === 'true';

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

askRoutes.post('/', (request, response) => {
  const question = readQuestion(request.body);
  const result = answerQuestion(question, { includeUnchecked });
  if (result.status === 'unknown') unknownCount += 1;
  successResponse(response, 'OK', result);
});
