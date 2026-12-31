-- Moderation of the course chat: removed messages, reports and blocks.
-- Every action of a moderator is also written to `audit_logs`.

-- A removed message keeps its row, so replies and pages stay in order. The server never sends its text again.
ALTER TABLE course_messages ADD COLUMN IF NOT EXISTS removed_at TIMESTAMPTZ;
ALTER TABLE course_messages ADD COLUMN IF NOT EXISTS removed_by UUID REFERENCES users(id) ON DELETE SET NULL;

CREATE TABLE IF NOT EXISTS course_message_reports (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  message_id UUID NOT NULL REFERENCES course_messages(id) ON DELETE CASCADE,
  reporter_user_id UUID NOT NULL REFERENCES users(id) ON DELETE CASCADE,
  reason VARCHAR(20) NOT NULL CHECK (reason IN ('ofendim', 'urrejtje', 'seksuale', 'te_dhena', 'spam', 'tjeter')),
  note VARCHAR(500),
  -- Empty while a moderator still has to look at it.
  outcome VARCHAR(20) CHECK (outcome IN ('removed', 'dismissed')),
  resolved_at TIMESTAMPTZ,
  resolved_by UUID REFERENCES users(id) ON DELETE SET NULL,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  UNIQUE (message_id, reporter_user_id),
  CHECK ((outcome IS NULL) = (resolved_at IS NULL))
);
CREATE INDEX IF NOT EXISTS idx_course_message_reports_open ON course_message_reports(message_id) WHERE resolved_at IS NULL;

-- A blocked student can still read, but cannot write in that course. Lifting a block deletes the row.
CREATE TABLE IF NOT EXISTS course_chat_blocks (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  offering_id UUID NOT NULL REFERENCES course_offerings(id),
  user_id UUID NOT NULL REFERENCES users(id) ON DELETE CASCADE,
  reason VARCHAR(20) NOT NULL CHECK (reason IN ('ofendim', 'urrejtje', 'seksuale', 'te_dhena', 'spam', 'tjeter')),
  blocked_by UUID REFERENCES users(id) ON DELETE SET NULL,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  UNIQUE (offering_id, user_id)
);
