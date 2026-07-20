import { Controller, Get, Post, Body, Patch, Param, Delete, UseGuards } from '@nestjs/common';
import { ProjectsService } from './projects.service';
import { ErrorResponse, SuccessResponse } from '@my-app/types/dist/common';
import { Project } from '@my-app/database';
import { Roles } from 'src/common/decorators/roles.decorator';
import { Role, UpdateProjectDTO } from '@my-app/types';
import { RolesGuard } from 'src/common/guards/roles.guard';
import { JwtAuthGuard } from 'src/common/guards/jwtauth.guard';

@Controller('projects')
export class ProjectsController {
    constructor(private readonly projectsService: ProjectsService) {}

    @Post('sync')
    @Roles(Role.ADMIN)
    @UseGuards(JwtAuthGuard, RolesGuard)
    syncProjects(): Promise<SuccessResponse<{ created: number; updated: number; skipped: number }> | ErrorResponse> {
        return this.projectsService.syncProjects();
    }

    @Get()
    findAll(): Promise<SuccessResponse<Project[]> | ErrorResponse> {
        return this.projectsService.findAll();
    }

    @Get(':id')
    findOne(@Param('id') id: string): Promise<SuccessResponse<Project> | ErrorResponse> {
        return this.projectsService.findOne(id);
    }

    @Patch(':id')
    @Roles(Role.ADMIN)
    @UseGuards(JwtAuthGuard, RolesGuard)
    update(@Param('id') id: string, @Body() updateProjectDto: UpdateProjectDTO) {
        return this.projectsService.update(id, updateProjectDto);
    }
}
