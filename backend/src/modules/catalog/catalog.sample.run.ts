import { pool } from '../../config/database.js';
import { addSampleCourses, assertLocalDatabase } from './catalog.sample.js';

try {
  assertLocalDatabase(process.env.DATABASE_URL);
  const client = await pool.connect();
  try {
    await client.query('BEGIN');
    await addSampleCourses(client);
    await client.query('COMMIT');
    console.log('Sample courses are ready.');
  } catch (error) {
    await client.query('ROLLBACK');
    throw error;
  } finally {
    client.release();
  }
} catch (error) {
  console.error(error instanceof Error ? error.message : 'Unknown error');
  process.exitCode = 1;
} finally {
  await pool.end();
}
