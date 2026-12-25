# 🚀 Full-Stack Developer Portfolio

[![Live Demo](https://img.shields.io/badge/Live_Demo-Vercel-000000?logo=vercel&logoColor=white)](https://portfolio-frontend-olive-alpha.vercel.app/)
[![TypeScript](https://img.shields.io/badge/TypeScript-6.0-3178C6?logo=typescript&logoColor=white)](https://www.typescriptlang.org/)
[![Next.js](https://img.shields.io/badge/Next.js-App_Router-000000?logo=nextdotjs&logoColor=white)](https://nextjs.org/)
[![NestJS](https://img.shields.io/badge/NestJS-11-E0234E?logo=nestjs&logoColor=white)](https://nestjs.com/)
[![PostgreSQL](https://img.shields.io/badge/PostgreSQL-Prisma_7-4169E1?logo=postgresql&logoColor=white)](https://www.prisma.io/)
[![Bun](https://img.shields.io/badge/Bun-1.3.14-FBF0DF?logo=bun&logoColor=black)](https://bun.sh/)

🌐 **Language:** **English** · [Українська](README.uk.md)

An interactive full-stack developer portfolio built as a **Turborepo + Bun** monorepo. Designed to go beyond a static showcase—featuring a bash-style **Dev Mode terminal with an AI assistant**, **Apple-style scrollytelling**, automated **GitHub repository syncing**, and a hidden **Matrix/CRT admin portal**.

---

## 📸 Live Preview

[![Portfolio Preview](cover-img.png)](https://portfolio-frontend-olive-alpha.vercel.app/)

🔗 **[Live Demo](https://portfolio-frontend-olive-alpha.vercel.app/)** · 📚 **Local Swagger API Docs:** `http://localhost:4000/api-docs`

- 💡 **Interactive Easter Eggs:**
  - Press `` ` `` (backtick) anywhere to open the **Dev Mode Terminal**, then run `help`, `whoami`, `ls projects`, or `ask <your question>`.
  - Type `admin` anywhere on the page (or inside the terminal) to trigger the **CRT Matrix admin portal**.

---

## ✨ Key Features

- **Interactive Dev Mode Terminal (`` ` ``):** Floating terminal overlay supporting `whoami`, `skills`, `ls projects`, `clear`, `sudo`, `admin`, and `ask <question>` backed by OpenRouter AI (`deepseek/deepseek-v4.1-flash-1214`) with rate limiting (`5 req/min`).
- **Apple-Style Scrollytelling Skills Showcase:** 4-stage pinned scroll journey powered by Framer Motion (`useScroll` / `useTransform`), complete with reduced-motion and mobile fallbacks plus category filtering (`frontend`, `backend`, `db`, `tools`).
- **GitHub Sync + Curated Overrides:** NestJS service fetches public repositories via Octokit (`@octokit/rest`) and preserves custom descriptions, cover images, tags, visibility toggles, and Frontend/Backend stack meters in PostgreSQL.
- **Hidden Matrix Easter Egg & Admin CMS (`/admin`):** Typing `admin` launches an HTML5 Canvas binary rain + CRT power-on login modal using JWTs stored in HTTP-only cookies to manage profile info, projects, skills, and contact messages.
- **Two languages, one address:** Ukrainian or English is chosen from the browser languages and country; the header button overrides it. Texts live in `apps/frontend/messages`.
- **Tactile UI & Micro-Interactions:** Inertial magnetic custom cursor (`[data-magnetic="true"]`), 3D parallax tilt project cards (`react-parallax-tilt`), zero-flicker dark/light mode, and glassmorphic theme styling.

---

## 🛠 Tech Stack

- **Frontend:** `Next.js (App Router)` · `React` · `TypeScript` · `Tailwind CSS v4` · `Framer Motion` · `TanStack Query` · `react-parallax-tilt` · `Lucide Icons`
- **Backend:** `NestJS` · `PostgreSQL` · `Prisma 7 (@prisma/adapter-pg)` · `Octokit` · `JWT + Cookie Parser` · `Swagger` · `Throttler` · `OpenRouter AI`
- **Monorepo & Tooling:** `Bun` · `Turborepo` · `Zod` · `@t3-oss/env-nextjs` · `ESLint`

---

## 🧠 Architecture & Technical Decisions

- **Monorepo with Shared Contracts (`apps/*` + `packages/*`):** Keeping `@my-app/types` (DTOs, `Role` enum, `SuccessResponse`/`ErrorResponse` helpers) and `@my-app/database` (Prisma schema & client) in shared workspace packages ensures end-to-end type safety between Next.js and NestJS without manual type duplication.
- **Framer Motion Scrollytelling over Heavy 3D:** The skills section was engineered as a 4-stage Apple-style pinned showcase using GPU-accelerated scroll transforms (`useScroll` + `useTransform`) with automatic `useReducedMotion` and mobile (`< 1024px`) fallbacks instead of a heavy WebGL canvas—delivering 60fps animations with zero bundle bloat.
- **Non-Destructive GitHub Sync:** `ProjectsService` separates automated GitHub fields (`name`, `stars`, `language`, `githubUrl`, `projectUrl`) from curated portfolio fields (`customDesc`, `frontendPct`, `backendPct`, `featured`, `turnOn`), so re-syncing repositories never wipes manual edits.
- **Fail-Fast Environment Validation:** Both `apps/backend` (`zod`) and `apps/frontend` (`@t3-oss/env-nextjs` + `zod`) validate environment variables at startup/build time to prevent silent runtime misconfigurations.
- **Scoped & Rate-Limited AI Endpoint:** `POST /api/profile/ai` is protected by `ThrottlerGuard` (`5 requests / 60s`), enforces a 1,000-character input cap, and constrains the system prompt to portfolio-related answers only.

---

## ⚙️ Local Setup

### Prerequisites
- [Bun](https://bun.sh/) `1.3+`
- [PostgreSQL](https://www.postgresql.org/) running locally or via Docker
- A GitHub Personal Access Token (for project sync)
- An [OpenRouter](https://openrouter.ai/) API key (for the terminal `ask` command)

### 1. Clone & Install

```bash
git clone https://github.com/MaxPoshyvak/Portfolio.git
cd Portfolio
bun install
```

### 2. Configure Environment Variables

Create `.env` files in the corresponding workspaces:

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

### 3. Build Shared Packages & Run Migrations

```bash
# Generate Prisma client & build workspace packages
bun --filter @my-app/database build
bun --filter @my-app/types build

# Apply database migrations
cd packages/database && bunx prisma migrate deploy && cd ../..
```

### 4. Start Development Servers

```bash
bun run dev
```

- **Frontend:** `http://localhost:3000`
- **Backend API:** `http://localhost:4000/api`
- **Swagger Docs:** `http://localhost:4000/api-docs`

---

## 📁 Project Structure

```text
Portfolio/
├── apps/
│   ├── frontend/                # Next.js App Router application
│   │   └── src/
│   │       ├── app/             # Routes: /, /projects, /skills, /contact, /admin
│   │       ├── components/      # Terminal, AdminEasterEgg, StickyCursor, Header, UI
│   │       ├── features/        # Feature modules (hero, projects, skills, contact, admin)
│   │       └── lib/             # API client, React Query provider, static data
│   └── backend/                 # NestJS REST API
│       └── src/
│           ├── common/          # JWT/Roles guards, decorators, AI prompt logic
│           ├── config/          # Zod env validation & OpenRouter client
│           └── modules/         # auth, profile, projects, skills, contact, prisma
├── packages/
│   ├── database/                # Prisma 7 schema, migrations & generated client
│   └── types/                   # Shared TypeScript DTOs, enums & helpers
├── package.json                 # Bun workspaces & root scripts
└── turbo.json                   # Turborepo pipeline configuration
```

---

## 🧪 Checks & Roadmap

### Checks
```bash
bun run lint    # Run ESLint / Next lint across workspaces
bun run build   # Build all apps and shared packages via Turborepo
```

### Roadmap
- [x] Deploy frontend to Vercel ([portfolio-frontend-olive-alpha.vercel.app](https://portfolio-frontend-olive-alpha.vercel.app/))
- [ ] Add `.env.example` templates and `docker-compose.yml` for one-command Postgres + API setup
- [ ] Add unit & integration test suites (NestJS Jest + Playwright E2E)
- [ ] Set up GitHub Actions CI for automated lint & build checks

---

## 👤 Author & License

**Maksym Poshyvak** — Full-Stack Developer

- GitHub: [@MaxPoshyvak](https://github.com/MaxPoshyvak)
- LinkedIn: [Max Poshyvak](https://www.linkedin.com/in/max-poshyvak-dev)
- Email: `max.poshyvak.dev@gmail.com`

Released under the **MIT License**.
