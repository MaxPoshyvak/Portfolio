import type { Project, Skill } from '@my-app/database';
import { SKILL_CATEGORIES, type SkillCategory } from '@/features/skills/components/categories';

const CLOUDINARY = 'res.cloudinary.com/';
const MAX_FEATURED = 4;

/** The skill written on the big lantern of each category. Without it the first skill is used. */
const LANTERN_SKILLS: Record<SkillCategory, string> = {
    frontend: 'Next.js',
    backend: 'Nest.js',
    db: 'PostgreSQL',
    tools: 'Docker',
};

/** Covers are full-size screenshots, so ask Cloudinary for a smaller and lighter copy. */
export const cover = (url: string, width: number): string =>
    url.includes(CLOUDINARY) ? url.replace('/image/upload/', `/image/upload/f_auto,q_auto,c_limit,w_${width}/`) : url;

/** Bigger "complexity" first, then the newest. The admin panel edits both this and the featured mark. */
export const sortProjects = (projects: Project[]): Project[] =>
    [...projects].sort((a, b) => b.complexity - a.complexity || +new Date(b.createdAt) - +new Date(a.createdAt));

/** Projects that get their own screen. They stand on the water as pictures, so a cover is required. */
export const featuredProjects = (projects: Project[]): Project[] =>
    projects.filter((project) => project.featured && project.coverImage).slice(0, MAX_FEATURED);

export interface SkillGroup {
    key: SkillCategory;
    big: string;
    names: string[];
}

export const groupSkills = (skills: Skill[]): SkillGroup[] =>
    SKILL_CATEGORIES.flatMap((key) => {
        const names = skills
            .filter((skill) => skill.category === key)
            .sort((a, b) => a.order - b.order)
            .map((skill) => skill.name);
        if (names.length === 0) return [];
        return [{ key, names, big: names.includes(LANTERN_SKILLS[key]) ? LANTERN_SKILLS[key] : names[0] }];
    });
