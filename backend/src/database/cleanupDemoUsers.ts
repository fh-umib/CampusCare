import type { PoolClient } from 'pg';
import { pool } from '../config/database.js';
import { passwordUtils } from '../utils/password.js';
import { requireEmail, requireSecret } from './seedAccounts.js';

// Deletes every account except the admin and the two demo accounts, with their rows.
// Usage: ADMIN_EMAIL=... DEMO_SEED_PASSWORD=... npm run cleanup:demo-users --workspace backend
//
// Safety (FL2, #16):
// - The admin comes from ADMIN_EMAIL and must already exist as an admin. Otherwise nothing is deleted.
// - The admin's password is never changed here. Use seed:admin for that.
// - The demo password comes from DEMO_SEED_PASSWORD; there is no default in the code.

const demoUsers = [
  {
    fullName: 'CampusCare Student',
    email: 'student@campuscare.local',
    role: 'student'
  },
  {
    fullName: 'CampusCare Mentor',
    email: 'mentor@campuscare.local',
    role: 'mentor'
  }
] as const;

type DemoUser = (typeof demoUsers)[number];

async function tableExists(client: PoolClient, tableName: string) {
  const result = await client.query<{ exists: boolean }>(
    `SELECT EXISTS (
       SELECT 1
       FROM information_schema.tables
       WHERE table_schema = 'public' AND table_name = $1
     )`,
    [tableName]
  );

  return result.rows[0]?.exists ?? false;
}

async function upsertDemoUser(client: PoolClient, user: DemoUser, passwordHash: string) {
  await client.query(
    `INSERT INTO users (full_name, email, password_hash, role)
     VALUES ($1, $2, $3, $4)
     ON CONFLICT (email) DO UPDATE
     SET full_name = EXCLUDED.full_name,
         password_hash = EXCLUDED.password_hash,
         role = EXCLUDED.role,
         updated_at = NOW()`,
    [user.fullName, user.email, passwordHash, user.role]
  );
}

async function deleteRowsForRemovedUsers(
  client: PoolClient,
  keptEmails: string[],
  tableName: string,
  columnName = 'user_id',
  includeNullUser = false
) {
  if (!(await tableExists(client, tableName))) return 0;

  const result = await client.query(
    `DELETE FROM ${tableName}
     WHERE ${includeNullUser ? `${columnName} IS NULL OR` : ''}
       ${columnName} IN (
         SELECT id
         FROM users
         WHERE LOWER(email) <> ALL($1::text[])
       )`,
    [keptEmails]
  );

  return result.rowCount ?? 0;
}

async function cleanupDemoUsers() {
  if (!process.env.DATABASE_URL) {
    throw new Error('DATABASE_URL is required to clean demo users.');
  }
  const adminEmail = requireEmail('ADMIN_EMAIL');
  const demoPassword = requireSecret('DEMO_SEED_PASSWORD', 8);
  const keptEmails = [adminEmail, ...demoUsers.map((user) => user.email)];

  const client = await pool.connect();

  try {
    await client.query('BEGIN');

    const admin = await client.query<{ role: string }>('SELECT role FROM users WHERE LOWER(email) = $1', [adminEmail]);
    if (admin.rows[0]?.role !== 'admin') {
      throw new Error('The ADMIN_EMAIL account does not exist or is not an admin. Nothing was deleted.');
    }

    const passwordHash = await passwordUtils.hash(demoPassword);
    for (const user of demoUsers) {
      await upsertDemoUser(client, user, passwordHash);
    }

    const deleted = {
      notificationReads: await deleteRowsForRemovedUsers(client, keptEmails, 'notification_reads'),
      notifications: await deleteRowsForRemovedUsers(client, keptEmails, 'notifications'),
      helpReplies: await deleteRowsForRemovedUsers(client, keptEmails, 'help_replies', 'user_id', true),
      helpRequests: await deleteRowsForRemovedUsers(client, keptEmails, 'help_requests', 'user_id', true),
      studentSkills: await deleteRowsForRemovedUsers(client, keptEmails, 'student_skills'),
      stressRecords: await deleteRowsForRemovedUsers(client, keptEmails, 'stress_records'),
      moodRecords: await deleteRowsForRemovedUsers(client, keptEmails, 'mood_records'),
      lostFoundItems: await deleteRowsForRemovedUsers(client, keptEmails, 'lost_found_items', 'user_id', true),
      userProfiles: await deleteRowsForRemovedUsers(client, keptEmails, 'user_profiles')
    };

    const usersResult = await client.query<{ row_count: number }>(
      `WITH deleted_users AS (
         DELETE FROM users
         WHERE LOWER(email) <> ALL($1::text[])
         RETURNING id
       )
       SELECT COUNT(*)::int AS row_count FROM deleted_users`,
      [keptEmails]
    );

    const remainingResult = await client.query<{
      full_name: string;
      email: string;
      role: string;
    }>(
      `SELECT full_name, email, role
       FROM users
       ORDER BY
         CASE role WHEN 'admin' THEN 1 WHEN 'student' THEN 2 WHEN 'mentor' THEN 3 ELSE 4 END,
         email`
    );

    await client.query('COMMIT');

    console.log('CampusCare production demo user cleanup completed.');
    console.log(`Removed users: ${usersResult.rows[0]?.row_count ?? 0}`);
    console.log(`Removed related rows: ${JSON.stringify(deleted)}`);
    console.log('Remaining users:');
    for (const user of remainingResult.rows) {
      console.log(`- ${user.role}`);
    }
  } catch (error) {
    await client.query('ROLLBACK');
    throw error;
  } finally {
    client.release();
  }
}

try {
  await cleanupDemoUsers();
} catch (error) {
  const message = error instanceof Error ? error.message : 'Unknown error';
  console.error(`Unable to clean CampusCare demo users: ${message}`);
  process.exitCode = 1;
} finally {
  await pool.end();
}
