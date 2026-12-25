import { apiClient } from '@/lib/api-client';
import { ContactMessage, Profile, Project, Skill } from '@my-app/database';
import {
    UpdateProjectDTO,
    CreateSkillDTO,
    UpdateSkillDTO,
    ErrorResponse,
    SuccessResponse,
    SyncProjectsResponse,
    UpdateProfileDTO,
} from '@my-app/types';

/** Goes through this site, which adds the login: see app/api/admin. */
const adminClient = <T>(endpoint: string, options?: RequestInit) => apiClient<T>(endpoint, options, '/api/admin');

export class AdminService {
    //projects
    static async getProjectsAdmin(): Promise<Project[]> {
        const response = await adminClient<Project[]>('/projects/admin');
        return response.data;
    }

    static async syncProjects(): Promise<SuccessResponse<SyncProjectsResponse> | ErrorResponse> {
        return adminClient<SyncProjectsResponse>('/projects/sync/new', {
            method: 'POST',
        });
    }

    static async syncProjectByGithubId(githubId: number): Promise<SuccessResponse<Project> | ErrorResponse> {
        return adminClient<Project>(`/projects/sync/${githubId}`, {
            method: 'POST',
        });
    }

    static async editProject(id: string, data: UpdateProjectDTO): Promise<SuccessResponse<Project> | ErrorResponse> {
        return adminClient<Project>(`/projects/${id}`, {
            method: 'PATCH',
            body: JSON.stringify(data),
        });
    }

    //skills
    static async addSkill(createSkillDto: CreateSkillDTO): Promise<SuccessResponse<Skill> | ErrorResponse> {
        return adminClient<Skill>('/skills', {
            method: 'POST',
            body: JSON.stringify(createSkillDto),
        });
    }

    static async deleteSkill(id: string): Promise<SuccessResponse<Skill> | ErrorResponse> {
        return adminClient<Skill>(`/skills/${id}`, {
            method: 'DELETE',
        });
    }

    static async updateSkill(id: string, dto: UpdateSkillDTO): Promise<SuccessResponse<Skill> | ErrorResponse> {
        return adminClient<Skill>(`/skills/${id}`, {
            method: 'PATCH',
            body: JSON.stringify(dto),
        });
    }

    //profile
    static async updateProfile(updateProfileDto: UpdateProfileDTO): Promise<SuccessResponse<Profile> | ErrorResponse> {
        return adminClient<Profile>('/profile', {
            method: 'PATCH',
            body: JSON.stringify(updateProfileDto),
        });
    }

    //contacts
    static async getContactMessages(): Promise<ContactMessage[]> {
        const response = await adminClient<ContactMessage[]>('/contact');
        return response.data;
    }

    static async deleteContactMessage(id: string): Promise<SuccessResponse<ContactMessage> | ErrorResponse> {
        return adminClient<ContactMessage>(`/contact/${id}`, {
            method: 'DELETE',
        });
    }
}
