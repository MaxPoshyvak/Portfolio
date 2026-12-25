import type { Metadata } from 'next';
import { checkAdminAction } from '@/features/admin/api/admin.action';
import { cookies } from 'next/headers';
import { redirect } from 'next/navigation';
import AdminPanel from '@/features/admin/components/AdminPanel';

export const metadata: Metadata = { title: 'Admin, Max Poshyvak', robots: { index: false, follow: false } };

export default async function AdminPage() {
    const cookieStore = await cookies();
    const token = cookieStore.get('token')?.value;

    if (!token) {
        redirect('/?login');
    }

    const verifyRes = await checkAdminAction();

    if (!verifyRes.success || !verifyRes.data?.isAdmin) {
        redirect('/?login');
    }

    return <AdminPanel />;
}
