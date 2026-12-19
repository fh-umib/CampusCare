# CampusCare Database Setup

CampusCare uses PostgreSQL. These steps are intended for local development only.

## 1. Create the database

Create a PostgreSQL database named `campuscare`.

## 2. Configure the backend

Copy the example file and set your local PostgreSQL connection:

```bash
cp backend/.env.example backend/.env
```

On Windows PowerShell:

```powershell
Copy-Item backend/.env.example backend/.env
```

Set `DATABASE_URL` and a secure `JWT_SECRET` in `backend/.env`. Never commit this file.

## 3. Run schema migrations

From the backend folder, run:

```bash
npm run migrate
```

The migration command runs the required schema files in this order:

1. `001_init_users.sql`
2. `002_init_modules.sql`
3. `004_user_profiles_and_engagement.sql`
4. `006_notifications.sql`

The files `003_seed_demo_data.sql` and `005_configure_approved_admin.sql` are older data setup files, not schema migrations. The recommended local setup uses the TypeScript seed command below instead.

The same SQL files can also be executed manually with `psql` or the pgAdmin Query Tool if needed.

## 4. Seed local demo data

From the backend folder:

```bash
npm install
npm run seed
```

The seed is idempotent, hashes demo passwords with bcrypt, and creates Student, Mentor, and approved Admin accounts with a small set of module records and notifications.

Local demo accounts:

| Role | Email |
| --- | --- |
| Student | `student@campuscare.local` |
| Mentor | `mentor@campuscare.local` |
| Admin | `admin@campuscare.local` |

There is no demo password in the code. Choose one and pass it as `DEMO_SEED_PASSWORD` (at least 8 characters). It is hashed with bcrypt before it reaches the database. To log in as the demo admin locally, also set `ADMIN_EMAIL=admin@campuscare.local` in `backend/.env`.

```bash
DEMO_SEED_PASSWORD=your_local_demo_password npm run seed
```

On Windows PowerShell:

```powershell
$env:DEMO_SEED_PASSWORD="your_local_demo_password"
npm run seed
```

The current project does not require a password-reset table. Its forgot-password endpoint only returns a privacy-safe acknowledgement.

## Render + Neon setup

For the deployed Render backend, set the Neon connection string as `DATABASE_URL` in Render environment variables. Do not commit it.

After deployment, run these commands in the Render shell or as a one-time job from the backend service:

```bash
npm run migrate
```

The admin account, once:

```bash
ADMIN_EMAIL=... ADMIN_PASSWORD=... npm run seed:admin
```

Set the same `ADMIN_EMAIL` in Render's environment variables. **Without it nobody can open the admin workspace.** `ADMIN_PASSWORD` needs at least 12 characters and is never stored anywhere but as a bcrypt hash. Running `seed:admin` again sets a new password for the same account.

If the Render service is configured from the repository root instead of the `backend` folder, use:

```bash
npm run migrate --workspace backend
npm run seed:admin --workspace backend
```

Then verify:

```text
GET https://campus-care-backend-i27p.onrender.com/api/health
```

If health is connected but login returns `503`, the deployed database usually has not received the migrations yet or Render is pointing to a different `DATABASE_URL` than the one migrated locally.

## Production demo-user cleanup

To reset the deployed Neon database back to only the approved Admin, demo Student, and demo Mentor accounts, run this from the Render shell after the latest backend deployment:

```bash
ADMIN_EMAIL=... DEMO_SEED_PASSWORD=... npm run cleanup:demo-users
```

If Render is configured from the repository root instead of the `backend` folder, use:

```bash
npm run cleanup:demo-users --workspace backend
```

This command keeps only:

- the `ADMIN_EMAIL` account as `admin` (it must already exist as an admin, otherwise nothing is deleted)
- `student@campuscare.local` as `student`
- `mentor@campuscare.local` as `mentor`

It never changes the admin's password. It sets the two demo passwords from `DEMO_SEED_PASSWORD` and removes related rows for deleted temporary users. It does not drop tables or print database credentials.
