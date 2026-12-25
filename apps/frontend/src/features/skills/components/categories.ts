import { Skill } from '@my-app/database';

export const SKILL_CATEGORIES = ['frontend', 'backend', 'db', 'tools'] as const;

export type SkillCategory = (typeof SKILL_CATEGORIES)[number];

export const CATEGORY_META: Record<SkillCategory, { label: string; gradient: string; badge: string }> = {
    frontend: {
        label: 'Frontend',
        gradient: 'from-sky-500 via-cyan-500 to-blue-500',
        badge: 'bg-sky-100 text-sky-700 dark:bg-sky-500/15 dark:text-sky-300',
    },
    backend: {
        label: 'Backend',
        gradient: 'from-indigo-500 via-purple-500 to-violet-500',
        badge: 'bg-indigo-100 text-indigo-700 dark:bg-indigo-500/15 dark:text-indigo-300',
    },
    db: {
        label: 'Database',
        gradient: 'from-emerald-500 via-teal-500 to-green-500',
        badge: 'bg-emerald-100 text-emerald-700 dark:bg-emerald-500/15 dark:text-emerald-300',
    },
    tools: {
        label: 'Tools',
        gradient: 'from-pink-500 via-rose-500 to-fuchsia-500',
        badge: 'bg-pink-100 text-pink-700 dark:bg-pink-500/15 dark:text-pink-300',
    },
};

export const isSkillCategory = (value: string): value is SkillCategory =>
    SKILL_CATEGORIES.includes(value as SkillCategory);

export type { Skill };
