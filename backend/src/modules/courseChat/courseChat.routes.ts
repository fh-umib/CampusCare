import { Router } from 'express';
import { authenticate } from '../../middleware/authenticate.js';
import { asyncHandler } from '../../utils/asyncHandler.js';
import { successResponse } from '../../utils/apiResponse.js';
import { courseChatModerationService } from './courseChat.moderation.service.js';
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

// Moderation. Everyone in the course may report. The rest is only for its moderator, checked in the service.
courseChatRoutes.post('/:offeringId/messages/:messageId/reports', asyncHandler(async (req, res) => successResponse(res, 'Message reported', await courseChatModerationService.report(req.params.offeringId, req.params.messageId, req.body, req.currentUser), 201)));
courseChatRoutes.get('/:offeringId/reports', asyncHandler(async (req, res) => successResponse(res, 'Reports retrieved', await courseChatModerationService.reports(req.params.offeringId, req.currentUser))));
courseChatRoutes.post('/:offeringId/messages/:messageId/dismiss-reports', asyncHandler(async (req, res) => successResponse(res, 'Reports dismissed', await courseChatModerationService.dismissReports(req.params.offeringId, req.params.messageId, req.currentUser))));
courseChatRoutes.post('/:offeringId/messages/:messageId/remove', asyncHandler(async (req, res) => successResponse(res, 'Message removed', await courseChatModerationService.remove(req.params.offeringId, req.params.messageId, req.body, req.currentUser))));
courseChatRoutes.post('/:offeringId/messages/:messageId/block-author', asyncHandler(async (req, res) => successResponse(res, 'Author blocked', await courseChatModerationService.blockAuthor(req.params.offeringId, req.params.messageId, req.body, req.currentUser))));
courseChatRoutes.get('/:offeringId/blocks', asyncHandler(async (req, res) => successResponse(res, 'Blocks retrieved', await courseChatModerationService.blocks(req.params.offeringId, req.currentUser))));
courseChatRoutes.delete('/:offeringId/blocks/:blockId', asyncHandler(async (req, res) => successResponse(res, 'Block lifted', await courseChatModerationService.unblock(req.params.offeringId, req.params.blockId, req.currentUser))));
