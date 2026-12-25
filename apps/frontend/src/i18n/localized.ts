import type { Profile, Project } from '@my-app/database';
import type { Locale } from './config';

/** Texts from the database: the Ukrainian version when there is one, otherwise the default. */
export const projectDescription = (project: Project, locale: Locale): string | null =>
    (locale === 'uk' && project.descUk) || project.customDesc || project.description;

export const profileText = (profile: Profile, locale: Locale): { fullName: string; bio: string } => ({
    fullName: (locale === 'uk' && profile.fullNameUk) || profile.fullName,
    bio: (locale === 'uk' && profile.bioUk) || profile.bio,
});
