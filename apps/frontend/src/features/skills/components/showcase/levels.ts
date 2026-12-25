import type { Skill } from '@my-app/database';
import { useTranslations } from 'next-intl';

/** Texts of a stage, from `skills.levels` in the messages. */
interface LevelText {
    badge: string;
    title: string;
    /** For the narrow navigation. */
    shortTitle: string;
    subtitle: string;
    tagline: string;
    specMetric: string;
    specLabel: string;
}

interface LevelStyle {
    id: 1 | 2 | 3 | 4;
    /** Tailwind gradient classes for accent text, dots and lines. */
    accent: string;
    /** Tailwind gradient classes for the soft blurred glow blob. */
    glow: string;
    scene: 'interface' | 'fullstack' | 'data' | 'cloud' | 'room' | 'desk' | 'server' | 'network';
}

export type LevelMeta = LevelStyle & LevelText;

/**
 * The four stages of the skills journey, engineered in Apple scrollytelling style.
 * Accents walk through the site's signature signature spectrum: indigo -> violet -> fuchsia -> vibrant multi-tone.
 */
const LEVELS: LevelStyle[] = [
    {
        id: 1,
        accent: 'from-sky-500 via-indigo-500 to-violet-500',
        glow: 'from-sky-500/30 via-indigo-500/25 to-violet-500/20',
        scene: 'interface',
    },
    {
        id: 2,
        accent: 'from-violet-500 via-purple-500 to-fuchsia-500',
        glow: 'from-violet-500/30 via-purple-500/25 to-fuchsia-500/20',
        scene: 'fullstack',
    },
    {
        id: 3,
        accent: 'from-fuchsia-500 via-pink-500 to-rose-500',
        glow: 'from-fuchsia-500/30 via-pink-500/25 to-rose-500/20',
        scene: 'data',
    },
    {
        id: 4,
        accent: 'from-indigo-500 via-purple-500 to-pink-500',
        glow: 'from-indigo-500/30 via-fuchsia-500/25 to-pink-500/25',
        scene: 'cloud',
    },
];

export const LEVEL_COUNT = LEVELS.length;

/** The stages with texts in the current language. */
export function useLevels(): LevelMeta[] {
    const t = useTranslations('skills.levels');
    return LEVELS.map((level) => ({
        ...level,
        badge: t(`${level.id}.badge`),
        title: t(`${level.id}.title`),
        shortTitle: t(`${level.id}.shortTitle`),
        subtitle: t(`${level.id}.subtitle`),
        tagline: t(`${level.id}.tagline`),
        specMetric: t(`${level.id}.specMetric`),
        specLabel: t(`${level.id}.specLabel`),
    }));
}

/** Group skills into the four level buckets, sorted by `order`. */
export function groupByLevel(skills: Skill[]): Skill[][] {
    return LEVELS.map((lvl) =>
        skills
            .filter((s) => s.level === lvl.id)
            .sort((a, b) => (a.order ?? 0) - (b.order ?? 0)),
    );
}
