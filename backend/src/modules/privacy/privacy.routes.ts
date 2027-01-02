import { Router } from 'express';
import { createAttemptLimiter } from '../../middleware/attemptLimiter.js';
import { authenticate } from '../../middleware/authenticate.js';
import { successResponse } from '../../utils/apiResponse.js';
import { asyncHandler } from '../../utils/asyncHandler.js';
import { privacyService } from './privacy.service.js';

/** 5 wrong passwords in 15 minutes: that account waits 15 minutes, as on login. */
export const deleteAccountLimiter = createAttemptLimiter({
  key: (request) => (request.currentUser ? `delete:${request.currentUser.id}` : null),
  maxFailures: 5,
  windowMs: 15 * 60_000,
  lockMs: 15 * 60_000
});

export const privacyRoutes = Router();

privacyRoutes.use(authenticate);
privacyRoutes.use((_req, res, next) => {
  res.set('Cache-Control', 'no-store');
  next();
});
privacyRoutes.get('/export', asyncHandler(async (req, res) => successResponse(res, 'Your data', await privacyService.exportMine(req.currentUser))));
privacyRoutes.post('/delete-account', deleteAccountLimiter, asyncHandler(async (req, res) => successResponse(res, 'Account deleted', await privacyService.deleteMine(req.body, req.currentUser))));
