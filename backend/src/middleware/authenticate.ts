import type { NextFunction, Request, Response } from 'express';
import { authService } from '../services/auth.service.js';
import { tokenUtils } from '../utils/token.js';
import { AppError } from '../utils/httpError.js';

async function authenticateRequest(request: Request, next: NextFunction, options: { allowPendingMentor?: boolean }) {
  try {
    const authHeader = request.headers.authorization;

    if (!authHeader?.startsWith('Bearer ')) {
      throw new AppError(401, 'Authentication token is required');
    }

    const token = authHeader.replace('Bearer ', '').trim();
    const payload = tokenUtils.verify(token);
    if(payload.purpose==='admin-2fa')throw new AppError(401,'Authentication required');
    request.currentUser = await authService.getCurrentUser(payload.userId, options);

    next();
  } catch (error) {
    next(error);
  }
}

export function authenticate(request: Request, _response: Response, next: NextFunction) {
  return authenticateRequest(request, next, {});
}

// Only for completing the onboarding profile right after registration:
// a mentor waiting for Admin approval may save their profile, nothing else.
export function authenticateAllowPendingMentor(request: Request, _response: Response, next: NextFunction) {
  return authenticateRequest(request, next, { allowPendingMentor: true });
}

export const requireAuth = authenticate;
