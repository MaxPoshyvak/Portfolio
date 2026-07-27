import { apiClient } from '@/lib/api-client';
import { Profile } from '@my-app/database';

export class HeroService {
    static async getProfileData(): Promise<Profile> {
        const response = await apiClient<Profile>('/profile');
        return response.data;
    }

    static async askAI(question: string): Promise<string> {
        const response = await apiClient<string>('/profile/ai', {
            method: 'POST',
            body: JSON.stringify({ question }),
        });
        return response.data;
    }
}
