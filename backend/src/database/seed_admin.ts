import { pool } from '../config/database.js';
import { passwordUtils } from '../utils/password.js';
import { requireEmail, requireSecret } from './seedAccounts.js';

// Creates the admin account, or sets a new password for it.
// Usage: ADMIN_EMAIL=... ADMIN_PASSWORD=... npm run seed:admin --workspace backend
// The same ADMIN_EMAIL must be set on the server, or the admin workspace stays closed.

async function seedAdmin() {
  if (!process.env.DATABASE_URL) {
    throw new Error('DATABASE_URL is required to seed the admin account.');
  }

  const email = requireEmail('ADMIN_EMAIL');
  const password = requireSecret('ADMIN_PASSWORD', 12);
  const fullName = process.env.ADMIN_NAME?.trim() || 'CampusCare Admin';
  const passwordHash = await passwordUtils.hash(password);

  // An existing account keeps its name. Only the password and the role change.
  const result = await pool.query<{ id: string; role: string }>(
    `INSERT INTO users (full_name, email, password_hash, role)
     VALUES ($1, $2, $3, 'admin')
     ON CONFLICT (email) DO UPDATE
     SET password_hash = EXCLUDED.password_hash,
         role = 'admin',
         updated_at = NOW()
     RETURNING id, role`,
    [fullName, email, passwordHash]
  );

  console.log(`Admin account is ready (${result.rows[0].role}).`);
}

try {
  await seedAdmin();
} catch (error) {
  const message = error instanceof Error ? error.message : 'Unknown error';
  console.error(`Unable to seed the admin account: ${message}`);
  process.exitCode = 1;
} finally {
  await pool.end();
}
