import { apiClient } from '@/lib/api-client';
import { CreateSkillDTO, ErrorResponse, SuccessResponse, UpdateSkillDTO } from '@my-app/types';
import { Skill } from '@my-app/database';

export class SkillsService {
    static async getSkills(): Promise<Skill[]> {
        const response = await apiClient<Skill[]>('/skills');
        return response.data;
    }

    static async createSkill(dto: CreateSkillDTO): Promise<Skill> {
        const response = await apiClient<Skill>('/skills', {
            method: 'POST',
            body: JSON.stringify(dto),
        });
        return response.data;
    }

    static async updateSkill(id: string, dto: UpdateSkillDTO): Promise<Skill> {
        const response = await apiClient<Skill>(`/skills/${id}`, {
            method: 'PATCH',
            body: JSON.stringify(dto),
        });
        return response.data;
    }

    static async deleteSkill(id: string): Promise<Skill> {
        const response = await apiClient<Skill>(`/skills/${id}`, {
            method: 'DELETE',
        });
        return response.data;
    }
}

export type { CreateSkillDTO, UpdateSkillDTO, SuccessResponse, ErrorResponse };
