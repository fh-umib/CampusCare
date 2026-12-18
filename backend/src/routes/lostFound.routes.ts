import { Router } from 'express';
import { lostFoundController } from '../controllers/lostFound.controller.js';
import { authenticate } from '../middleware/authenticate.js';
import { asyncHandler } from '../utils/asyncHandler.js';

export const lostFoundRoutes = Router();

// T8: same rule as the other modules: an account is needed to see the reports.
lostFoundRoutes.get('/', authenticate, asyncHandler(lostFoundController.list));
lostFoundRoutes.get('/:id', authenticate, asyncHandler(lostFoundController.getById));
lostFoundRoutes.post('/', authenticate, asyncHandler(lostFoundController.create));
lostFoundRoutes.patch('/:id/status', authenticate, asyncHandler(lostFoundController.updateStatus));
