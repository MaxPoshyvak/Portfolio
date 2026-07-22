import { Injectable } from '@nestjs/common';
import { PrismaService } from 'src/modules/prisma/prisma.service';
import { CreateSkillDTO, ErrorResponse, getErrorMessage, SuccessResponse, UpdateSkillDTO } from '@my-app/types';
import { Skill } from '@my-app/database';

@Injectable()
export class SkillsService {
    constructor(private readonly prisma: PrismaService) {}

    async create(createSkillDto: CreateSkillDTO): Promise<SuccessResponse<Skill> | ErrorResponse> {
        const { name, level, category, icon, order, year } = createSkillDto;
        if (!name || !level || !category) {
            return {
                success: false,
                error: 'Missing required fields',
            };
        }
        try {
            const skill = await this.prisma.skill.create({
                data: {
                    name,
                    level,
                    category,
                    icon,
                    order,
                    year,
                },
            });

            return {
                success: true,
                data: skill,
                message: 'Skill created successfully',
            };
        } catch (error) {
            console.log(error);
            return {
                success: false,
                error: getErrorMessage(error),
            };
        }
    }

    async findAll(): Promise<SuccessResponse<Skill[]> | ErrorResponse> {
        try {
            const skills = await this.prisma.skill.findMany();

            if (!skills) {
                return {
                    success: false,
                    error: 'Skills not found',
                };
            }

            return {
                success: true,
                data: skills,
            };
        } catch (error) {
            console.log(error);
            return {
                success: false,
                error: getErrorMessage(error),
            };
        }
    }

    findOne(id: number) {
        return `This action returns a #${id} skill`;
    }

    async update(id: string, updateSkillDto: UpdateSkillDTO): Promise<SuccessResponse<Skill> | ErrorResponse> {
        const { name, level, category, icon, order } = updateSkillDto;

        if (!name && !level && !category && !icon && !order) {
            return {
                success: false,
                error: 'No data provided',
            };
        }

        try {
            const skill = await this.prisma.skill.update({
                where: {
                    id,
                },
                data: {
                    name,
                    level,
                    category,
                    icon,
                    order,
                },
            });

            return {
                success: true,
                data: skill,
                message: 'Skill updated successfully',
            };
        } catch (error) {
            console.log(error);
            return {
                success: false,
                error: getErrorMessage(error),
            };
        }
    }

    async remove(id: string): Promise<SuccessResponse<Skill> | ErrorResponse> {
        try {
            const skill = await this.prisma.skill.delete({
                where: {
                    id,
                },
            });

            return {
                success: true,
                data: skill,
                message: 'Skill deleted successfully',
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
