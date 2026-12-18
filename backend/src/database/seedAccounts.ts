// Shared rules for the seed scripts. No real email address and no password lives in the code:
// the repository is public (FL2, #16). Values come from the environment, see backend/.env.example.

/** The demo admin that seed.ts creates. A made-up address, for local work only. */
export const DEMO_ADMIN_EMAIL = 'admin@campuscare.local';

export function requireSecret(name: string, minLength: number) {
  const value = process.env[name] ?? '';
  if (value.trim().length < minLength) {
    throw new Error(`${name} is required and must have at least ${minLength} characters. Set it in your shell or in backend/.env, never in the code.`);
  }
  return value;
}

export function requireEmail(name: string) {
  const value = (process.env[name] ?? '').trim().toLowerCase();
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value)) {
    throw new Error(`${name} is required and must be an email address.`);
  }
  return value;
}
