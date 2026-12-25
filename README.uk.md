# 🚀 Full-Stack Developer Portfolio

[![Live Demo](https://img.shields.io/badge/Live_Demo-Vercel-000000?logo=vercel&logoColor=white)](https://portfolio-frontend-olive-alpha.vercel.app/)
[![TypeScript](https://img.shields.io/badge/TypeScript-6.0-3178C6?logo=typescript&logoColor=white)](https://www.typescriptlang.org/)
[![Next.js](https://img.shields.io/badge/Next.js-App_Router-000000?logo=nextdotjs&logoColor=white)](https://nextjs.org/)
[![NestJS](https://img.shields.io/badge/NestJS-11-E0234E?logo=nestjs&logoColor=white)](https://nestjs.com/)
[![PostgreSQL](https://img.shields.io/badge/PostgreSQL-Prisma_7-4169E1?logo=postgresql&logoColor=white)](https://www.prisma.io/)
[![Bun](https://img.shields.io/badge/Bun-1.3.14-FBF0DF?logo=bun&logoColor=black)](https://bun.sh/)

🌐 **Мова:** [English](README.md) · **Українська**

Інтерактивне full-stack портфоліо розробника у вигляді монорепозиторію на **Turborepo + Bun**. Проєкт виходить за межі звичайної візитівки: тут є bash-термінал **Dev Mode з інтегрованим AI-асистентом**, **scrollytelling-секція навичок у стилі Apple**, автоматична **синхронізація проєктів з GitHub** та прихований **Matrix/CRT вхід в адмін-панель**.

---

## 📸 Демо

[![Portfolio Preview](cover-img.png)](https://portfolio-frontend-olive-alpha.vercel.app/)

🔗 **[Live Demo](https://portfolio-frontend-olive-alpha.vercel.app/)** · 📚 **Локальний Swagger UI:** `http://localhost:4000/api-docs`

- 💡 **Інтерактивні фічі:**
  - Натисніть `` ` `` у будь-якому місці, щоб відкрити **Dev Mode Terminal**, і спробуйте `help`, `whoami`, `ls projects` або `ask <питання>`.
  - Введіть `admin` з клавіатури (або в терміналі), щоб активувати **CRT Matrix вхід в адмінку**.

---

## ✨ Ключові можливості

- **Інтерактивний термінал Dev Mode (`` ` ``):** Плаваючий bash-оверлей з командами `whoami`, `skills`, `ls projects`, `clear`, `sudo`, `admin`, а також `ask <питання>` на базі OpenRouter AI (`deepseek/deepseek-v4.1-flash-1214`) із захистом від спаму (`5 запитів/хв`).
- **Scrollytelling-секція навичок у стилі Apple:** 4-рівнева зафіксована scroll-анімація на Framer Motion (`useScroll` / `useTransform`) із підтримкою `prefers-reduced-motion`, адаптивним мобільним режимом і фільтрацією за категоріями (`frontend`, `backend`, `db`, `tools`).
- **Синхронізація з GitHub + кастомне редагування:** NestJS-сервіс підтягує публічні репозиторії через Octokit (`@octokit/rest`), зберігаючи при цьому власні описи, обкладинки, теги, перемикачі видимості та метрики Frontend/Backend у PostgreSQL.
- **Прихований Matrix Easter Egg та адмін-панель (`/admin`):** Введення слова `admin` запускає HTML5 Canvas ефект «Матриці» з CRT-анімацією ввімкнення та авторизацією через JWT у HTTP-only cookies для керування профілем, проєктами, навичками й повідомленнями.
- **Дві мови, одна адреса:** українська чи англійська обирається за мовами браузера та країною, кнопка в шапці змінює вибір. Тексти лежать у `apps/frontend/messages`.
- **Тактильний UI та мікроанімації:** Інерційний магнітний курсор (`[data-magnetic="true"]`), картки проєктів з 3D-нахилом (`react-parallax-tilt`), перемикання світлої/темної теми без мерехтіння та glassmorphism-стилізація.

---

## 🛠 Технології

- **Frontend:** `Next.js (App Router)` · `React` · `TypeScript` · `Tailwind CSS v4` · `Framer Motion` · `TanStack Query` · `react-parallax-tilt` · `Lucide Icons`
- **Backend:** `NestJS` · `PostgreSQL` · `Prisma 7 (@prisma/adapter-pg)` · `Octokit` · `JWT + Cookie Parser` · `Swagger` · `Throttler` · `OpenRouter AI`
- **Монорепо та інструменти:** `Bun` · `Turborepo` · `Zod` · `@t3-oss/env-nextjs` · `ESLint`

---

## 🧠 Архітектура та технічні рішення

- **Монорепозиторій зі спільними контрактами (`apps/*` + `packages/*`):** Винесення `@my-app/types` (DTO, enum `Role`, типи відповідей `SuccessResponse`/`ErrorResponse`) та `@my-app/database` (схема й клієнт Prisma) в окремі пакети усуває розсинхронізацію типів між Next.js та NestJS.
- **Scrollytelling на Framer Motion замість важкого 3D:** Для розділу навичок обрано 4-етапну GPU-оптимізовану scroll-хореографію (`useScroll` + `useTransform`) з окремою мобільною версією (`ShowcaseMobile`) та повагою до `useReducedMotion` замість важкого WebGL-рушія — стабільні 60fps без перевантаження бандлу.
- **Недеструктивна синхронізація GitHub:** `ProjectsService` розділяє автоматичні поля з GitHub (`name`, `stars`, `language`, `githubUrl`, `projectUrl`) та авторські поля з адмінки (`customDesc`, `frontendPct`, `backendPct`, `featured`, `turnOn`), тому повторний синк не затирає ручні правки.
- **Валідація оточення при старті (Fail-Fast):** І `apps/backend` (`zod`), і `apps/frontend` (`@t3-oss/env-nextjs` + `zod`) перевіряють змінні `.env` на старті/збірці, що виключає приховані помилки конфігурації у рантаймі.
- **Захищений AI-ендпоінт:** `POST /api/profile/ai` обмежений `ThrottlerGuard` (`5 запитів / 60с`), лімітом у 1000 символів на запит і суворим системним промптом, що відповідає лише на запитання про портфоліо.

---

## ⚙️ Запуск локально

### Вимоги
- [Bun](https://bun.sh/) `1.3+`
- Локальний або Docker-інстанс [PostgreSQL](https://www.postgresql.org/)
- GitHub Personal Access Token (для синхронізації репозиторіїв)
- API-ключ [OpenRouter](https://openrouter.ai/) (для команди `ask` у терміналі)

### 1. Клонування та встановлення залежностей

```bash
git clone https://github.com/MaxPoshyvak/Portfolio.git
cd Portfolio
bun install
```

### 2. Налаштування змінних оточення

Створіть файли `.env` у відповідних робочих просторах:

**`packages/database/.env`**
```env
DATABASE_URL="postgresql://postgres:postgres@localhost:5432/portfolio"
```

**`apps/backend/.env`**
```env
PORT=4000
NODE_ENV=development
DATABASE_URL="postgresql://postgres:postgres@localhost:5432/portfolio"
JWT_SECRET="replace-with-a-strong-secret-min-10-chars"
GITHUB_TOKEN="ghp_your_github_personal_access_token"
OPENROUTER_API_KEY="sk-or-v1-your_openrouter_api_key"
CLIENT_URL="http://localhost:3000"
```

**`apps/frontend/.env`**
```env
DATABASE_URL="postgresql://postgres:postgres@localhost:5432/portfolio"
STRIPE_SECRET_KEY="placeholder-or-stripe-key"
NEXT_PUBLIC_API_URL="http://localhost:4000/api"
```

### 3. Збірка спільних пакетів і міграції БД

```bash
# Генерація Prisma-клієнта та збірка внутрішніх пакетів
bun --filter @my-app/database build
bun --filter @my-app/types build

# Застосування міграцій PostgreSQL
cd packages/database && bunx prisma migrate deploy && cd ../..
```

### 4. Запуск у режимі розробки

```bash
bun run dev
```

- **Frontend:** `http://localhost:3000`
- **Backend API:** `http://localhost:4000/api`
- **Swagger UI:** `http://localhost:4000/api-docs`

---

## 📁 Структура проєкту

```text
Portfolio/
├── apps/
│   ├── frontend/                # Next.js App Router застосунок
│   │   └── src/
│   │       ├── app/             # Сторінки: /, /projects, /skills, /contact, /admin
│   │       ├── components/      # Terminal, AdminEasterEgg, StickyCursor, Header, UI
│   │       ├── features/        # Модулі (hero, projects, skills, contact, admin)
│   │       └── lib/             # API-клієнт, React Query провайдер, статичні дані
│   └── backend/                 # NestJS REST API
│       └── src/
│           ├── common/          # JWT/Roles гарди, декоратори, логіка AI-промптів
│           ├── config/          # Zod-валідація .env та OpenRouter-клієнт
│           └── modules/         # auth, profile, projects, skills, contact, prisma
├── packages/
│   ├── database/                # Prisma 7 схема, міграції та згенерований клієнт
│   └── types/                   # Спільні TypeScript DTO, enum-и та хелпери
├── package.json                 # Bun workspaces та кореневі скрипти
└── turbo.json                   # Конфігурація пайплайнів Turborepo
```

---

## 🧪 Перевірки та Roadmap

### Перевірки
```bash
bun run lint    # Перевірка лінтером у всіх пакетах
bun run build   # Повна збірка застосунків і спільних пакетів через Turborepo
```

### Roadmap
- [x] Деплой фронтенду на Vercel ([portfolio-frontend-olive-alpha.vercel.app](https://portfolio-frontend-olive-alpha.vercel.app/))
- [ ] Додати шаблони `.env.example` та `docker-compose.yml` для швидкого запуску Postgres + API
- [ ] Покрити критичні модулі тестами (NestJS Jest + Playwright E2E)
- [ ] Налаштувати GitHub Actions CI для автоматичного `lint` і `build`

---

## 👤 Автор та ліцензія

**Maksym Poshyvak** — Full-Stack Developer

- GitHub: [@MaxPoshyvak](https://github.com/MaxPoshyvak)
- LinkedIn: [Max Poshyvak](https://www.linkedin.com/in/max-poshyvak-dev)
- Email: `max.poshyvak.dev@gmail.com`

Проєкт поширюється за ліцензією **MIT**.
