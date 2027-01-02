-- A student chooses the courses alone, so a representative says who is really in the course.
-- Chats and documents open only after that. Empty means nobody has confirmed it yet.

ALTER TABLE enrolments ADD COLUMN IF NOT EXISTS confirmed_at TIMESTAMPTZ;
-- Becomes empty when the account of the person who confirmed is deleted. The confirmation stays.
ALTER TABLE enrolments ADD COLUMN IF NOT EXISTS confirmed_by UUID REFERENCES users(id) ON DELETE SET NULL;
