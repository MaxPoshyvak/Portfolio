import { getErrorMessage } from '@my-app/types/dist/helpers';
import { Injectable, OnApplicationBootstrap } from '@nestjs/common';
import { PrismaService } from 'src/modules/prisma/prisma.service';
import { Project } from '@my-app/database';
import { ErrorResponse, SuccessResponse, UpdateProjectDTO, SyncProjectsResponse } from '@my-app/types';
import { Octokit, RestEndpointMethodTypes } from '@octokit/rest';
import { env } from 'src/config/env';
import { calcCodeSplit, parseRepo, RepoFile } from './code-split';

type GithubReposResponse = RestEndpointMethodTypes['repos']['listForAuthenticatedUser']['response']['data'];

const CODE_SPLIT_REFRESH_MS = 24 * 60 * 60 * 1000;

@Injectable()
export class ProjectsService implements OnApplicationBootstrap {
    constructor(private readonly prisma: PrismaService) {}

    // Keeps the frontend/backend percentages fresh: once after a deploy, then daily.
    onApplicationBootstrap() {
        if (env.NODE_ENV !== 'production') return;
        void this.refreshCodeSplits();
        setInterval(() => void this.refreshCodeSplits(), CODE_SPLIT_REFRESH_MS).unref();
    }

    private async getRepoFiles(octokit: Octokit, repoUrl: string): Promise<RepoFile[]> {
        const repo = parseRepo(repoUrl);
        if (!repo) throw new Error(`Not a GitHub repository: ${repoUrl}`);
        const { data } = await octokit.rest.git.getTree({ ...repo, tree_sha: 'HEAD', recursive: '1' });
        return data.tree.flatMap((item) =>
            item.type === 'blob' && item.path ? [{ path: item.path, size: item.size ?? 0 }] : [],
        );
    }

    /** Recalculates the percentages of one project. On any failure the saved numbers stay. */
    private async refreshCodeSplit(project: Project): Promise<Project> {
        if (!project.pctAuto) return project;
        try {
            const octokit = new Octokit({ auth: env.GITHUB_TOKEN });
            const [files, backendFiles] = await Promise.all([
                this.getRepoFiles(octokit, project.githubUrl),
                project.backendRepo ? this.getRepoFiles(octokit, project.backendRepo) : [],
            ]);
            const split = calcCodeSplit(files, backendFiles);
            if (!split) return project;
            return await this.prisma.project.update({ where: { id: project.id }, data: split });
        } catch (error) {
            console.error(`Failed to calculate the code split of ${project.name}:`, getErrorMessage(error));
            return project;
        }
    }

    async refreshCodeSplits(): Promise<void> {
        try {
            const projects = await this.prisma.project.findMany({ where: { pctAuto: true } });
            for (const project of projects) {
                await this.refreshCodeSplit(project);
            }
        } catch (error) {
            console.error('Failed to refresh code splits:', getErrorMessage(error));
        }
    }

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

        await this.refreshCodeSplits();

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
        // The name stays: it is often edited by hand in the admin panel.
        const githubDataToSave = {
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
            data: await this.refreshCodeSplit(updatedProject),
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
            // Only when these settings were sent: a visibility toggle should not wait for GitHub.
            const splitChanged = updateProjectDto.pctAuto !== undefined || updateProjectDto.backendRepo !== undefined;
            return {
                success: true,
                data: splitChanged ? await this.refreshCodeSplit(updatedProject) : updatedProject,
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
