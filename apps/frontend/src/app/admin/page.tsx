'use server';

import { checkAdminAction } from '@/features/admin/api/admin.action';
import { cookies } from 'next/headers';
import { redirect } from 'next/navigation';

export default async function AdminPage() {
    const cookieStore = cookies();
    const token = (await cookieStore).get('token')?.value;

    if (!token) {
        redirect('/');
    }

    const verifyRes = await checkAdminAction();

    if (!verifyRes.success || !verifyRes.data?.isAdmin) {
        redirect('/login');
    }

    return (
        <div>
            <h1>Секретна Адмінка</h1>
            {/* Твій UI */}
        </div>
    );
}
