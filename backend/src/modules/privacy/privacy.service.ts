import { authRepository } from '../../repositories/auth.repository.js';
import { notificationService } from '../../services/notification.service.js';
import type { PublicUser } from '../../types/user.js';
import { AppError } from '../../utils/httpError.js';
import { logger } from '../../utils/logger.js';
import { requireCurrentUser } from '../../utils/moduleValidation.js';
import { passwordUtils } from '../../utils/password.js';
import { auditService } from '../security/audit.service.js';
import { privacyRepository } from './privacy.repository.js';

export const privacyService = {
  /** Only the signed-in person's own data. There is no way to ask for someone else's. */
  exportMine: async (user?: PublicUser) => {
    const current = requireCurrentUser(user);
    const data = await privacyRepository.exportData(current.id);
    await auditService.record({ actor: current, action: 'data_exported', entityType: 'user', entityId: current.id });
    return { shkarkuar: new Date().toISOString(), ...data };
  },

  /**
   * The password is asked again, so an open session on a shared computer is not enough.
   * Mentor and Admin accounts have events and conversations that others depend on, so for
   * now an Admin handles them.
   */
  deleteMine: async (body: unknown, user?: PublicUser) => {
    const current = requireCurrentUser(user);
    if (current.role !== 'student') throw new AppError(403, 'Only a student can delete the account here. Ask an Admin.', [], 'ACCOUNT_DELETE_STUDENT_ONLY');
    const password = body && typeof body === 'object' ? (body as Record<string, unknown>).password : undefined;
    if (typeof password !== 'string' || !password) throw new AppError(400, 'password is required');
    const account = await authRepository.findById(current.id);
    if (!account) throw new AppError(404, 'User not found');
    // 403 and not 401: the page signs a person out on 401.
    if (!(await passwordUtils.compare(password, account.passwordHash))) throw new AppError(403, 'Wrong password.', [], 'WRONG_PASSWORD');

    const leaders = await privacyRepository.deleteStudent(current.id);
    if (!leaders) throw new AppError(404, 'User not found');

    // Without an actor or an ID: Admin sees that an account was deleted, not whose.
    await auditService.record({ action: 'account_deleted', entityType: 'user' });
    for (const leader of leaders) {
      try {
        await notificationService.create({
          userId: leader.userId,
          type: 'system',
          title: 'Tash ti e udhëheq ekipin',
          message: `Udhëheqësi i ekipit “${leader.teamName}” nuk është më. Tash e udhëheq ti.`,
          link: `/opportunities/${leader.eventId}/teams/${leader.teamId}`
        });
      } catch {
        logger.warn('team_leader_notification_failed');
      }
    }
    return { deleted: true };
  }
};
