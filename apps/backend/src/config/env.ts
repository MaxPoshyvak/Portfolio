import { z } from 'zod';
import dotenv from 'dotenv';

dotenv.config();

const envSchema = z.object({
    PORT: z.string().default('4000'),
    NODE_ENV: z.enum(['development', 'production', 'test']).default('development'),
    DATABASE_URL: z.string().url(),
    JWT_SECRET: z.string().min(10),
    GITHUB_TOKEN: z.string().min(10),
    OPENROUTER_API_KEY: z.string().min(10),
    CLIENT_URL: z.string().url(),
    // Error tracking (Project Hub). Optional: without a key the SDK stays off.
    PROJECT_HUB_KEY: z.string().min(10).optional(),
    PROJECT_HUB_ENDPOINT: z.string().url().default('https://project-hub.88-96-34-23.sslip.io/api'),
    GIT_SHA: z.string().optional(),
});

const _env = envSchema.safeParse(process.env);

if (!_env.success) {
    console.error('❌ Помилка в змінних оточення (.env):');
    console.error(_env.error.format());
    process.exit(1);
}

export const env = _env.data;
