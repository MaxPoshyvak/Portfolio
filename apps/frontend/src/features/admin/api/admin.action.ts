'use server';

import { apiClient } from '@/lib/api-client';
import { AuthResponse, ErrorResponse, getErrorMessage, LoginDTO, SuccessResponse } from '@my-app/types';
import { cookies } from 'next/headers';
import { redirect } from 'next/navigation';

export async function loginAdminAction(loginDto: LoginDTO): Promise<SuccessResponse<AuthResponse> | ErrorResponse> {
    const response = await apiClient<AuthResponse>('/auth/login', {
        method: 'POST',
        body: JSON.stringify(loginDto),
    });

    const data = response.data;

    (await cookies()).set({
        name: 'token',
        value: data.token,
        httpOnly: true,
        secure: process.env.NODE_ENV === 'production',
        sameSite: 'lax',
        path: '/',
        maxAge: 60 * 60 * 24,
    });

    return {
        success: true,
        data: data,
    };
}

export async function checkAdminAction(): Promise<SuccessResponse<{ isAdmin: boolean }> | ErrorResponse> {
    try {
        const cookieStore = await cookies();
        const token = cookieStore.get('token')?.value;

        const response = await apiClient<{ isAdmin: boolean }>('/auth/check-admin', {
            headers: {
                Authorization: token ? `Bearer ${token}` : '',
            },
        });

        return response;
    } catch (error: unknown) {
        return {
            success: false,
            error: getErrorMessage(error) || 'Неавторизовано',
        };
    }
}
