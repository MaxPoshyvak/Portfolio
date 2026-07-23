'use client';

import AdminCard from '../ui/AdminCard';
import { useGetProjects } from '@/features/projects/hooks/useProjects';
import { useGetSkills } from '@/features/skills/hooks/useSkills';
import { useGetProfileData } from '@/features/hero/hooks/useHero';
import { useSyncProjects } from '../../hooks/useAdmin';
import { useToast } from '../ui/Toast';
import type { AdminSection } from '../AdminSidebar';

export default function OverviewSection({ onNavigate }: { onNavigate: (s: AdminSection) => void }) {
    const { data: projects } = useGetProjects();
    const { data: skills } = useGetSkills();
    const { data: profile } = useGetProfileData();
    const sync = useSyncProjects();
    const { notify } = useToast();

    const handleSync = async () => {
        try {
            const res = await sync.mutateAsync();
            if ('data' in res && res.data) {
                const { created, updated, skipped } = res.data;
                notify(`Synced — ${created} created, ${updated} updated, ${skipped} skipped`, 'success');
            } else {
                notify('Sync finished but returned no data', 'info');
            }
        } catch (err) {
            notify(err instanceof Error ? err.message : 'Sync failed', 'error');
        }
    };

    const stats = [
        { label: 'Projects', value: projects?.length ?? '—', onClick: () => onNavigate('projects') },
        { label: 'Skills', value: skills?.length ?? '—', onClick: () => onNavigate('skills') },
        { label: 'Profile', value: profile?.fullName ? 'Set' : '—', onClick: () => onNavigate('profile') },
    ];

    return (
        <div className="space-y-6">
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
                {stats.map((s) => (
                    <button key={s.label} onClick={s.onClick} className="text-left">
                        <AdminCard className="transition-colors hover:border-indigo-400 dark:hover:border-indigo-500">
                            <p className="text-sm font-medium text-slate-500 dark:text-slate-400">{s.label}</p>
                            <p className="mt-2 text-3xl font-extrabold text-slate-900 dark:text-white">{s.value}</p>
                        </AdminCard>
                    </button>
                ))}
            </div>

            <AdminCard
                title="Quick actions"
                description="Manage the data that powers your public portfolio."
                action={
                    <button
                        onClick={handleSync}
                        disabled={sync.isPending}
                        className="rounded-xl bg-indigo-600 px-4 py-2 text-sm font-semibold text-white shadow-md shadow-indigo-500/20 transition-colors hover:bg-indigo-500 disabled:opacity-60">
                        {sync.isPending ? 'Syncing…' : 'Sync projects from GitHub'}
                    </button>
                }>
                <p className="text-sm text-slate-500 dark:text-slate-400">
                    Pull the latest repositories from your connected GitHub account. Existing projects are matched by
                    their GitHub id and updated in place.
                </p>
            </AdminCard>
        </div>
    );
}
