'use client';

import Link from 'next/link';
import { LayoutDashboard, User, FolderGit2, Sparkles, Mail } from 'lucide-react';
import { PaperBoat, WavyLine } from '@/features/river/components/icons';
import type { AdminSection } from './AdminSidebar.types';
import { useGetContactMessages } from '@/features/admin/hooks/useAdmin';

export type { AdminSection } from './AdminSidebar.types';

const NAV: { id: AdminSection; label: string; icon: typeof LayoutDashboard }[] = [
    { id: 'overview', label: 'Dashboard', icon: LayoutDashboard },
    { id: 'profile', label: 'Profile', icon: User },
    { id: 'projects', label: 'Projects', icon: FolderGit2 },
    { id: 'skills', label: 'Skills', icon: Sparkles },
    { id: 'contacts', label: 'Contacts', icon: Mail },
];

export default function AdminSidebar({
    active,
    onChange,
}: {
    active: AdminSection;
    onChange: (section: AdminSection) => void;
}) {
    const { data: messages } = useGetContactMessages();
    const inboxCount = messages?.length ?? 0;

    return (
        <div className="flex h-full w-full flex-col p-5">
            <Link href="/admin" className="mb-8 px-3 text-lg font-semibold tracking-tight">
                Max Poshyvak
            </Link>

            <nav className="flex flex-1 flex-col gap-1">
                {NAV.map((item) => {
                    const Icon = item.icon;
                    const isActive = active === item.id;
                    return (
                        <button
                            key={item.id}
                            onClick={() => onChange(item.id)}
                            aria-current={isActive ? 'page' : undefined}
                            className={`flex cursor-pointer items-center gap-3 rounded-md px-3 py-2.5 text-left transition-colors ${
                                isActive
                                    ? 'font-semibold text-slate-900 dark:text-white'
                                    : 'text-slate-600 hover:text-slate-900 dark:text-slate-400 dark:hover:text-white'
                            }`}>
                            <Icon className="h-[18px] w-[18px]" />
                            <span className="flex-1">
                                <span className="admin-link">
                                    {item.label}
                                    <WavyLine />
                                </span>
                            </span>
                            {item.id === 'contacts' && inboxCount > 0 && (
                                <span className="rounded-full bg-indigo-500 px-2 py-0.5 text-xs font-semibold text-slate-950">
                                    {inboxCount}
                                </span>
                            )}
                        </button>
                    );
                })}
            </nav>

            <div className="admin-boat" aria-hidden="true">
                <PaperBoat />
                <WavyLine />
            </div>
        </div>
    );
}
