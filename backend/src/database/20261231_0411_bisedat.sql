-- Course chat: one conversation for one course in one semester (`course_offerings`).
-- The conversation needs no row of its own. Reports, removals and blocks come in a later file.

CREATE TABLE IF NOT EXISTS course_messages (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  -- Order of writing. Used for pages and for counting unread messages.
  seq BIGINT GENERATED ALWAYS AS IDENTITY UNIQUE,
  offering_id UUID NOT NULL REFERENCES course_offerings(id),
  -- What a student wrote disappears with the account.
  author_user_id UUID NOT NULL REFERENCES users(id) ON DELETE CASCADE,
  body VARCHAR(2000) NOT NULL CHECK (char_length(trim(body)) > 0),
  reply_to_id UUID REFERENCES course_messages(id) ON DELETE SET NULL,
  -- Chosen by the app, so a message that is sent again after a lost connection is saved once.
  client_message_id UUID,
  pinned_at TIMESTAMPTZ,
  pinned_by UUID REFERENCES users(id) ON DELETE SET NULL,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  UNIQUE (author_user_id, offering_id, client_message_id)
);
CREATE INDEX IF NOT EXISTS idx_course_messages_offering ON course_messages(offering_id, seq DESC);
CREATE INDEX IF NOT EXISTS idx_course_messages_reply ON course_messages(reply_to_id) WHERE reply_to_id IS NOT NULL;
CREATE INDEX IF NOT EXISTS idx_course_messages_pinned ON course_messages(offering_id, pinned_at DESC) WHERE pinned_at IS NOT NULL;

-- How far each person has read. No row means nothing was read yet.
CREATE TABLE IF NOT EXISTS course_chat_reads (
  user_id UUID NOT NULL REFERENCES users(id) ON DELETE CASCADE,
  offering_id UUID NOT NULL REFERENCES course_offerings(id),
  last_read_seq BIGINT NOT NULL,
  updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  PRIMARY KEY (user_id, offering_id)
);
