import { getErrorMessage } from '@my-app/types/dist/helpers';
import { Injectable } from '@nestjs/common';
import { PrismaService } from 'src/modules/prisma/prisma.service';
import { Project } from '@my-app/database';
import { ErrorResponse, SuccessResponse, UpdateProjectDTO, SyncProjectsResponse } from '@my-app/types';
import { Octokit } from 'octokit';
import { env } from 'src/config/env';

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

    async syncProjects(): Promise<SuccessResponse<SyncProjectsResponse> | ErrorResponse> {
        const octokit = new Octokit({
            auth: env.GITHUB_TOKEN,
        });

        // 1. Отримуємо дані з GitHub
        let githubRepos = [];
        try {
            const { data } = await octokit.rest.repos.listForAuthenticatedUser({
                visibility: 'public',
                sort: 'updated',
                per_page: 100,
            });
            githubRepos = data;
        } catch (error) {
            console.error('Помилка при отриманні даних з GitHub:', error);
            return {
                success: false,
                error: 'Failed to fetch data from GitHub',
            };
        }

        // 2. Отримуємо всі існуючі проєкти з нашої бази даних
        // Припускаю, що this.findAll() повертає масив проєктів через Prisma
        const currentProjects = await this.prisma.project.findMany();

        // Створюємо Map для швидкого пошуку проєкту за githubId (O(1) замість O(N) у циклі)
        const dbProjectsMap = new Map(currentProjects.map((project) => [project.githubId, project]));

        const stats = { created: 0, updated: 0, skipped: 0 };

        // 3. Проходимося по кожному проєкту з GitHub і застосовуємо логіку
        for (const repo of githubRepos) {
            const existingProject = dbProjectsMap.get(repo.id);

            // Готуємо поля, які ми контролюємо через GitHub
            const githubDataToSave = {
                name: repo.name,
                githubUrl: repo.html_url,
                description: repo.description,
                language: repo.language,
                stars: repo.stargazers_count || 0,
                projectUrl: repo.homepage,
            };

            if (!existingProject) {
                // Проєкту немає в БД -> СТВОРЮЄМО
                await this.prisma.project.create({
                    data: {
                        githubId: repo.id,
                        ...githubDataToSave,
                    },
                });
                stats.created++;
            } else {
                // Проєкт є в БД -> ПЕРЕВІРЯЄМО ЧИ Є ЗМІНИ
                // Порівнюємо кожне поле
                const hasChanges =
                    existingProject.name !== githubDataToSave.name ||
                    existingProject.githubUrl !== githubDataToSave.githubUrl ||
                    existingProject.description !== githubDataToSave.description ||
                    existingProject.language !== githubDataToSave.language ||
                    existingProject.stars !== githubDataToSave.stars ||
                    existingProject.projectUrl !== githubDataToSave.projectUrl;

                if (hasChanges) {
                    // Дані відрізняються -> ОНОВЛЮЄМО
                    await this.prisma.project.update({
                        where: { githubId: repo.id },
                        data: githubDataToSave,
                    });
                    stats.updated++;
                } else {
                    // Дані ідентичні -> ПРОПУСКАЄМО
                    stats.skipped++;
                }
            }
        }

        console.log('Синхронізація завершена:', stats);
        return {
            success: true,
            data: stats,
            message: 'Sync completed successfully',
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
