import type { PublicUser } from '../../types/user.js';
import { AppError } from '../../utils/httpError.js';
import { requireCurrentUser, requireUuid } from '../../utils/moduleValidation.js';
import { roleAssignmentsService } from '../adminUsers/roleAssignments.service.js';
import { auditService } from '../security/audit.service.js';
import { catalogRepository } from './catalog.repository.js';

/**
 * The shared course tables. The student's own choice of program and courses belongs to the
 * first login. Here a representative only confirms who is really in a course.
 */

function optionalUuid(value: unknown, field: string) {
  if (value === undefined || value === '') return null;
  if (typeof value !== 'string') throw new AppError(400, `${field} must be a single ID.`);
  requireUuid(value, field);
  return value;
}

/** The representatives of the course, and Admin, for a course that has none yet. */
async function requireConfirmer(offeringId: string, user?: PublicUser) {
  const current = requireCurrentUser(user);
  requireUuid(offeringId, 'offeringId');
  // The same answer for a course that does not exist, so nobody can test IDs.
  if (current.role !== 'admin' && !(await roleAssignmentsService.hasRoleForOffering(current.id, 'perfaqesues', offeringId))) {
    throw new AppError(403, 'Këtë mund ta bëjë vetëm përfaqësuesi i lëndës.', [], 'ENROLMENT_CONFIRM_FORBIDDEN');
  }
  return current;
}

async function setConfirmed(offeringId: string, studentId: string, confirmed: boolean, user?: PublicUser) {
  const current = await requireConfirmer(offeringId, user);
  requireUuid(studentId, 'studentId');
  const changed = await catalogRepository.setConfirmed(offeringId, studentId, confirmed ? current.id : null);
  if (changed) {
    await auditService.record({ actor: current, action: confirmed ? 'enrolment_confirmed' : 'enrolment_unconfirmed', entityType: 'user', entityId: studentId, metadata: { offeringId } });
  } else if (!(await catalogRepository.isEnrolled(studentId, offeringId))) {
    throw new AppError(404, 'Ky student nuk e ka zgjedhur këtë lëndë.', [], 'ENROLMENT_NOT_FOUND');
  }
  return { confirmed };
}

export const catalogService = {
  faculties: () => catalogRepository.faculties(),

  programs: (query: Record<string, unknown>) => catalogRepository.programs(optionalUuid(query.facultyId, 'facultyId')),

  programCourses: async (programId: string) => {
    requireUuid(programId, 'programId');
    const program = await catalogRepository.program(programId);
    if (!program) throw new AppError(404, 'Program not found.', [], 'PROGRAM_NOT_FOUND');
    return { program, courses: await catalogRepository.programCourses(programId) };
  },

  semesters: () => catalogRepository.semesters(),

  offerings: (query: Record<string, unknown>) => catalogRepository.offerings({
    semesterId: optionalUuid(query.semesterId, 'semesterId'),
    programId: optionalUuid(query.programId, 'programId')
  }),

  /** The signed-in user's own program and courses. There is no way to ask for someone else's. */
  mine: async (user?: PublicUser) => {
    const current = requireCurrentUser(user);
    const [studies, offerings] = await Promise.all([
      catalogRepository.studentProgram(current.id),
      catalogRepository.enrolledOfferings(current.id)
    ]);
    return { program: studies?.program ?? null, studyYear: studies?.studyYear ?? null, offerings };
  },

  /** The student chose this course alone. For a chat or a document use `isConfirmed`. */
  isEnrolled: (userId: string, offeringId: string) => {
    requireUuid(offeringId, 'offeringId');
    return catalogRepository.isEnrolled(userId, offeringId);
  },

  /** For other modules (documents, chats): call this on the server before showing anything that students of a course share. */
  isConfirmed: (userId: string, offeringId: string) => {
    requireUuid(offeringId, 'offeringId');
    return catalogRepository.isConfirmed(userId, offeringId);
  },

  /** Names only, never an e-mail. */
  enrolments: async (offeringId: string, user?: PublicUser) => {
    await requireConfirmer(offeringId, user);
    return catalogRepository.enrolments(offeringId);
  },

  confirm: (offeringId: string, studentId: string, user?: PublicUser) => setConfirmed(offeringId, studentId, true, user),
  unconfirm: (offeringId: string, studentId: string, user?: PublicUser) => setConfirmed(offeringId, studentId, false, user)
};
