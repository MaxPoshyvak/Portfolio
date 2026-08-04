import { getErrorMessage } from '@my-app/types/dist/helpers';
import { Injectable } from '@nestjs/common';
import { PrismaService } from 'src/modules/prisma/prisma.service';
import { Project } from '@my-app/database';
import { ErrorResponse, SuccessResponse, UpdateProjectDTO, SyncProjectsResponse } from '@my-app/types';
import { Octokit, RestEndpointMethodTypes } from '@octokit/rest';
import { env } from 'src/config/env';

type GithubReposResponse = RestEndpointMethodTypes['repos']['listForAuthenticatedUser']['response']['data'];

@Injectable()
export class ProjectsService {
    constructor(private readonly prisma: PrismaService) {}

    private async findAll(all: boolean): Promise<SuccessResponse<Project[]> | ErrorResponse> {
        try {
            const projects = await this.prisma.project.findMany({
                where: all ? {} : { turnOn: true },
                orderBy: all ? [{ turnOn: 'desc' }, { featured: 'desc' }] : [{ featured: 'desc' }],
            });
            if (projects.length === 0) {
                return {
                    success: false,
                    error: 'No projects found',
                };
            }
            return {
                success: true,
                data: projects,
            };
        } catch (error) {
            console.log(error);
            return {
                success: false,
                error: getErrorMessage(error),
            };
        }
    }

    private async getGithubRepos(): Promise<SuccessResponse<GithubReposResponse> | ErrorResponse> {
        const octokit = new Octokit({
            auth: env.GITHUB_TOKEN,
        });

        try {
            const { data } = await octokit.rest.repos.listForAuthenticatedUser({
                visibility: 'public',
                sort: 'updated',
                per_page: 100,
            });
            return {
                success: true,
                data,
            };
        } catch (error) {
            console.error('Помилка при отриманні даних з GitHub:', error);
            return {
                success: false,
                error: 'Failed to fetch data from GitHub',
            };
        }
    }

    async syncNewProjects(): Promise<SuccessResponse<SyncProjectsResponse> | ErrorResponse> {
        const currentProjects = await this.prisma.project.findMany();

        const dbProjectsMap = new Map(currentProjects.map((project) => [project.githubId, project]));

        const stats = { created: 0 };

        const githubReposResponse = await this.getGithubRepos();
        if (!githubReposResponse.success) {
            return githubReposResponse;
        }
        const githubRepos = githubReposResponse.data;

        for (const repo of githubRepos) {
            const existingProject = dbProjectsMap.get(repo.id);

            const githubDataToSave = {
                name: repo.name,
                githubUrl: repo.html_url,
                description: repo.description,
                language: repo.language,
                stars: repo.stargazers_count || 0,
                projectUrl: repo.homepage,
            };

            if (!existingProject) {
                await this.prisma.project.create({
                    data: {
                        githubId: repo.id,
                        ...githubDataToSave,
                    },
                });
                stats.created++;
            }
        }

        console.log('Stats:', stats);
        return {
            success: true,
            data: stats,
            message: 'All new projects have been synchronized successfully.',
        };
    }

    async syncProjectByGithubId(githubId: number): Promise<SuccessResponse<Project> | ErrorResponse> {
        const githubReposResponse = await this.getGithubRepos();
        if (!githubReposResponse.success) {
            return githubReposResponse;
        }
        const githubRepos = githubReposResponse.data;
        const project = githubRepos.find((repo) => repo.id === githubId);
        if (!project) {
            return {
                success: false,
                error: 'Project not found',
            };
        }
        const githubDataToSave = {
            name: project.name,
            githubUrl: project.html_url,
            description: project.description,
            language: project.language,
            stars: project.stargazers_count || 0,
            projectUrl: project.homepage,
        };
        const updatedProject = await this.prisma.project.update({
            where: { githubId: project.id },
            data: {
                ...githubDataToSave,
            },
        });
        return {
            success: true,
            data: updatedProject,
        };
    }

    async findAllPublic(): Promise<SuccessResponse<Project[]> | ErrorResponse> {
        return this.findAll(false);
    }

    async findAllAdmin(): Promise<SuccessResponse<Project[]> | ErrorResponse> {
        return this.findAll(true);
    }

    async findOne(id: string): Promise<SuccessResponse<Project> | ErrorResponse> {
        try {
            const project = await this.prisma.project.findUnique({
                where: { id },
            });
            if (!project) {
                return {
                    success: false,
                    error: `Project with id ${id} not found`,
                };
            }
            return {
                success: true,
                data: project,
            };
        } catch (error) {
            console.log(error);
            return {
                success: false,
                error: getErrorMessage(error),
            };
        }
    }

    async update(id: string, updateProjectDto: UpdateProjectDTO): Promise<SuccessResponse<Project> | ErrorResponse> {
        if (!updateProjectDto || Object.keys(updateProjectDto).length === 0) {
            return {
                success: false,
                error: 'No data provided',
            };
        }
        try {
            const updatedProject = await this.prisma.project.update({
                where: { id },
                data: updateProjectDto,
            });
            return {
                success: true,
                data: updatedProject,
            };
        } catch (error) {
            console.log(error);
            return {
                success: false,
                error: getErrorMessage(error),
            };
        }
    }
}
