-- Mentor accounts created through public registration wait for Admin approval.
-- Existing accounts keep access ('approved'); Admin should review existing mentors
-- in the Registered Users view after this migration.
ALTER TABLE users ADD COLUMN IF NOT EXISTS mentor_status VARCHAR(20) NOT NULL DEFAULT 'approved';

DO $$
BEGIN
  IF NOT EXISTS (SELECT 1 FROM pg_constraint WHERE conname = 'users_mentor_status_check') THEN
    ALTER TABLE users ADD CONSTRAINT users_mentor_status_check
      CHECK (mentor_status IN ('approved', 'pending', 'rejected'));
  END IF;
END $$;

CREATE INDEX IF NOT EXISTS idx_users_pending_mentors ON users(created_at DESC)
  WHERE role = 'mentor' AND mentor_status = 'pending';
