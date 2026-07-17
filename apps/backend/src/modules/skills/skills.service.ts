import { Injectable } from '@nestjs/common';
import { CreateSkillDto } from './dto/create-skill.dto';
import { UpdateSkillDto } from './dto/update-skill.dto';
import { PrismaService } from 'src/modules/prisma/prisma.service';
import { ErrorResponse, getErrorMessage, SuccessResponse } from '@my-app/types';
import { Skill } from '@my-app/database';

@Injectable()
export class SkillsService {
    constructor(private readonly prisma: PrismaService) {}

    create(createSkillDto: CreateSkillDto) {
        return 'This action adds a new skill';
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

    update(id: number, updateSkillDto: UpdateSkillDto) {
        return `This action updates a #${id} skill`;
    }

    remove(id: number) {
        return `This action removes a #${id} skill`;
    }
}
