import { Controller, Get, Post, Body, Patch, Param, Delete, UseGuards } from '@nestjs/common';
import { SkillsService } from './skills.service';
import { CreateSkillDTO, ErrorResponse, Role, SuccessResponse, UpdateSkillDTO } from '@my-app/types';
import { Roles } from 'src/common/decorators/roles.decorator';
import { JwtAuthGuard } from 'src/common/guards/jwtauth.guard';
import { RolesGuard } from 'src/common/guards/roles.guard';
import { Skill } from '@my-app/database';

@Controller('skills')
export class SkillsController {
    constructor(private readonly skillsService: SkillsService) {}

    @Post()
    @Roles(Role.ADMIN)
    @UseGuards(JwtAuthGuard, RolesGuard)
    create(@Body() createSkillDto: CreateSkillDTO): Promise<SuccessResponse<Skill> | ErrorResponse> {
        return this.skillsService.create(createSkillDto);
    }

    @Get()
    findAll(): Promise<SuccessResponse<Skill[]> | ErrorResponse> {
        return this.skillsService.findAll();
    }

    @Patch(':id')
    @Roles(Role.ADMIN)
    @UseGuards(JwtAuthGuard, RolesGuard)
    update(
        @Param('id') id: string,
        @Body() updateSkillDto: UpdateSkillDTO,
    ): Promise<SuccessResponse<Skill> | ErrorResponse> {
        return this.skillsService.update(id, updateSkillDto);
    }

    @Delete(':id')
    remove(@Param('id') id: string): Promise<SuccessResponse<Skill> | ErrorResponse> {
        return this.skillsService.remove(id);
    }
}
