'use client';

import SectionHeading from '../ui/SectionHeading';
import { useGetProjectsAdmin, useGetContactMessages } from '@/features/admin/hooks/useAdmin';
import { useGetSkills } from '@/features/skills/hooks/useSkills';
import { useGetProfileData } from '@/features/hero/hooks/useHero';
import type { AdminSection } from '../AdminSidebar.types';

export default function OverviewSection({ onNavigate }: { onNavigate: (s: AdminSection) => void }) {
    const { data: projects } = useGetProjectsAdmin();
    const { data: skills } = useGetSkills();
    const { data: profile } = useGetProfileData();
    const { data: messages } = useGetContactMessages();
    const visible = projects?.filter((project) => project.turnOn).length;

    const tiles: { id: AdminSection; label: string; value: string | number; note: string }[] = [
        {
            id: 'projects',
            label: 'Projects',
            value: projects?.length ?? '…',
            note: visible === undefined ? 'Loading' : `${visible} visible on the site`,
        },
        { id: 'skills', label: 'Skills', value: skills?.length ?? '…', note: 'Shown on the lanterns' },
        { id: 'contacts', label: 'Messages', value: messages?.length ?? '…', note: 'Sent from the contact form' },
        { id: 'profile', label: 'Profile', value: profile?.fullName ?? '…', note: 'Name, bio and photo' },
    ];

    return (
        <div>
            <SectionHeading
                title="Dashboard"
                subtitle="Everything you change here appears on the site in about a minute."
            />

            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                {tiles.map((tile) => (
                    <button
                        key={tile.id}
                        onClick={() => onNavigate(tile.id)}
                        className="cursor-pointer rounded-lg border border-slate-200 bg-white p-6 text-left transition-colors hover:border-slate-400 dark:border-slate-800 dark:bg-slate-900 dark:hover:border-slate-500">
                        <span className="block text-lg">{tile.label}</span>
                        <span className="mt-6 block text-5xl leading-none font-semibold tracking-[-0.04em]">
                            {tile.value}
                        </span>
                        <span className="mt-3 block text-sm text-slate-600 dark:text-slate-400">{tile.note}</span>
                    </button>
                ))}
            </div>
        </div>
    );
}
