'use client';

import { motion, Variants } from 'framer-motion';
import { FolderGit2, Sparkles, Mail, ArrowUpRight, ShieldCheck, User } from 'lucide-react';
import SectionHeading from '../ui/SectionHeading';
import { useGetProjects } from '@/features/projects/hooks/useProjects';
import { useGetSkills } from '@/features/skills/hooks/useSkills';
import { useGetProfileData } from '@/features/hero/hooks/useHero';
import { useGetContactMessages } from '@/features/admin/hooks/useAdmin';
import type { AdminSection } from '../AdminSidebar.types';

const container: Variants = {
    hidden: {},
    show: { transition: { staggerChildren: 0.08 } },
};

const item: Variants = {
    hidden: { opacity: 0, y: 18 },
    show: { opacity: 1, y: 0, transition: { duration: 0.4, ease: 'easeOut' } },
};

const float: Variants = {
    animate: { y: [0, -8, 0], transition: { duration: 6, repeat: Infinity, ease: 'easeInOut' } },
};

export default function OverviewSection({ onNavigate }: { onNavigate: (s: AdminSection) => void }) {
    const { data: projects } = useGetProjects();
    const { data: skills } = useGetSkills();
    const { data: profile } = useGetProfileData();
    const { data: messages } = useGetContactMessages();

    const stats = [
        {
            label: 'Projects',
            value: projects?.length ?? '—',
            icon: FolderGit2,
            gradient: 'from-indigo-500 to-purple-500',
        },
        { label: 'Skills', value: skills?.length ?? '—', icon: Sparkles, gradient: 'from-purple-500 to-pink-500' },
        { label: 'Inbox', value: messages?.length ?? '—', icon: Mail, gradient: 'from-sky-500 to-indigo-500' },
        { label: 'Profile', value: profile?.fullName ? 'Set' : '—', icon: User, gradient: 'from-pink-500 to-rose-500' },
    ];

    const quickActions = [
        {
            id: 'projects' as AdminSection,
            label: 'Manage Projects',
            desc: 'Sync & edit repositories',
            icon: FolderGit2,
        },
        { id: 'skills' as AdminSection, label: 'Manage Skills', desc: 'Add or update technologies', icon: Sparkles },
        { id: 'contacts' as AdminSection, label: 'Contact Inbox', desc: 'Read incoming messages', icon: Mail },
    ];

    return (
        <div className="space-y-6">
            <SectionHeading
                title="Dashboard"
                badge="Admin panel"
                subtitle="Manage the content that powers your public portfolio."
            />

            <motion.div variants={container} initial="hidden" animate="show" className="grid grid-cols-1 gap-6">
                {/* Welcome hero */}
                <motion.div
                    variants={item}
                    className="relative overflow-hidden rounded-3xl bg-gradient-to-r from-indigo-500 via-purple-500 to-pink-500 p-8 text-white shadow-xl">
                    <motion.div variants={float} animate="animate" className="absolute -right-6 -top-6 opacity-20">
                        <ShieldCheck className="h-40 w-40" />
                    </motion.div>
                    <div className="relative">
                        <p className="text-sm font-semibold uppercase tracking-widest text-white/70">Welcome back</p>
                        <h2 className="mt-2 text-3xl font-extrabold sm:text-4xl">Let’s keep your portfolio sharp.</h2>
                        <p className="mt-3 max-w-xl text-white/80">
                            Jump into any section to update projects, fine-tune your skills, or review messages — every
                            change goes live instantly.
                        </p>
                    </div>
                </motion.div>

                {/* Stats */}
                <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
                    {stats.map((stat) => {
                        const Icon = stat.icon;
                        return (
                            <motion.div
                                key={stat.label}
                                variants={item}
                                className="rounded-3xl border border-slate-200/50 bg-white/60 p-6 shadow-xl backdrop-blur-xl dark:border-slate-800/50 dark:bg-slate-900/60">
                                <div
                                    className={`mb-4 flex h-12 w-12 items-center justify-center rounded-2xl bg-gradient-to-tr ${stat.gradient} text-white shadow-md`}>
                                    <Icon className="h-6 w-6" />
                                </div>
                                <p className="text-sm font-medium text-slate-500 dark:text-slate-400">{stat.label}</p>
                                <p className="mt-1 text-3xl font-extrabold text-slate-900 dark:text-white">
                                    {stat.value}
                                </p>
                            </motion.div>
                        );
                    })}
                </div>

                {/* Quick actions */}
                <div className="grid grid-cols-1 gap-6 sm:grid-cols-3">
                    {quickActions.map((action) => {
                        const Icon = action.icon;
                        return (
                            <motion.button
                                data-magnetic="true"
                                key={action.id}
                                variants={item}
                                onClick={() => onNavigate(action.id)}
                                className="group flex items-center justify-between rounded-3xl border border-slate-200/50 bg-white/60 p-6 text-left shadow-xl backdrop-blur-xl transition-all hover:-translate-y-1 hover:shadow-2xl dark:border-slate-800/50 dark:bg-slate-900/60">
                                <div className="flex items-center gap-3">
                                    <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-slate-900 text-white dark:bg-white dark:text-slate-900">
                                        <Icon className="h-5 w-5" />
                                    </div>
                                    <div>
                                        <p className="font-semibold text-slate-900 dark:text-white">{action.label}</p>
                                        <p className="text-xs text-slate-500 dark:text-slate-400">{action.desc}</p>
                                    </div>
                                </div>
                                <ArrowUpRight className="h-5 w-5 text-slate-400 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                            </motion.button>
                        );
                    })}
                </div>
            </motion.div>
        </div>
    );
}
