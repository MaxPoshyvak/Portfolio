import { apiClient } from '@/lib/api-client';
import { ContactMessage } from '@my-app/database';
import { ContactDTO, ErrorResponse, SuccessResponse } from '@my-app/types';

export class ContactService {
    static async sendContact(data: ContactDTO): Promise<SuccessResponse<ContactMessage> | ErrorResponse> {
        return apiClient<ContactMessage>('/contact', {
            method: 'POST',
            body: JSON.stringify(data),
        });
    }
}
