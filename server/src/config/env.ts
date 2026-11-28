import dotenv from 'dotenv';
import path from 'path';
import { z } from 'zod';

// Load root and server .env files
dotenv.config({ path: path.resolve(process.cwd(), '../.env') });
dotenv.config();

const envSchema = z.object({
  PORT: z.string().default('5000').transform((val) => parseInt(val, 10)),
  NODE_ENV: z.enum(['development', 'production', 'test']).default('development'),
  API_PREFIX: z.string().default('/api/v1'),
  CORS_ORIGIN: z.string().default('http://localhost:3000'),
  DATABASE_URL: z.string().min(1, 'DATABASE_URL is required'),
  UPLOAD_DIR: z.string().default('./uploads'),
  MAX_FILE_SIZE_MB: z.string().default('15').transform((val) => parseInt(val, 10)),
  JWT_SECRET: z.string().default('aarv_default_secret_key_change_in_production'),
  JWT_EXPIRES_IN: z.string().default('7d'),
  COOKIE_SECRET: z.string().default('aarv_cookie_secret_signature'),
  COMPANY_EMAIL: z.string().default('care@aarvpharmaceutical.com'),
  SUPPORT_PHONE: z.string().default('+91 98765 43210'),
});

const parsed = envSchema.safeParse(process.env);

if (!parsed.success) {
  console.error('❌ Invalid environment variables:', parsed.error.format());
  throw new Error('Invalid environment configuration');
}

export const env = parsed.data;
