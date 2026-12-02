import { ContactMessage } from '@my-app/database';
import { ErrorResponse, SuccessResponse } from '@my-app/types';
import { ContactDTO } from '@my-app/types/dist/api';
import { getErrorMessage } from '@my-app/types/dist/helpers';
import { Injectable } from '@nestjs/common';
import { PrismaService } from 'src/modules/prisma/prisma.service';
import { z } from 'zod';

const contactSchema = z.object({
    name: z.string().trim().min(2, 'Name must be at least 2 characters').max(100, 'Name is too long'),
    email: z.string().trim().email('Please provide a valid email address').max(255, 'Email is too long'),
    message: z.string().trim().min(5, 'Message must be at least 5 characters').max(3000, 'Message is too long'),
});

@Injectable()
export class ContactService {
    constructor(private readonly prisma: PrismaService) {}

    async sendContact(contactDto: ContactDTO): Promise<SuccessResponse<ContactMessage> | ErrorResponse> {
        const parsed = contactSchema.safeParse(contactDto);
        if (!parsed.success) {
            const firstIssue = parsed.error.issues[0]?.message || 'Invalid contact form data';
            return {
                success: false,
                error: firstIssue,
            };
        }

        const { name, email, message } = parsed.data;

        try {
            const contactMessage = await this.prisma.contactMessage.create({
                data: {
                    name,
                    email,
                    message,
                },
            });
            return {
                success: true,
                data: contactMessage,
                message: 'Message sent successfully',
            };
        } catch (error) {
            console.log(error);
            return {
                success: false,
                error: getErrorMessage(error),
            };
        }
    }

    async findAll(): Promise<SuccessResponse<ContactMessage[]> | ErrorResponse> {
        try {
            const messages = await this.prisma.contactMessage.findMany({
                orderBy: { createdAt: 'desc' },
            });
            return {
                success: true,
                data: messages,
            };
        } catch (error) {
            console.log(error);
            return {
                success: false,
                error: getErrorMessage(error),
            };
        }
    }

    async remove(id: string): Promise<SuccessResponse<ContactMessage> | ErrorResponse> {
        try {
            const deleted = await this.prisma.contactMessage.delete({
                where: { id },
            });
            return {
                success: true,
                data: deleted,
                message: 'Message deleted successfully',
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
