import { Skill, Profile, ContactMessage, Project } from '@my-app/database';

//skills
export interface CreateSkillDTO extends Omit<Skill, 'id'> {}

export interface UpdateSkillDTO extends Partial<CreateSkillDTO> {}

//profile
export interface UpdateProfileDTO extends Partial<Omit<Profile, 'id'>> {}

//contact
export interface ContactDTO extends Omit<ContactMessage, 'id' | 'createdAt'> {
    /** Honeypot: hidden from people, so only bots fill it in. */
    website?: string;
}

//projects
export interface UpdateProjectDTO extends Partial<Omit<Project, 'id' | 'createdAt' | 'updatedAt'>> {}

export interface SyncProjectsResponse {
    created?: number;
    updated?: number;
    skipped?: number;
}
