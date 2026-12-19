import type { UserRole } from './roles.js';

export type MentorStatus = 'approved' | 'pending' | 'rejected';

export type User = {
  id: string;
  fullName: string;
  email: string;
  passwordHash: string;
  role: UserRole;
  mentorStatus: MentorStatus;
  createdAt: Date;
  updatedAt: Date;
};

export type PublicUser = Omit<User, 'passwordHash' | 'mentorStatus'>;

export type UserRow = {
  id: string;
  full_name: string;
  email: string;
  password_hash: string;
  role: UserRole;
  mentor_status: MentorStatus;
  created_at: Date;
  updated_at: Date;
};
