import { z } from 'zod';

export const AppConfigSchema = z.object({
  NODE_ENV: z.enum(['development', 'test', 'production']).default('development'),
  PORT: z.coerce.number().default(4000),
  APP_NAME: z.string().default('sanya-outbound-service-platform'),
  APP_URL: z.string().url().default('http://localhost:3000'),
  ADMIN_URL: z.string().url().default('http://localhost:5173'),
  SESSION_TTL_HOURS: z.coerce.number().default(72),
  ADMIN_SEED_EMAIL: z.string().email().default('admin@sanya-platform.local'),
  ADMIN_SEED_PASSWORD: z.string().min(8).default('ChangeMe123!'),
  ADMIN_SEED_NAME: z.string().default('Platform Administrator'),
  ADMIN_SEED_ROLE: z
    .enum(['admin_super', 'admin_editor'])
    .default('admin_super'),
  POSTGRES_HOST: z.string().default('localhost'),
  POSTGRES_PORT: z.coerce.number().default(5432),
  POSTGRES_DB: z.string().default('sanya_platform'),
  POSTGRES_USER: z.string().default('postgres'),
  POSTGRES_PASSWORD: z.string().default('postgres'),
  REDIS_HOST: z.string().default('localhost'),
  REDIS_PORT: z.coerce.number().default(6379),
  S3_ENDPOINT: z.string().url().default('http://localhost:9000'),
  S3_REGION: z.string().default('us-east-1'),
  S3_ACCESS_KEY: z.string().default('minioadmin'),
  S3_SECRET_KEY: z.string().default('minioadmin'),
  S3_BUCKET: z.string().default('sanya-platform-assets'),
  S3_FORCE_PATH_STYLE: z
    .union([z.boolean(), z.string().transform((value) => value === 'true')])
    .default(true),
});

export type AppConfig = z.infer<typeof AppConfigSchema>;

export function validateEnv(config: Record<string, unknown>) {
  return AppConfigSchema.parse(config);
}
