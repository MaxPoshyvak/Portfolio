'use client';

import Link from 'next/link';
import { LayoutDashboard, User, FolderGit2, Sparkles, Mail } from 'lucide-react';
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
            <Link href="/admin" className="mb-8 flex items-center gap-2 px-1 text-xl font-bold tracking-tight">
                <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-gradient-to-br from-indigo-500 to-purple-600 font-black text-white shadow-lg shadow-indigo-500/20">
                    A
                </span>
                <span>
                    Admin<span className="text-indigo-500">.</span>
                </span>
            </Link>

            <nav className="flex flex-1 flex-col gap-1">
                {NAV.map((item) => {
                    const Icon = item.icon;
                    const isActive = active === item.id;
                    return (
                        <button
                            data-magnetic="true"
                            key={item.id}
                            onClick={() => onChange(item.id)}
                            className={`flex items-center gap-3 rounded-xl px-3 py-2.5 text-left text-sm font-medium transition-colors ${
                                isActive
                                    ? 'bg-indigo-600 text-white shadow-md shadow-indigo-500/20'
                                    : 'text-slate-600 hover:bg-slate-100 dark:text-slate-300 dark:hover:bg-slate-800'
                            }`}>
                            <Icon className="h-[18px] w-[18px]" />
                            <span className="flex-1">{item.label}</span>
                            {item.id === 'contacts' && inboxCount > 0 && (
                                <span
                                    className={`rounded-full px-2 py-0.5 text-[11px] font-bold ${
                                        isActive
                                            ? 'bg-white/20 text-white'
                                            : 'bg-indigo-100 text-indigo-700 dark:bg-indigo-500/20 dark:text-indigo-300'
                                    }`}>
                                    {inboxCount}
                                </span>
                            )}
                        </button>
                    );
                })}
            </nav>

            <div className="border-t border-slate-200/70 pt-4 text-xs text-slate-400 dark:border-slate-800/70">
                Portfolio · Admin v1.0
            </div>
        </div>
    );
}
