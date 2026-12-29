import type { PublicUser } from '../../types/user.js';
import { AppError } from '../../utils/httpError.js';
import { requireCurrentUser, requireUuid } from '../../utils/moduleValidation.js';
import { catalogRepository } from './catalog.repository.js';

/**
 * Reading of the shared course tables. Nothing is written here yet: the student's own
 * choice of program and courses belongs to the first login.
 */

function optionalUuid(value: unknown, field: string) {
  if (value === undefined || value === '') return null;
  if (typeof value !== 'string') throw new AppError(400, `${field} must be a single ID.`);
  requireUuid(value, field);
  return value;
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

  /** For other modules (documents, chats): call this on the server before showing anything of a course. */
  isEnrolled: (userId: string, offeringId: string) => {
    requireUuid(offeringId, 'offeringId');
    return catalogRepository.isEnrolled(userId, offeringId);
  }
};
