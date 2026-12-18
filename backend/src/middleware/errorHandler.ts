import type { ErrorRequestHandler } from 'express';
import { AppError } from '../utils/httpError.js';
import { errorResponse } from '../utils/apiResponse.js';
import { env } from '../config/env.js';
import { logger } from '../utils/logger.js';

export const errorHandler: ErrorRequestHandler = (error, request, response, _next) => {
  void _next;

  if (error instanceof AppError) {
    if (error.statusCode >= 500) {
      logger.error('request_error', {
        requestId: request.requestId,
        route: request.originalUrl.split('?')[0],
        code: error.code,
        message: env.nodeEnv === 'development' ? (error.internalMessage ?? error.message) : error.message
      });
    }
    errorResponse(response, error.message, error.errors, error.statusCode, error.code);
    return;
  }

  // T7: a broken or too large request body is the client's mistake, not a server error,
  // and the parser's own text stays out of the answer.
  const parserType = (error as { type?: unknown } | null)?.type;
  if (parserType === 'entity.parse.failed') {
    errorResponse(response, 'The request body is not valid JSON.', [], 400, 'INVALID_JSON');
    return;
  }
  if (parserType === 'entity.too.large') {
    errorResponse(response, 'The request is too large.', [], 413, 'PAYLOAD_TOO_LARGE');
    return;
  }

  logger.error('unhandled_error', {
    requestId: request.requestId,
    message: error instanceof Error ? error.message : 'Unknown error',
    ...(env.nodeEnv === 'development' && error instanceof Error ? { stack: error.stack } : {})
  });
  errorResponse(response, 'Internal server error', [], 500, 'INTERNAL_ERROR');
};
