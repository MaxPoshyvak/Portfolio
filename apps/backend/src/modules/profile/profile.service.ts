import { Injectable } from '@nestjs/common';
import { PrismaService } from 'src/modules/prisma/prisma.service';
import type { Profile } from '@my-app/database';
import { ErrorResponse, getErrorMessage, SuccessResponse, UpdateProfileDTO } from '@my-app/types';

@Injectable()
export class ProfileService {
    constructor(private readonly prisma: PrismaService) {}

    async getProfile(): Promise<SuccessResponse<Profile> | ErrorResponse> {
        try {
            const profile = await this.prisma.profile.findUnique({
                where: {
                    id: '1',
                },
            });
            if (!profile) {
                return {
                    success: false,
                    error: 'Sorry, profile not available at the moment. Please try again later.',
                };
            }

            return {
                success: true,
                data: profile,
            };
        } catch (error) {
            console.log(error);
            return {
                success: false,
                error: getErrorMessage(error),
            };
        }
    }

    async updateProfile(updateProfileDto: UpdateProfileDTO): Promise<SuccessResponse<Profile> | ErrorResponse> {
        const { fullName, bio, photoUrl } = updateProfileDto;

        if (!fullName && !bio && !photoUrl) {
            return {
                success: false,
                error: 'No data provided',
            };
        }

        try {
            const profile = await this.prisma.profile.update({
                where: {
                    id: '1',
                },
                data: {
                    fullName,
                    bio,
                    photoUrl,
                },
            });

            return {
                success: true,
                data: profile,
                message: 'Profile updated successfully',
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
