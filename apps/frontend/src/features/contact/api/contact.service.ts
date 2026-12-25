import { apiClient } from '@/lib/api-client';
import { ContactDTO, ErrorResponse, SuccessResponse } from '@my-app/types';

export class ContactService {
    static async sendContact(data: ContactDTO): Promise<SuccessResponse<null> | ErrorResponse> {
        return apiClient<null>('/contact', {
            method: 'POST',
            body: JSON.stringify(data),
        });
    }
}
