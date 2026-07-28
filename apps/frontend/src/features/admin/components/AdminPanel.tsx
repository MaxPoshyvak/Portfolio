'use client';

import { useState } from 'react';
import Link from 'next/link';
import { motion, AnimatePresence, Variants } from 'framer-motion';
import { ExternalLink, Menu } from 'lucide-react';
import { useTheme } from '@/hooks/useTheme';
import ThemeToggle from '@/components/ui/ThemeToggle';
import BackgroundBlobs from '@/components/ui/BackgroundBlobs';
import AdminSidebar, { AdminSection } from './AdminSidebar';
import { ToastProvider } from './ui/Toast';
import OverviewSection from './sections/OverviewSection';
import ProfileSection from './sections/ProfileSection';
import ProjectsSection from './sections/ProjectsSection';
import SkillsSection from './sections/SkillsSection';
import ContactsSection from './sections/ContactsSection';

const TITLES: Record<AdminSection, string> = {
    overview: 'Dashboard',
    profile: 'Profile',
    projects: 'Projects',
    skills: 'Skills',
    contacts: 'Contacts',
};

const sectionVariants: Variants = {
    initial: { opacity: 0, y: 14 },
    animate: { opacity: 1, y: 0 },
    exit: { opacity: 0, y: -14 },
};

function renderSection(section: AdminSection, onNavigate: (s: AdminSection) => void) {
    switch (section) {
        case 'overview':
            return <OverviewSection onNavigate={onNavigate} />;
        case 'profile':
            return <ProfileSection />;
        case 'projects':
            return <ProjectsSection />;
        case 'skills':
            return <SkillsSection />;
        case 'contacts':
            return <ContactsSection />;
        default:
            return null;
    }
}

export default function AdminPanel() {
    const { mounted } = useTheme();
    const [section, setSection] = useState<AdminSection>('overview');
    const [sidebarOpen, setSidebarOpen] = useState(false);

    return (
        <ToastProvider>
            <div className="relative min-h-screen overflow-x-clip bg-slate-50 font-sans text-slate-900 dark:bg-slate-950 dark:text-slate-100">
                <BackgroundBlobs />

                <div className="relative z-10 flex">
                    <aside className="sticky top-0 flex max-md:hidden h-screen w-64 shrink-0 flex-col border-r border-slate-200/70 bg-white/70 backdrop-blur-xl dark:border-slate-800/70 dark:bg-slate-900/70">
                        <AdminSidebar active={section} onChange={setSection} />
                    </aside>

                    <AnimatePresence>
                        {sidebarOpen && (
                            <motion.div
                                key="mobile-sidebar"
                                className="fixed inset-0 z-40 md:hidden"
                                initial={{ opacity: 0 }}
                                animate={{ opacity: 1 }}
                                exit={{ opacity: 0 }}>
                                <div
                                    className="absolute inset-0 bg-slate-900/50"
                                    onClick={() => setSidebarOpen(false)}
                                />
                                <motion.aside
                                    className="absolute left-0 top-0 h-full w-64 border-r border-slate-200/70 bg-white/95 backdrop-blur-xl dark:border-slate-800/70 dark:bg-slate-900/95"
                                    initial={{ x: '-100%' }}
                                    animate={{ x: 0 }}
                                    exit={{ x: '-100%' }}
                                    transition={{ type: 'spring', stiffness: 380, damping: 36 }}>
                                    <AdminSidebar
                                        active={section}
                                        onChange={(s) => {
                                            setSection(s);
                                            setSidebarOpen(false);
                                        }}
                                    />
                                </motion.aside>
                            </motion.div>
                        )}
                    </AnimatePresence>

                    <div className="min-w-0 flex-1">
                        <header className="sticky top-0 z-30 flex items-center justify-between gap-4 border-b border-slate-200/70 bg-white/70 px-4 py-4 backdrop-blur-xl dark:border-slate-800/70 dark:bg-slate-900/70 md:px-8">
                            <div className="flex items-center gap-3">
                                <button
                                    onClick={() => setSidebarOpen(true)}
                                    className="rounded-lg p-2 text-slate-600 transition-colors hover:bg-slate-100 dark:text-slate-300 dark:hover:bg-slate-800 md:hidden"
                                    aria-label="Open menu">
                                    <Menu className="h-5 w-5" />
                                </button>
                                <div>
                                    <p className="text-xs uppercase tracking-widest text-slate-400">Admin Panel</p>
                                    <h1 className="text-xl font-bold capitalize">{TITLES[section]}</h1>
                                </div>
                            </div>

                            <Link
                                data-magnetic="true"
                                href="/"
                                target="_blank"
                                className="inline-flex items-center gap-2 rounded-xl border border-slate-200 px-3 py-2 text-sm font-medium text-slate-600 transition-colors hover:bg-slate-100 dark:border-slate-700 dark:text-slate-300 dark:hover:bg-slate-800">
                                <ExternalLink className="h-4 w-4" />
                                View site
                            </Link>
                            {mounted && <ThemeToggle />}
                        </header>

                        <main className="mx-auto w-full max-w-6xl p-4 md:p-8">
                            <AnimatePresence mode="wait">
                                <motion.div
                                    key={section}
                                    variants={sectionVariants}
                                    initial="initial"
                                    animate="animate"
                                    exit="exit"
                                    transition={{ duration: 0.3, ease: 'easeOut' }}>
                                    {renderSection(section, setSection)}
                                </motion.div>
                            </AnimatePresence>
                        </main>
                    </div>
                </div>
            </div>
        </ToastProvider>
    );
}
