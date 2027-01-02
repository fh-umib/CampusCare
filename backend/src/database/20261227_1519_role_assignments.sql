-- Extra roles: class representative, moderator and staff, each for one faculty, program or course.
--
-- `users.role` (student, mentor, admin) stays as it is. A representative is still a student,
-- and a role can be taken back without touching the account.

CREATE TABLE IF NOT EXISTS role_assignments (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  -- About one person, so it disappears with the account.
  user_id UUID NOT NULL REFERENCES users(id) ON DELETE CASCADE,
  role VARCHAR(20) NOT NULL CHECK (role IN ('perfaqesues', 'moderator', 'staf')),
  faculty_id UUID REFERENCES faculties(id) ON DELETE CASCADE,
  program_id UUID REFERENCES programs(id) ON DELETE CASCADE,
  course_id UUID REFERENCES courses(id) ON DELETE CASCADE,
  -- Becomes empty when the account of the person who gave the role is deleted. The role stays.
  granted_by UUID REFERENCES users(id) ON DELETE SET NULL,
  starts_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  -- Empty means no end yet. Taking a role back sets it, so the history stays.
  ends_at TIMESTAMPTZ,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  CHECK (num_nonnulls(faculty_id, program_id, course_id) = 1),
  -- A moderator is for one course, never for a whole program or faculty.
  CHECK (role <> 'moderator' OR course_id IS NOT NULL),
  CHECK (ends_at >= starts_at)
);
CREATE INDEX IF NOT EXISTS idx_role_assignments_user ON role_assignments(user_id, role);
