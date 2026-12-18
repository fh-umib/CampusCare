import { Router } from 'express';
import { authController } from '../controllers/auth.controller.js';
import { authenticate } from '../middleware/authenticate.js';
import { asyncHandler } from '../utils/asyncHandler.js';
import { loginLimiter, signupLimiter, twoFactorLimiter } from '../middleware/attemptLimiter.js';

export const authRoutes = Router();

authRoutes.post('/register', signupLimiter, asyncHandler(authController.register));
authRoutes.post('/login', loginLimiter, asyncHandler(authController.login));
authRoutes.post('/2fa/verify', twoFactorLimiter, asyncHandler(authController.verifyTwoFactor));
authRoutes.post('/forgot-password', asyncHandler(authController.forgotPassword));
authRoutes.get('/me', authenticate, asyncHandler(authController.me));
