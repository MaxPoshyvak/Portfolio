import { Body, Controller, Get, Patch, Post, UseGuards } from '@nestjs/common';
import { ProfileService } from './profile.service';
import { ErrorResponse, SuccessResponse } from '@my-app/types/dist/common';
import { Profile } from '@my-app/database';
import { Roles } from 'src/common/decorators/roles.decorator';
import { Role, UpdateProfileDTO, UpdateSkillDTO } from '@my-app/types';
import { RolesGuard } from 'src/common/guards/roles.guard';
import { JwtAuthGuard } from 'src/common/guards/jwtauth.guard';
import { ThrottlerGuard } from '@nestjs/throttler';

@Controller('profile')
export class ProfileController {
    constructor(private readonly profileService: ProfileService) {}

    @Get()
    getProfile(): Promise<SuccessResponse<Profile> | ErrorResponse> {
        return this.profileService.getProfile();
    }

    @UseGuards(ThrottlerGuard)
    @Post('ai')
    askAI(@Body() questionBody: { question: string }): Promise<SuccessResponse<string> | ErrorResponse> {
        return this.profileService.askAI(questionBody);
    }

    @Patch()
    @Roles(Role.ADMIN)
    @UseGuards(JwtAuthGuard, RolesGuard)
    updateProfile(@Body() updateProfileDto: UpdateProfileDTO): Promise<SuccessResponse<Profile> | ErrorResponse> {
        return this.profileService.updateProfile(updateProfileDto);
    }
}
