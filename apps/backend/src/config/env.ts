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
    // Extra sites allowed to call the API, comma separated, e.g. the Vercel preview address of a branch.
    // Exact addresses only: anyone can register a similar *.vercel.app name.
    PREVIEW_ORIGINS: z
        .string()
        .default('')
        .transform((value) => value.split(',').map((origin) => origin.trim()).filter(Boolean))
        .pipe(z.array(z.string().url())),
    // Error tracking (Project Hub). Optional: without a key the SDK stays off.
    PROJECT_HUB_KEY: z.string().min(10).optional(),
    PROJECT_HUB_ENDPOINT: z.string().url().default('https://project-hub.88-96-34-23.sslip.io/api'),
    GIT_SHA: z.string().optional(),
    // Contact form emails. Optional: without a user and password messages are only saved to the database.
    SMTP_HOST: z.string().min(1).default('smtp.gmail.com'),
    SMTP_PORT: z.coerce.number().int().default(465),
    SMTP_USER: z.string().min(1).optional(),
    SMTP_PASS: z.string().min(1).optional(),
    // Where to send them. Defaults to SMTP_USER.
    CONTACT_EMAIL_TO: z.string().email().optional(),
});

const _env = envSchema.safeParse(process.env);

if (!_env.success) {
    console.error('❌ Помилка в змінних оточення (.env):');
    console.error(_env.error.format());
    process.exit(1);
}

export const env = _env.data;
