// Fills in the Ukrainian texts and the separate backend repository of Slick store.
// Only touches empty fields, so it is safe to run again after editing them in the admin panel.
import { Pool } from 'pg';

const PROFILE = { fullNameUk: 'Макс Пошивак', bioUk: 'Full-Stack розробник | Next.js | PostgreSQL | Nest.js' };

const PROJECTS = {
    'MaxPoshyvak/ShoesStore': 'Повноцінний інтернет-магазин взуття з адмінпанеллю.',
    'MaxPoshyvak/Qore-B2B': 'Операційна система нового покоління для ресторанів і B2B SaaS-платформа.',
    'MaxPoshyvak/PizzaReact': 'Замовляйте піцу тут!',
    'MaxPoshyvak/Portfolio': 'Сайт про мене.',
    'MaxPoshyvak/FullNotes': 'Застосунок для розумних нотаток.',
    'MaxPoshyvak/food_and_lounge': 'Лендинг із плавними анімаціями.',
    'MaxPoshyvak/DeReel': 'Локальне покращення якості відео за допомогою ШІ.',
    'MaxPoshyvak/Passwords': 'Безпечний менеджер паролів зі входом через Magic Link.',
    'MiskaRamen/MiskaRamenSite': 'Комерційний сайт ресторану з великим динамічним меню.',
};

const BACKEND_REPOS = { 'MaxPoshyvak/ShoesStore': 'MaxPoshyvak/ShoesStore-server' };

async function main() {
    const connectionString = process.env.DATABASE_URL;
    if (!connectionString) throw new Error('DATABASE_URL is not set');

    const pool = new Pool({ connectionString });
    const url = (repo) => `https://github.com/${repo}`;
    try {
        const profile = await pool.query(
            'UPDATE profiles SET full_name_uk = COALESCE(full_name_uk, $1), bio_uk = COALESCE(bio_uk, $2)',
            [PROFILE.fullNameUk, PROFILE.bioUk],
        );
        let projects = 0;
        for (const [repo, text] of Object.entries(PROJECTS)) {
            const { rowCount } = await pool.query(
                'UPDATE projects SET desc_uk = $1 WHERE github_url = $2 AND desc_uk IS NULL',
                [text, url(repo)],
            );
            projects += rowCount;
        }
        for (const [repo, backend] of Object.entries(BACKEND_REPOS)) {
            await pool.query('UPDATE projects SET backend_repo = $1 WHERE github_url = $2 AND backend_repo IS NULL', [
                backend,
                url(repo),
            ]);
        }
        console.log(`Profiles: ${profile.rowCount}, project descriptions added: ${projects}`);
    } finally {
        await pool.end();
    }
}

main().catch((error) => {
    console.error(error);
    process.exit(1);
});
