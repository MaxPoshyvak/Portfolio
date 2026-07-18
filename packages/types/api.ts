import { Skill } from '@my-app/database';

export interface CreateSkillDTO extends Omit<Skill, 'id'> {}

export interface UpdateSkillDTO extends Partial<CreateSkillDTO> {}
