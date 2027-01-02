import { Router } from 'express';
import { authenticate } from '../../middleware/authenticate.js';
import { asyncHandler } from '../../utils/asyncHandler.js';
import { successResponse } from '../../utils/apiResponse.js';
import { roleAssignmentsService } from '../adminUsers/roleAssignments.service.js';
import { catalogService } from './catalog.service.js';

export const catalogRoutes = Router();

catalogRoutes.use(authenticate);
catalogRoutes.get('/faculties', asyncHandler(async (_req, res) => successResponse(res, 'Faculties retrieved', await catalogService.faculties())));
catalogRoutes.get('/programs', asyncHandler(async (req, res) => successResponse(res, 'Programs retrieved', await catalogService.programs(req.query))));
catalogRoutes.get('/programs/:id/courses', asyncHandler(async (req, res) => successResponse(res, 'Program courses retrieved', await catalogService.programCourses(req.params.id))));
catalogRoutes.get('/semesters', asyncHandler(async (_req, res) => successResponse(res, 'Semesters retrieved', await catalogService.semesters())));
catalogRoutes.get('/offerings', asyncHandler(async (req, res) => successResponse(res, 'Course offerings retrieved', await catalogService.offerings(req.query))));
catalogRoutes.get('/me', asyncHandler(async (req, res) => successResponse(res, 'Your program and courses retrieved', await catalogService.mine(req.currentUser))));
catalogRoutes.get('/me/roles', asyncHandler(async (req, res) => successResponse(res, 'Your roles retrieved', await roleAssignmentsService.mine(req.currentUser))));

// Who is really in a course. The service checks that the person is its representative.
catalogRoutes.get('/offerings/:id/enrolments', asyncHandler(async (req, res) => successResponse(res, 'Students of the course retrieved', await catalogService.enrolments(req.params.id, req.currentUser))));
catalogRoutes.put('/offerings/:id/enrolments/:studentId/confirmation', asyncHandler(async (req, res) => successResponse(res, 'Student confirmed', await catalogService.confirm(req.params.id, req.params.studentId, req.currentUser))));
catalogRoutes.delete('/offerings/:id/enrolments/:studentId/confirmation', asyncHandler(async (req, res) => successResponse(res, 'Confirmation taken back', await catalogService.unconfirm(req.params.id, req.params.studentId, req.currentUser))));
