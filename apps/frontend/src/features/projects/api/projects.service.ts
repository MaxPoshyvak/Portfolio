import { apiClient } from '@/lib/api-client';
import { ErrorResponse, SuccessResponse } from '@my-app/types';
import { Project } from '@my-app/database';

export class ProjectsService {
    static async getProjects(): Promise<Project[]> {
        const response = await apiClient<Project[]>('/projects');
        return response.data;
    }
}
