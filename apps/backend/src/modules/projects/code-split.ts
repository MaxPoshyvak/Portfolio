// Splits a repository into frontend and backend by the size of its source files.
// GitHub's language statistics cannot do this: both sides are usually TypeScript.

export interface RepoFile {
    path: string;
    size: number;
}

export interface CodeSplit {
    frontendPct: number;
    backendPct: number;
}

const UI_FILE = /\.(tsx|jsx|css|scss|sass|less|html|vue|svelte)$/;
const BACKEND_FILE = /\.(sql|prisma|rs|go|py|java|kt|php|rb|cs)$/;
const SHARED_FILE = /\.(ts|js|mjs|cjs)$/;

const IGNORED_FILE = /(\.d\.ts|\.min\.(js|css)|\.config\.\w+|\.(test|spec)\.\w+)$/;
const IGNORED_DIRS = new Set(
    'node_modules dist build .next vendor generated docs documentation scripts deploy tests __tests__ e2e test-results prototype'.split(
        ' ',
    ),
);

const FRONTEND_DIRS = new Set(['frontend', 'client', 'web']);
const BACKEND_DIRS = new Set(['backend', 'server', 'worker', 'database', 'db', 'prisma', 'src-tauri', 'functions']);

type Side = 'frontend' | 'backend' | 'unknown' | 'ignored';

function classify(path: string): Side {
    const dirs = path.toLowerCase().split('/').slice(0, -1);
    if (IGNORED_FILE.test(path) || dirs.some((dir) => IGNORED_DIRS.has(dir))) return 'ignored';
    if (!UI_FILE.test(path) && !BACKEND_FILE.test(path) && !SHARED_FILE.test(path)) return 'ignored';

    // Next.js API routes are backend code inside the frontend app.
    if (/(^|\/)(app|pages)\/api\//.test(path)) return 'backend';
    if (dirs[0] === 'api' || (dirs[0] === 'apps' && dirs[1] === 'api')) return 'backend';

    for (const dir of dirs) {
        if (FRONTEND_DIRS.has(dir)) return 'frontend';
        if (BACKEND_DIRS.has(dir)) return 'backend';
    }

    if (BACKEND_FILE.test(path)) return 'backend';
    if (UI_FILE.test(path)) return 'frontend';
    // Shared packages of a monorepo belong to neither side.
    return dirs[0] === 'packages' ? 'ignored' : 'unknown';
}

/** Returns null when there is no source code to measure. `backendFiles` come from a separate backend repository. */
export function calcCodeSplit(files: RepoFile[], backendFiles: RepoFile[] = []): CodeSplit | null {
    const bytes: Record<Side, number> = { frontend: 0, backend: 0, unknown: 0, ignored: 0 };
    for (const { path, size } of files) bytes[classify(path)] += size;

    // Plain .ts/.js files outside known folders go with the UI if the repository has one.
    const frontend = bytes.frontend > 0 ? bytes.frontend + bytes.unknown : 0;
    let backend = bytes.frontend > 0 ? bytes.backend : bytes.backend + bytes.unknown;
    for (const { path, size } of backendFiles) if (classify(path) !== 'ignored') backend += size;

    const total = frontend + backend;
    if (total === 0) return null;
    const frontendPct = Math.round((frontend / total) * 100);
    return { frontendPct, backendPct: 100 - frontendPct };
}

/** Accepts "owner/name" or a GitHub URL. */
export function parseRepo(value: string): { owner: string; repo: string } | null {
    const match = value
        .trim()
        .match(/^(?:https?:\/\/(?:www\.)?github\.com\/)?([\w.-]+)\/([\w.-]+?)(?:\.git)?\/?$/i);
    return match ? { owner: match[1], repo: match[2] } : null;
}
