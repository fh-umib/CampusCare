import type { AssignedRole } from '../../types/roles.js';
import type { PublicUser } from '../../types/user.js';
import { AppError } from '../../utils/httpError.js';
import { requireCurrentUser, requireEnum, requireObject, requireUuid } from '../../utils/moduleValidation.js';
import { auditService } from '../security/audit.service.js';
import { roleAssignmentsRepository, type RoleScope } from './roleAssignments.repository.js';

const ROLES: readonly AssignedRole[] = ['perfaqesues', 'moderator', 'staf'];
const SCOPES: readonly RoleScope[] = ['faculty', 'program', 'course'];
const TIME = /^\d{4}-\d{2}-\d{2}T\d{2}:\d{2}(:\d{2}(\.\d{1,3})?)?(Z|[+-]\d{2}:\d{2})$/;

function requireAdmin(user?: PublicUser) {
  const current = requireCurrentUser(user);
  if (current.role !== 'admin') throw new AppError(403, 'Only Admin can manage roles.', [], 'ROLES_FORBIDDEN');
  return current;
}

function optionalTime(value: unknown, field: string) {
  if (value === undefined || value === null) return null;
  const time = typeof value === 'string' && TIME.test(value) ? new Date(value) : null;
  if (!time || Number.isNaN(time.getTime())) throw new AppError(400, `${field} must be a time with a time zone, like 2027-09-30T23:59:00+02:00`);
  return time;
}

async function requireAccount(userId: string) {
  requireUuid(userId);
  const role = await roleAssignmentsRepository.accountRole(userId);
  if (!role) throw new AppError(404, 'Registered user not found.');
  return role;
}

export const roleAssignmentsService = {
  list: async (userId: string, user?: PublicUser) => {
    requireAdmin(user);
    await requireAccount(userId);
    return roleAssignmentsRepository.list(userId);
  },

  grant: async (userId: string, body: unknown, user?: PublicUser) => {
    const admin = requireAdmin(user);
    requireUuid(userId);
    const input = requireObject(body);
    const role = requireEnum(input.role, ROLES, 'role');
    const scope = requireEnum(input.scope, SCOPES, 'scope');
    const scopeId = requireUuid(input.scopeId, 'scopeId');
    const startsAt = optionalTime(input.startsAt, 'startsAt');
    const endsAt = optionalTime(input.endsAt, 'endsAt');
    if (role === 'moderator' && scope !== 'course') throw new AppError(400, 'A moderator is for one course.', [], 'ROLE_SCOPE_INVALID');
    if (endsAt && endsAt.getTime() <= Math.max(Date.now(), startsAt?.getTime() ?? 0)) throw new AppError(400, 'endsAt must be in the future and after startsAt.');

    const accountRole = await requireAccount(userId);
    if (role === 'perfaqesues' && accountRole !== 'student') throw new AppError(400, 'Only a student can be a representative.', [], 'ROLE_ACCOUNT_INVALID');
    if (!(await roleAssignmentsRepository.scopeExists(scope, scopeId))) throw new AppError(404, `The ${scope} was not found.`, [], 'ROLE_SCOPE_NOT_FOUND');

    const id = await roleAssignmentsRepository.create({ userId, role, scope, scopeId, grantedBy: admin.id, startsAt, endsAt });
    if (!id) throw new AppError(409, 'This person already has this role there.', [], 'ROLE_ALREADY_GIVEN');
    await auditService.record({ actor: admin, action: 'role_granted', entityType: 'user', entityId: userId, metadata: { role, scope, scopeId } });
    return { id };
  },

  revoke: async (userId: string, assignmentId: string, user?: PublicUser) => {
    const admin = requireAdmin(user);
    requireUuid(userId);
    requireUuid(assignmentId, 'assignmentId');
    const role = await roleAssignmentsRepository.revoke(userId, assignmentId);
    if (!role) throw new AppError(404, 'This role was not found or has already ended.', [], 'ROLE_NOT_FOUND');
    await auditService.record({ actor: admin, action: 'role_revoked', entityType: 'user', entityId: userId, metadata: { role } });
    return { id: assignmentId };
  },

  /** The signed-in user's own active roles, so a page knows what to show. The server still checks every action. */
  mine: (user?: PublicUser) => roleAssignmentsRepository.active(requireCurrentUser(user).id),

  /**
   * For other modules: call this on the server before a staff member edits a schedule or a
   * moderator removes a message. It reads the database each time, so a role that was taken
   * back stops working at once. Admin accounts get no automatic yes: each module decides that.
   */
  hasRoleForOffering: async (userId: string, role: AssignedRole, offeringId: string) => {
    requireUuid(offeringId, 'offeringId');
    return roleAssignmentsRepository.hasForOffering(userId, role, offeringId);
  },

  hasRoleForFaculty: async (userId: string, role: AssignedRole, facultyId: string) => {
    requireUuid(facultyId, 'facultyId');
    return roleAssignmentsRepository.hasForFaculty(userId, role, facultyId);
  }
};
