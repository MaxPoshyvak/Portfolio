import { checkAdminAction } from '@/features/admin/api/admin.action';
import { cookies } from 'next/headers';
import { redirect } from 'next/navigation';
import AdminPanel from '@/features/admin/components/AdminPanel';

export default async function AdminPage() {
    const cookieStore = await cookies();
    const token = cookieStore.get('token')?.value;

    if (!token) {
        redirect('/');
    }

    const verifyRes = await checkAdminAction();

    if (!verifyRes.success || !verifyRes.data?.isAdmin) {
        redirect('/login');
    }

    return <AdminPanel />;
}
