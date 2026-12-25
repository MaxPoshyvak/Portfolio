import { Injectable } from '@nestjs/common';
import { PrismaService } from 'src/modules/prisma/prisma.service';
import type { Profile } from '@my-app/database';
import { ErrorResponse, getErrorMessage, SuccessResponse, UpdateProfileDTO } from '@my-app/types';
import { askAI } from 'src/common/ai/aiQuestions';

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

    async askAI(questionBody: { question: string }): Promise<SuccessResponse<string> | ErrorResponse> {
        const { question } = questionBody;
        if (!question) {
            return {
                success: false,
                error: 'No question provided',
            };
        }
        const questionLength = question.length;
        if (questionLength > 1000) {
            return {
                success: false,
                error: 'Question is too long',
            };
        }
        try {
            const aiResponse = await askAI(question);
            if (aiResponse) {
                return {
                    success: true,
                    data: aiResponse,
                };
            }
            return {
                success: false,
                error: 'Sorry, something went wrong. Please try again later.',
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
        const { fullName, fullNameUk, bio, bioUk, photoUrl } = updateProfileDto;

        if ([fullName, fullNameUk, bio, bioUk, photoUrl].every((value) => value === undefined)) {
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
                    fullNameUk,
                    bio,
                    bioUk,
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
