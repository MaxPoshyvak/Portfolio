import { ContactMessage } from '@my-app/database';
import { ErrorResponse, SuccessResponse } from '@my-app/types';
import { ContactDTO } from '@my-app/types/dist/api';
import { getErrorMessage } from '@my-app/types/dist/helpers';
import { Injectable } from '@nestjs/common';
import { PrismaService } from 'src/modules/prisma/prisma.service';

@Injectable()
export class ContactService {
    constructor(private readonly prisma: PrismaService) {}

    async sendContact(contactDto: ContactDTO): Promise<SuccessResponse<ContactMessage> | ErrorResponse> {
        const { name, email, message } = contactDto;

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
}
