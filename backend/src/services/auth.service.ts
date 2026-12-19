import { env } from '../config/env.js';
import { authRepository } from '../repositories/auth.repository.js';
import type { PublicUser, User } from '../types/user.js';
import { passwordUtils } from '../utils/password.js';
import { tokenUtils } from '../utils/token.js';
import {
  validateForgotPasswordPayload,
  validateLoginPayload,
  validateRegisterPayload
} from '../utils/validation.js';
import { AppError } from '../utils/httpError.js';
import { isApprovedAdminEmail } from '../utils/adminAccess.js';
import { twoFactorService } from '../modules/security/twoFactor.service.js';
import { auditService } from '../modules/security/audit.service.js';

// The approved admin address comes from ADMIN_EMAIL (FL2, #16). Without it, no admin gets in.
function assertAdminIsAuthorized(user: User) {
  if (user.role === 'admin' && !isApprovedAdminEmail(user.email, env.adminEmail)) {
    throw new AppError(403, 'This admin account is not authorized to access the admin workspace.');
  }
}

export const MENTOR_PENDING_MESSAGE =
  'Your mentor account is waiting for Admin approval. You can log in once it is approved.';

// A mentor sees sensitive wellbeing data, so a mentor account works only after Admin approval.
function assertMentorIsApproved(user: User) {
  if (user.role !== 'mentor' || user.mentorStatus === 'approved') return;
  if (user.mentorStatus === 'rejected') {
    throw new AppError(403, 'This mentor account was not approved. Contact the faculty administration.', [], 'MENTOR_REJECTED');
  }
  throw new AppError(403, MENTOR_PENDING_MESSAGE, [], 'MENTOR_PENDING_APPROVAL');
}

function toPublicUser(user: User): PublicUser {
  return {
    id: user.id,
    fullName: user.fullName,
    email: user.email,
    role: user.role,
    createdAt: user.createdAt,
    updatedAt: user.updatedAt
  };
}

function createAuthResponse(user: User) {
  const publicUser = toPublicUser(user);
  const token = tokenUtils.sign({ userId: user.id, role: user.role });

  return {
    token,
    user: publicUser
  };
}

export const authService = {
  register: async (payload: unknown) => {
    const input = validateRegisterPayload(payload);

    if (input.role === 'admin') {
      throw new AppError(403, 'Admin accounts are created manually.');
    }

    const existingUser = await authRepository.findByEmail(input.email);

    if (existingUser) {
      throw new AppError(409, 'An account with this email already exists.');
    }

    const passwordHash = await passwordUtils.hash(input.password);
    const role = input.role ?? 'student';
    const user = await authRepository.createUser({
      fullName: input.fullName,
      email: input.email,
      passwordHash,
      role,
      mentorStatus: role === 'mentor' ? 'pending' : 'approved'
    });

    if (role === 'mentor') {
      await auditService.record({ actor: toPublicUser(user), action: 'mentor_registration_pending', entityType: 'user', entityId: user.id });
      // The token is accepted only by the onboarding route until an Admin approves the account.
      return { ...createAuthResponse(user), pendingApproval: true };
    }

    return createAuthResponse(user);
  },

  login: async (payload: unknown) => {
    const input = validateLoginPayload(payload);
    const user = await authRepository.findByEmail(input.email);

    if (!user) {
      throw new AppError(401, 'Invalid email or password');
    }

    const passwordMatches = await passwordUtils.compare(input.password, user.passwordHash);

    if (!passwordMatches) {
      await auditService.record({ actor: toPublicUser(user), action: 'login_failed', entityType: 'session' });
      throw new AppError(401, 'Invalid email or password');
    }

    assertAdminIsAuthorized(user);
    assertMentorIsApproved(user);

    if(user.role==='admin'){
      const security=await authRepository.getAdminSecurity(user.id);
      if(security?.admin_2fa_enabled)return{requiresTwoFactor:true,challengeToken:tokenUtils.signTwoFactorChallenge({userId:user.id,role:user.role})};
    }

    await auditService.record({actor:toPublicUser(user),action:'login_success',entityType:'session'});

    return createAuthResponse(user);
  },

  verifyTwoFactor:async(payload:unknown)=>{if(!payload||typeof payload!=='object')throw new AppError(400,'Verification details are required.');const data=payload as Record<string,unknown>;if(typeof data.challengeToken!=='string'||typeof data.code!=='string')throw new AppError(400,'Challenge token and verification code are required.');const challenge=tokenUtils.verify(data.challengeToken);if(challenge.purpose!=='admin-2fa'||challenge.role!=='admin')throw new AppError(401,'Invalid or expired verification challenge.');const user=await authRepository.findById(challenge.userId);if(!user||user.role!=='admin'||!(await twoFactorService.verifyLogin(user.id,data.code)))throw new AppError(401,'The verification code is invalid or expired.',[],'TWO_FACTOR_CODE_INVALID');const publicUser=toPublicUser(user);await auditService.record({actor:publicUser,action:'admin_2fa_verified',entityType:'session'});await auditService.record({actor:publicUser,action:'login_success',entityType:'session'});return createAuthResponse(user)},

  forgotPassword: async (payload: unknown) => {
    validateForgotPasswordPayload(payload);

    return {
      prepared: true
    };
  },

  getCurrentUser: async (userId: string, options: { allowPendingMentor?: boolean } = {}) => {
    const user = await authRepository.findById(userId);

    if (!user) {
      throw new AppError(404, 'User not found');
    }

    assertAdminIsAuthorized(user);
    if (!(options.allowPendingMentor && user.mentorStatus === 'pending')) assertMentorIsApproved(user);

    return toPublicUser(user);
  }
};
