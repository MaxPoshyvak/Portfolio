'use client';

import { useState } from 'react';
import Link from 'next/link';
import { useTheme } from '@/hooks/useTheme';
import ThemeToggle from '@/components/ui/ThemeToggle';
import AdminSidebar, { AdminSection } from './AdminSidebar';
import { ToastProvider } from './ui/Toast';
import OverviewSection from './sections/OverviewSection';
import ProfileSection from './sections/ProfileSection';
import ProjectsSection from './sections/ProjectsSection';
import SkillsSection from './sections/SkillsSection';
import ContactsSection from './sections/ContactsSection';

const TITLES: Record<AdminSection, string> = {
    overview: 'Overview',
    profile: 'Profile',
    projects: 'Projects',
    skills: 'Skills',
    contacts: 'Contacts',
};

export default function AdminPanel() {
    const { theme, toggleTheme, mounted } = useTheme();
    const [section, setSection] = useState<AdminSection>('overview');
    const [sidebarOpen, setSidebarOpen] = useState(false);

    return (
        <ToastProvider>
            <div className="min-h-screen bg-slate-100 font-sans text-slate-900 dark:bg-slate-950 dark:text-slate-100">
                <div className="flex">
                    <aside className="sticky top-0 hidden h-screen w-64 shrink-0 border-r border-slate-200 bg-white dark:border-slate-800 dark:bg-slate-900 md:flex">
                        <AdminSidebar active={section} onChange={setSection} />
                    </aside>

                    {sidebarOpen && (
                        <div className="fixed inset-0 z-40 md:hidden">
                            <div
                                className="absolute inset-0 bg-slate-900/50"
                                onClick={() => setSidebarOpen(false)}
                            />
                            <aside className="absolute left-0 top-0 h-full w-64 border-r border-slate-200 bg-white dark:border-slate-800 dark:bg-slate-900">
                                <AdminSidebar
                                    active={section}
                                    onChange={(s) => {
                                        setSection(s);
                                        setSidebarOpen(false);
                                    }}
                                />
                            </aside>
                        </div>
                    )}

                    <div className="min-w-0 flex-1">
                        <header className="sticky top-0 z-30 flex items-center justify-between gap-4 border-b border-slate-200 bg-white/80 px-4 py-4 backdrop-blur dark:border-slate-800 dark:bg-slate-900/80 md:px-8">
                            <div className="flex items-center gap-3">
                                <button
                                    onClick={() => setSidebarOpen(true)}
                                    className="rounded-lg p-2 text-slate-600 dark:text-slate-300 md:hidden"
                                    aria-label="Open menu">
                                    ☰
                                </button>
                                <div>
                                    <p className="text-xs uppercase tracking-widest text-slate-400">Admin Panel</p>
                                    <h1 className="text-xl font-bold capitalize">{TITLES[section]}</h1>
                                </div>
                            </div>
                            <div className="flex items-center gap-3">
                                <Link
                                    href="/"
                                    className="hidden rounded-xl border border-slate-200 px-3 py-2 text-sm font-medium text-slate-600 transition-colors hover:bg-slate-100 dark:border-slate-700 dark:text-slate-300 dark:hover:bg-slate-800 sm:inline-block">
                                    View site
                                </Link>
                                {mounted && <ThemeToggle theme={theme} onToggle={toggleTheme} />}
                            </div>
                        </header>

                        <main className="mx-auto w-full max-w-5xl p-4 md:p-8">
                            {section === 'overview' && <OverviewSection onNavigate={setSection} />}
                            {section === 'profile' && <ProfileSection />}
                            {section === 'projects' && <ProjectsSection />}
                            {section === 'skills' && <SkillsSection />}
                            {section === 'contacts' && <ContactsSection />}
                        </main>
                    </div>
                </div>
            </div>
        </ToastProvider>
    );
}
