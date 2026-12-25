import { Skill } from '@my-app/database';

export const SKILL_CATEGORIES = ['frontend', 'backend', 'db', 'tools'] as const;

export type SkillCategory = (typeof SKILL_CATEGORIES)[number];

export const CATEGORY_META: Record<SkillCategory, { label: string }> = {
    frontend: {
        label: 'Frontend',
    },
    backend: {
        label: 'Backend',
    },
    db: {
        label: 'Database',
    },
    tools: {
        label: 'Tools',
    },
};

export const isSkillCategory = (value: string): value is SkillCategory =>
    SKILL_CATEGORIES.includes(value as SkillCategory);

export type { Skill };
