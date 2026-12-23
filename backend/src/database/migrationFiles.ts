import { readdir } from 'node:fs/promises';

/**
 * Migration files are found by name, so nobody edits a shared list and two people
 * never fight over the next number.
 *
 * New files are named by date and time: 20270105_1430_course_tables.sql
 * The old numbered files stay as they are and always run first.
 */

// Old data setup files. They were never part of the ordered runner.
const EXCLUDED = new Set(['003_seed_demo_data.sql', '005_configure_approved_admin.sql']);

const LEGACY_NAME = /^0\d{2}_[a-z0-9_]+\.sql$/;
const LAST_LEGACY = 14;
const DATED_NAME = /^20\d{2}(0[1-9]|1[0-2])(0[1-9]|[12]\d|3[01])_([01]\d|2[0-3])[0-5]\d_[a-z0-9_]+\.sql$/;

export function orderMigrationFiles(names: string[]): string[] {
  const files = names.filter((name) => name.endsWith('.sql') && !EXCLUDED.has(name));

  for (const name of files) {
    const isLegacy = LEGACY_NAME.test(name) && Number(name.slice(0, 3)) <= LAST_LEGACY;
    if (!isLegacy && !DATED_NAME.test(name)) {
      throw new Error(
        `Invalid migration name: ${name}. Use the date and time, for example 20270105_1430_course_tables.sql`
      );
    }
  }

  // Plain character order: "014_..." sorts before "2027...".
  return files.sort((a, b) => (a < b ? -1 : a > b ? 1 : 0));
}

export async function listMigrationFiles(directory: URL): Promise<string[]> {
  return orderMigrationFiles(await readdir(directory));
}
