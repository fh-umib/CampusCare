import { Router } from 'express';
import { asyncHandler } from '../../utils/asyncHandler.js';
import { successResponse } from '../../utils/apiResponse.js';
import { umibNewsService } from './umibNews.service.js';

export const umibNewsRoutes = Router();

// Public, like the news at umib.net itself.
umibNewsRoutes.get('/', asyncHandler(async (_req, res) => successResponse(res, 'University news retrieved', await umibNewsService.list())));
