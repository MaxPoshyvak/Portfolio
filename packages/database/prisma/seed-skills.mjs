import { randomUUID } from 'node:crypto';
import { Pool } from 'pg';

const CV_SKILLS = [
    // Level 1 — Foundations & Basics
    { name: 'Git', level: 1, year: 2023, category: 'tools', icon: null, order: 1 },
    { name: 'Responsive Design', level: 1, year: 2024, category: 'frontend', icon: null, order: 2 },
    { name: 'Docker', level: 1, year: 2025, category: 'tools', icon: null, order: 3 },
    { name: 'Rust', level: 1, year: 2026, category: 'backend', icon: null, order: 4 },

    // Level 2 — Full-Stack & Desktop
    { name: 'REST APIs', level: 2, year: 2024, category: 'backend', icon: null, order: 1 },
    { name: 'Tailwind CSS', level: 2, year: 2025, category: 'frontend', icon: null, order: 2 },
    { name: 'Zustand', level: 2, year: 2025, category: 'frontend', icon: null, order: 3 },
    { name: 'MongoDB', level: 2, year: 2025, category: 'db', icon: null, order: 4 },
    { name: 'Tauri', level: 2, year: 2026, category: 'tools', icon: null, order: 5 },

    // Level 3 — Advanced Backend, Data & E2E
    { name: 'SQL', level: 3, year: 2025, category: 'db', icon: null, order: 1 },
    { name: 'Relational Data Modeling', level: 3, year: 2025, category: 'db', icon: null, order: 2 },
    { name: 'Zod', level: 3, year: 2026, category: 'backend', icon: null, order: 3 },
    { name: 'Stripe', level: 3, year: 2026, category: 'backend', icon: null, order: 4 },
    { name: 'Webhooks', level: 3, year: 2026, category: 'backend', icon: null, order: 5 },
    { name: 'Playwright', level: 3, year: 2026, category: 'tools', icon: null, order: 6 },

    // Level 4 — Production Infrastructure & CI/CD
    { name: 'Vercel', level: 4, year: 2025, category: 'tools', icon: null, order: 1 },
    { name: 'Transactions', level: 4, year: 2026, category: 'db', icon: null, order: 2 },
    { name: 'GitHub Actions', level: 4, year: 2026, category: 'tools', icon: null, order: 3 },
    { name: 'Turborepo', level: 4, year: 2026, category: 'tools', icon: null, order: 4 },
];

async function main() {
    const connectionString = process.env.DATABASE_URL;
    if (!connectionString) {
        throw new Error('DATABASE_URL is not set');
    }

    const pool = new Pool({ connectionString });
    try {
        const { rows: existing } = await pool.query('SELECT name FROM skills');
        const existingNormalized = new Set(existing.map((r) => r.name.trim().toLowerCase()));

        let inserted = 0;
        for (const skill of CV_SKILLS) {
            if (existingNormalized.has(skill.name.trim().toLowerCase())) {
                continue;
            }
            await pool.query(
                'INSERT INTO skills (id, name, level, year, category, icon, "order") VALUES ($1, $2, $3, $4, $5, $6, $7)',
                [randomUUID(), skill.name, skill.level, skill.year, skill.category, skill.icon, skill.order],
            );
            inserted++;
        }

        const { rows: all } = await pool.query(
            'SELECT name, level, category, year FROM skills ORDER BY level, "order", name',
        );
        console.log(`Inserted ${inserted} new skills. Total skills in DB: ${all.length}`);
    } finally {
        await pool.end();
    }
}

main().catch((err) => {
    console.error(err);
    process.exit(1);
});
