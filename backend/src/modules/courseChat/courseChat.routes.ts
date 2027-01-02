import { Router } from 'express';
import { authenticate } from '../../middleware/authenticate.js';
import { asyncHandler } from '../../utils/asyncHandler.js';
import { successResponse } from '../../utils/apiResponse.js';
import { courseChatService } from './courseChat.service.js';

export const courseChatRoutes = Router();

courseChatRoutes.use(authenticate);
courseChatRoutes.get('/', asyncHandler(async (req, res) => successResponse(res, 'Course chats retrieved', await courseChatService.list(req.currentUser))));
courseChatRoutes.get('/:offeringId/messages', asyncHandler(async (req, res) => successResponse(res, 'Messages retrieved', await courseChatService.messages(req.params.offeringId, req.query, req.currentUser))));
courseChatRoutes.post('/:offeringId/messages', asyncHandler(async (req, res) => successResponse(res, 'Message sent', await courseChatService.send(req.params.offeringId, req.body, req.currentUser), 201)));
courseChatRoutes.get('/:offeringId/pinned', asyncHandler(async (req, res) => successResponse(res, 'Pinned messages retrieved', await courseChatService.pinned(req.params.offeringId, req.currentUser))));
courseChatRoutes.post('/:offeringId/read', asyncHandler(async (req, res) => successResponse(res, 'Messages marked as read', await courseChatService.markRead(req.params.offeringId, req.body, req.currentUser))));
courseChatRoutes.put('/:offeringId/messages/:messageId/pin', asyncHandler(async (req, res) => successResponse(res, 'Message pinned', await courseChatService.pin(req.params.offeringId, req.params.messageId, req.currentUser))));
courseChatRoutes.delete('/:offeringId/messages/:messageId/pin', asyncHandler(async (req, res) => successResponse(res, 'Message unpinned', await courseChatService.unpin(req.params.offeringId, req.params.messageId, req.currentUser))));
