import { env } from '@/env';

export const apiClient = async <T>(endpoint: string, options: RequestInit = {}): Promise<T> => {
    const headers = {
        'Content-Type': 'application/json',
        ...options.headers,
    };

    const response = await fetch(`${env.NEXT_PUBLIC_API_URL}${endpoint}`, {
        ...options,
        headers,
        credentials: 'include',
    });

    if (!response.ok) {
        if (response.status === 401) {
            window.location.href = '/login';
        }
        throw new Error(`API Error ${response.status}: ${response.statusText}`);
    }

    return response.json();
};
