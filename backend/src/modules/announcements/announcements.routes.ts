import { Router } from 'express';
import { authenticate } from '../../middleware/authenticate.js';
import { asyncHandler } from '../../utils/asyncHandler.js';
import { successResponse } from '../../utils/apiResponse.js';
import { announcementsService } from './announcements.service.js';

export const announcementsRoutes = Router();

// Reading needs no account: a link shared in Viber must always open.
announcementsRoutes.get('/', asyncHandler(async (req, res) => successResponse(res, 'Announcements retrieved', await announcementsService.list(req.query))));
announcementsRoutes.get('/:id', asyncHandler(async (req, res) => successResponse(res, 'Announcement retrieved', await announcementsService.get(req.params.id))));

// Writing: an approved mentor (pending mentors cannot log in) or an admin.
announcementsRoutes.post('/', authenticate, asyncHandler(async (req, res) => successResponse(res, 'Announcement created', await announcementsService.create(req.body, req.currentUser), 201)));
announcementsRoutes.patch('/:id', authenticate, asyncHandler(async (req, res) => successResponse(res, 'Announcement updated', await announcementsService.update(req.params.id, req.body, req.currentUser))));
announcementsRoutes.post('/:id/cancel', authenticate, asyncHandler(async (req, res) => successResponse(res, 'Announcement cancelled', await announcementsService.cancel(req.params.id, req.currentUser))));
