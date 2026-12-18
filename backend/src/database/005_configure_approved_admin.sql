-- Retired (FL2, #16). This file used to write a real admin address and a known password into the database.
-- It is not in migrate.ts and must not be run. The admin is now created with:
--   ADMIN_EMAIL=... ADMIN_PASSWORD=... npm run seed:admin --workspace backend
-- and the server reads the same ADMIN_EMAIL. The file stays only so the numbering does not move.
SELECT 1;
