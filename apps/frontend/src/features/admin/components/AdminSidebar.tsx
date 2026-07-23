'use client';

import Link from 'next/link';

export type AdminSection = 'overview' | 'profile' | 'projects' | 'skills' | 'contacts';

const NAV: { id: AdminSection; label: string; icon: string }[] = [
    { id: 'overview', label: 'Overview', icon: '📊' },
    { id: 'profile', label: 'Profile', icon: '👤' },
    { id: 'projects', label: 'Projects', icon: '🗂️' },
    { id: 'skills', label: 'Skills', icon: '🛠️' },
    { id: 'contacts', label: 'Contacts', icon: '✉️' },
];

export default function AdminSidebar({
    active,
    onChange,
}: {
    active: AdminSection;
    onChange: (section: AdminSection) => void;
}) {
    return (
        <div className="flex h-full flex-col p-4">
            <Link
                href="/admin"
                className="mb-6 flex items-center gap-2 px-2 text-xl font-bold tracking-tight">
                <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-gradient-to-br from-indigo-500 to-purple-600 font-black text-white shadow-lg shadow-indigo-500/20">
                    A
                </span>
                <span>
                    Admin<span className="text-indigo-500">.</span>
                </span>
            </Link>

            <nav className="flex flex-1 flex-col gap-1">
                {NAV.map((item) => {
                    const isActive = active === item.id;
                    return (
                        <button
                            key={item.id}
                            onClick={() => onChange(item.id)}
                            className={`flex items-center gap-3 rounded-xl px-3 py-2.5 text-left text-sm font-medium transition-colors ${
                                isActive
                                    ? 'bg-indigo-600 text-white shadow-md shadow-indigo-500/20'
                                    : 'text-slate-600 hover:bg-slate-100 dark:text-slate-300 dark:hover:bg-slate-800'
                            }`}>
                            <span className="text-lg leading-none">{item.icon}</span>
                            {item.label}
                        </button>
                    );
                })}
            </nav>

            <Link
                href="/"
                className="mt-4 rounded-xl border border-slate-200 px-3 py-2.5 text-center text-sm font-medium text-slate-600 transition-colors hover:bg-slate-100 dark:border-slate-800 dark:text-slate-300 dark:hover:bg-slate-800">
                ← Back to site
            </Link>
        </div>
    );
}
