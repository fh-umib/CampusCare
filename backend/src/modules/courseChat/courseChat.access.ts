import type { PublicUser } from '../../types/user.js';
import { AppError } from '../../utils/httpError.js';
import { requireCurrentUser, requireUuid } from '../../utils/moduleValidation.js';
import { roleAssignmentsService } from '../adminUsers/roleAssignments.service.js';
import { catalogService } from '../catalog/catalog.service.js';

export const courseMessageNotFound = () => new AppError(404, 'Mesazhi nuk u gjet.', [], 'COURSE_MESSAGE_NOT_FOUND');

/** Only the students and the moderators of the course get in. Admin accounts have no automatic access. */
export async function courseChatAccess(offeringId: string, user?: PublicUser) {
  const current = requireCurrentUser(user);
  requireUuid(offeringId, 'offeringId');
  const [enrolled, isModerator] = await Promise.all([
    catalogService.isEnrolled(current.id, offeringId),
    roleAssignmentsService.hasRoleForOffering(current.id, 'moderator', offeringId)
  ]);
  // The same answer for a course that does not exist, so nobody can test IDs.
  if (!enrolled && !isModerator) throw new AppError(403, 'Kjo bisedë është vetëm për studentët e lëndës.', [], 'COURSE_CHAT_FORBIDDEN');
  return { current, isModerator };
}

export async function requireCourseModerator(offeringId: string, user?: PublicUser) {
  const { current, isModerator } = await courseChatAccess(offeringId, user);
  if (!isModerator) throw new AppError(403, 'Këtë mund ta bëjë vetëm moderatori i lëndës.', [], 'COURSE_CHAT_MODERATOR_ONLY');
  return current;
}
