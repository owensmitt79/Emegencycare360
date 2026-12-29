// Creates or updates an admin user in the PostgreSQL database.
// Usage: set ADMIN_EMAIL / ADMIN_PASSWORD (in .env or the environment) then: node scripts/setup-admin.mjs
import 'dotenv/config';
import { Client } from 'pg';
import bcrypt from 'bcryptjs';

const email = (process.env.ADMIN_EMAIL || '').toLowerCase().trim();
const password = process.env.ADMIN_PASSWORD || '';
if (!email || !password) {
  console.error('ADMIN_EMAIL and ADMIN_PASSWORD must be set');
  process.exit(1);
}

const client = new Client({
  host: process.env.DB_HOST || 'localhost',
  port: parseInt(process.env.DB_PORT || '5432', 10),
  user: process.env.DB_USER || 'postgres',
  password: process.env.DB_PASS || '',
  database: process.env.DB_NAME || 'emergencycare360',
});

try {
  await client.connect();
  const hash = await bcrypt.hash(password, 10);
  const existing = await client.query('SELECT id FROM "Users" WHERE email = $1', [email]);
  if (existing.rowCount > 0) {
    await client.query('UPDATE "Users" SET password = $1, role = \'admin\', is_verified = true, "updatedAt" = now() WHERE email = $2', [hash, email]);
    console.log(`Admin ${email} updated`);
  } else {
    await client.query(
      'INSERT INTO "Users" (id, email, password, full_name, role, is_verified, "createdAt", "updatedAt") VALUES (gen_random_uuid(), $1, $2, $3, \'admin\', true, now(), now())',
      [email, hash, 'System Administrator']
    );
    console.log(`Admin ${email} created`);
  }
  await client.end();
} catch (err) {
  console.error(err.message);
  process.exit(1);
}
