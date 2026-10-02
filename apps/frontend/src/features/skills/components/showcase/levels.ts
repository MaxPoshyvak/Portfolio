import type { Skill } from '@my-app/database';

export interface LevelMeta {
    id: number;
    badge: string;
    title: string;
    subtitle: string;
    tagline: string;
    specMetric: string;
    specLabel: string;
    /** Tailwind gradient classes for accent text, dots and lines. */
    accent: string;
    /** Tailwind gradient classes for the soft blurred glow blob. */
    glow: string;
    scene: 'interface' | 'fullstack' | 'data' | 'cloud' | 'room' | 'desk' | 'server' | 'network';
}

/**
 * The four stages of the skills journey, engineered in Apple scrollytelling style.
 * Accents walk through the site's signature signature spectrum: indigo -> violet -> fuchsia -> vibrant multi-tone.
 */
export const LEVELS: LevelMeta[] = [
    {
        id: 1,
        badge: '01 / INTERFACE & CORE',
        title: 'Modern Web Architecture',
        subtitle: 'Pixel-perfect interfaces, fluid motion, and responsive systems',
        tagline: 'Engineered from the ground up for sub-millisecond responsiveness.',
        specMetric: '< 16ms',
        specLabel: 'Frame Target',
        accent: 'from-sky-500 via-indigo-500 to-violet-500',
        glow: 'from-sky-500/30 via-indigo-500/25 to-violet-500/20',
        scene: 'interface',
    },
    {
        id: 2,
        badge: '02 / REACTIVE ENGINE',
        title: 'Full-Stack Integration',
        subtitle: 'High-throughput APIs, server components, and distributed state',
        tagline: 'Unified frontend logic with robust server-side execution.',
        specMetric: '100%',
        specLabel: 'Type Safety',
        accent: 'from-violet-500 via-purple-500 to-fuchsia-500',
        glow: 'from-violet-500/30 via-purple-500/25 to-fuchsia-500/20',
        scene: 'fullstack',
    },
    {
        id: 3,
        badge: '03 / DATA INFRASTRUCTURE',
        title: 'Backend & Data Systems',
        subtitle: 'Relational databases, ORM architectures, and secure auth',
        tagline: 'ACID-compliant storage, clean APIs, and enterprise data models.',
        specMetric: 'Zero Leak',
        specLabel: 'Data Integrity',
        accent: 'from-fuchsia-500 via-pink-500 to-rose-500',
        glow: 'from-fuchsia-500/30 via-pink-500/25 to-rose-500/20',
        scene: 'data',
    },
    {
        id: 4,
        badge: '04 / PRODUCTION SCALE',
        title: 'Architecture & DevOps',
        subtitle: 'Continuous delivery, containerization, and production reliability',
        tagline: 'Production-ready infrastructure built for scale and high availability.',
        specMetric: '99.99%',
        specLabel: 'Availability',
        accent: 'from-indigo-500 via-purple-500 to-pink-500',
        glow: 'from-indigo-500/30 via-fuchsia-500/25 to-pink-500/25',
        scene: 'cloud',
    },
];

export const LEVEL_COUNT = LEVELS.length;

/** Group skills into the four level buckets, sorted by `order`. */
export function groupByLevel(skills: Skill[]): Skill[][] {
    return LEVELS.map((lvl) =>
        skills
            .filter((s) => s.level === lvl.id)
            .sort((a, b) => (a.order ?? 0) - (b.order ?? 0)),
    );
}
