import dotenv from 'dotenv';

dotenv.config();

type NodeEnvironment = 'development' | 'test' | 'production';

function readNodeEnvironment(): NodeEnvironment {
  const value = process.env.NODE_ENV ?? 'development';
  if (!['development', 'test', 'production'].includes(value)) {
    throw new Error('Invalid NODE_ENV. Expected development, test, or production.');
  }
  return value as NodeEnvironment;
}

function readPort() {
  const value = Number(process.env.PORT ?? 5000);
  if (!Number.isInteger(value) || value < 1 || value > 65535) {
    throw new Error('Invalid PORT. Expected an integer between 1 and 65535.');
  }
  return value;
}

function readPositiveInteger(name: string, fallback: number) {
  const value = Number(process.env[name] ?? fallback);
  if (!Number.isInteger(value) || value < 1) throw new Error(`${name} must be a positive integer.`);
  return value;
}

const nodeEnv = readNodeEnvironment();

function requiredInProduction(name: 'DATABASE_URL' | 'JWT_SECRET' | 'FRONTEND_URL', fallback = '') {
  const value = process.env[name]?.trim() || fallback;
  if (nodeEnv === 'production' && !value) {
    throw new Error(`Missing required production environment variable: ${name}`);
  }
  return value;
}

// The only address that may open the admin workspace. Never in the code: the repository is public.
function readAdminEmail() {
  const value = process.env.ADMIN_EMAIL?.trim().toLowerCase() ?? '';
  if (nodeEnv === 'production' && !value) {
    console.warn('ADMIN_EMAIL is not set: nobody can open the admin workspace.');
  }
  return value;
}

const jwtSecret = requiredInProduction('JWT_SECRET');
if (nodeEnv === 'production' && jwtSecret.length < 32) {
  throw new Error('JWT_SECRET must contain at least 32 characters in production.');
}

export const env = Object.freeze({
  port: readPort(),
  nodeEnv,
  databaseUrl: requiredInProduction('DATABASE_URL'),
  jwtSecret,
  jwtExpiresIn: process.env.JWT_EXPIRES_IN?.trim() || '7d',
  adminEmail: readAdminEmail(),
  frontendUrl: requiredInProduction(
    'FRONTEND_URL',
    process.env.CLIENT_URL?.trim() || (nodeEnv === 'production' ? '' : 'http://localhost:5173')
  ),
  openAiApiKey: process.env.OPENAI_API_KEY?.trim(),
  openAiModel: process.env.OPENAI_MODEL?.trim() || 'gpt-5.4-mini',
  aiDailyMessageLimit: readPositiveInteger('AI_DAILY_MESSAGE_LIMIT', 20),
  aiMaxInputLength: readPositiveInteger('AI_MAX_INPUT_LENGTH', 6000),
  aiMaxOutputTokens: readPositiveInteger('AI_MAX_OUTPUT_TOKENS', 1200),
  redisUrl: process.env.REDIS_URL?.trim(),
  sentryDsn: process.env.SENTRY_DSN?.trim()
});
