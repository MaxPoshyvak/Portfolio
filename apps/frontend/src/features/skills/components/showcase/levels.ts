import type { Skill } from '@my-app/database';

export interface LevelMeta {
    id: number;
    title: string;
    subtitle: string;
    /** Tailwind gradient classes for accent text, dots and lines. */
    accent: string;
    /** Tailwind gradient classes for the soft blurred glow blob. */
    glow: string;
    scene: 'room' | 'desk' | 'server' | 'network';
}

/**
 * The four "levels" of the skills journey. Accent colours walk the site's
 * signature gradient: indigo -> violet -> fuchsia -> the full hero gradient.
 */
export const LEVELS: LevelMeta[] = [
    {
        id: 1,
        title: 'Web Fundamentals',
        subtitle: 'Where it all begins',
        accent: 'from-indigo-500 to-violet-500',
        glow: 'from-indigo-500/40 to-violet-500/30',
        scene: 'room',
    },
    {
        id: 2,
        title: 'Full-Stack Development',
        subtitle: 'More tools, more power',
        accent: 'from-violet-500 to-fuchsia-500',
        glow: 'from-violet-500/40 to-fuchsia-500/30',
        scene: 'desk',
    },
    {
        id: 3,
        title: 'Backend Engineering',
        subtitle: 'Infrastructure & data',
        accent: 'from-fuchsia-500 to-pink-500',
        glow: 'from-fuchsia-500/40 to-pink-500/30',
        scene: 'server',
    },
    {
        id: 4,
        title: 'Architecture & Production',
        subtitle: 'Production-grade systems',
        accent: 'from-indigo-500 via-purple-500 to-pink-500',
        glow: 'from-fuchsia-500/40 to-pink-500/40',
        scene: 'network',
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
