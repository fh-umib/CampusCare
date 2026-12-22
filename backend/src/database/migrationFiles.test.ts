import assert from 'node:assert/strict';
import test from 'node:test';
import { listMigrationFiles, orderMigrationFiles } from './migrationFiles.js';

// The exact order production has already recorded. It must never change.
const RECORDED = [
  '001_init_users.sql',
  '002_init_modules.sql',
  '004_user_profiles_and_engagement.sql',
  '006_notifications.sql',
  '007_ai_study_assistant.sql',
  '008_realtime_support_chat.sql',
  '009_security_and_audit.sql',
  '010_hackathons_events.sql',
  '011_team_discord_invites.sql',
  '012_mentor_approval.sql',
  '013_announcements.sql',
  '014_announcements_demo.sql'
];

test('the files in the folder start with the recorded migrations, in the same order', async () => {
  const files = await listMigrationFiles(new URL('./', import.meta.url));
  assert.deepEqual(files.slice(0, RECORDED.length), RECORDED);
});

test('dated files run after the numbered ones, oldest first', () => {
  assert.deepEqual(
    orderMigrationFiles(['20270106_0900_chat.sql', '014_announcements_demo.sql', '20270105_1430_course_tables.sql', 'migrate.ts']),
    ['014_announcements_demo.sql', '20270105_1430_course_tables.sql', '20270106_0900_chat.sql']
  );
});

test('the old data setup files stay out', () => {
  assert.deepEqual(orderMigrationFiles(['003_seed_demo_data.sql', '005_configure_approved_admin.sql']), []);
});

test('a new numbered file or an unclear name is refused', () => {
  for (const name of ['015_courses.sql', 'courses.sql', '20271305_1430_courses.sql', '20270105_2560_courses.sql', '20270105_1430_Courses.sql']) {
    assert.throws(() => orderMigrationFiles([name]), /Invalid migration name/, name);
  }
});
