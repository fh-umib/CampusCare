-- T4: Njoftimet. One announcement is updated in place when the time, room or deadline
-- changes, and the values before the change are kept so students see what moved.
-- `posted_by` is stored for permissions only and is never returned by the API.
CREATE TABLE IF NOT EXISTS announcements (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  title VARCHAR(150) NOT NULL CHECK (char_length(trim(title)) BETWEEN 1 AND 150),
  body VARCHAR(2000) NOT NULL CHECK (char_length(trim(body)) BETWEEN 1 AND 2000),
  course VARCHAR(100),
  kind VARCHAR(20) NOT NULL DEFAULT 'tjeter' CHECK (kind IN ('ligjerate', 'provim', 'afat', 'salle', 'tjeter')),
  starts_at TIMESTAMPTZ,
  room VARCHAR(50),
  deadline_at TIMESTAMPTZ,
  source_url VARCHAR(500) CHECK (source_url IS NULL OR source_url LIKE 'https://%'),
  posted_by UUID REFERENCES users(id) ON DELETE SET NULL,
  posted_role VARCHAR(20) NOT NULL CHECK (posted_role IN ('mentor', 'admin')),
  previous JSONB,
  cancelled_at TIMESTAMPTZ,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE INDEX IF NOT EXISTS idx_announcements_created ON announcements(created_at DESC);

DROP TRIGGER IF EXISTS trg_announcements_updated_at ON announcements;
CREATE TRIGGER trg_announcements_updated_at
BEFORE UPDATE ON announcements
FOR EACH ROW EXECUTE FUNCTION set_updated_at();
