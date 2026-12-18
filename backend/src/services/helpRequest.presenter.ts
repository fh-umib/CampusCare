import type { PublicUser } from '../types/user.js';

/**
 * T1: the only place that decides what a help request looks like for the person who
 * asks for it. Every help-request response goes through presentHelpRequest.
 *
 * - The student who wrote it sees everything, including their own replies.
 * - A mentor sees the request so they can help, but never an ID, and never a name when
 *   the request is anonymous (in the request or in its replies).
 * - An admin sees only what the queue needs: category, status and dates. No title, no
 *   text, no name, no replies.
 */

export type HelpRequestRecord = {
  id: string;
  userId: string | null;
  title: string;
  category: string;
  description: string;
  isAnonymous: boolean;
  status: string;
  studentName: string;
  createdAt: Date;
  updatedAt: Date;
  replies?: Array<{ id: string; helpRequestId: string; userId: string | null; message: string; replierName: string; replierRole: string | null; createdAt: Date }>;
  showHelpCard?: true;
};

export const ANONYMOUS_STUDENT = 'Anonymous Student';
export const ADMIN_TITLE = 'Kërkesë për ndihmë';

export function presentHelpRequest(request: HelpRequestRecord, viewer: Pick<PublicUser, 'id' | 'role'>) {
  if (viewer.role === 'student' && request.userId === viewer.id) {
    return request;
  }

  if (viewer.role === 'mentor') {
    const hideStudent = request.isAnonymous;
    return {
      id: request.id,
      userId: null,
      title: request.title,
      category: request.category,
      description: request.description,
      isAnonymous: request.isAnonymous,
      status: request.status,
      studentName: hideStudent ? ANONYMOUS_STUDENT : request.studentName,
      createdAt: request.createdAt,
      updatedAt: request.updatedAt,
      replies: (request.replies ?? []).map((reply) => ({
        id: reply.id,
        helpRequestId: reply.helpRequestId,
        userId: null,
        message: reply.message,
        replierName: reply.replierRole === 'student' && hideStudent ? ANONYMOUS_STUDENT : reply.replierRole === 'mentor' ? 'CampusCare Mentor' : reply.replierName,
        replierRole: reply.replierRole,
        createdAt: reply.createdAt
      }))
    };
  }

  if (viewer.role === 'admin') {
    return {
      id: request.id,
      userId: null,
      title: ADMIN_TITLE,
      category: request.category,
      description: '',
      isAnonymous: request.isAnonymous,
      status: request.status,
      studentName: ANONYMOUS_STUDENT,
      createdAt: request.createdAt,
      updatedAt: request.updatedAt,
      replies: [],
      contentHidden: true as const
    };
  }

  // Any other student: nothing. Callers already return 404 before this point.
  return null;
}
