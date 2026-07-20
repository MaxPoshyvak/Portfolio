import { apiClient } from '@/lib/api-client';
import { Profile } from '@my-app/database';

export class HeroService {
    static async getProfileData(): Promise<Profile> {
        const response = await apiClient<Profile>('/profile');
        return response.data;
    }
}
