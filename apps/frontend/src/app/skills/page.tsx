'use client';

import { useMemo, useState } from 'react';
import Header from '@/components/shared/Header';
import BackgroundBlobs from '@/components/ui/BackgroundBlobs';
import Reveal from '@/components/ui/Reveal';
import PageTransition from '@/components/ui/PageTransition';
import { useGetSkills } from '@/features/skills/hooks/useSkills';
import CategoryFilter, { FilterValue } from '@/features/skills/components/CategoryFilter';
import SkillsGrid from '@/features/skills/components/SkillsGrid';
import SkillsSection from '@/features/skills/components/SkillsSection';
import SkillsShowcase from '@/features/skills/components/showcase/SkillsShowcase';
import { SKILL_CATEGORIES } from '@/features/skills/components/categories';

export default function SkillsPage() {
    const { data: skills, isLoading, isError, error } = useGetSkills();
    const [filter, setFilter] = useState<FilterValue>('all');

    const counts = useMemo(() => {
        const base: Record<FilterValue, number> = {
            all: skills?.length ?? 0,
            frontend: 0,
            backend: 0,
            db: 0,
            tools: 0,
        };
        skills?.forEach((s) => {
            if (SKILL_CATEGORIES.includes(s.category as never)) {
                base[s.category as FilterValue] += 1;
            }
        });
        return base;
    }, [skills]);

    const filtered = useMemo(() => {
        if (!skills) return [];
        if (filter === 'all') return skills;
        return skills.filter((s) => s.category === filter);
    }, [skills, filter]);

    const hasShowcase = Boolean(skills && skills.length > 0);

    return (
        <div className="relative min-h-screen overflow-x-clip bg-slate-50 text-slate-900 dark:bg-slate-950 dark:text-slate-50 font-sans transition-colors duration-300">
            <Header />
            <BackgroundBlobs />

                <main className="relative z-10 max-w-7xl mx-auto px-6 pt-10 pb-24">
                    {/* Heading */}
                    <Reveal direction="up" className="text-center mb-12">
                        <span className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/60 dark:bg-slate-900/60 border border-slate-200/50 dark:border-slate-700/50 backdrop-blur-md mb-6 shadow-sm">
                            <span className="relative flex h-2 w-2">
                                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
                                <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500"></span>
                            </span>
                            <span className="text-xs font-semibold text-slate-700 dark:text-slate-300 uppercase tracking-wider">
                                {skills ? `${skills.length} skills` : 'Toolbox'}
                            </span>
                        </span>

                        <h1 className="text-5xl sm:text-6xl lg:text-7xl font-extrabold tracking-tight mb-6 leading-[1.1]">
                            My <br className="hidden lg:block" />
                            <span className="text-transparent bg-clip-text bg-gradient-to-r from-indigo-500 via-purple-500 to-pink-500">
                                Skills
                            </span>
                        </h1>

                        <p className="text-lg text-slate-600 dark:text-slate-400 max-w-2xl mx-auto leading-relaxed">
                            A breakdown of the technologies I work with across frontend, backend, databases and tooling —
                            ranked by hands-on proficiency.
                        </p>
                    </Reveal>

                    {/* Animated journey — pinned scrollytelling on desktop, stacked on mobile */}
                    {skills && skills.length > 0 && <SkillsShowcase skills={skills} />}

                    <PageTransition>
                    <div className="mt-24">
                    <div className={hasShowcase ? 'cv-toolbox-section px-10 -mx-10 py-10 -my-10' : ''}>
                        <Reveal direction="up" className="text-center mb-12">
                            <h2 className="text-3xl font-extrabold tracking-tight text-slate-900 dark:text-white sm:text-4xl">
                                Browse the{' '}
                                <span className="bg-gradient-to-r from-indigo-500 via-purple-500 to-pink-500 bg-clip-text text-transparent">
                                    full toolbox
                                </span>
                            </h2>
                        </Reveal>

                        {/* Filter */}
                        {skills && skills.length > 0 && (
                            <Reveal direction="up" delay={0.1}>
                                <CategoryFilter active={filter} counts={counts} onChange={setFilter} />
                            </Reveal>
                        )}

                    {/* Loading */}
                    {isLoading && (
                        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
                            {Array.from({ length: 8 }).map((_, i) => (
                                <div
                                    key={i}
                                    className="h-44 rounded-3xl bg-slate-200/60 dark:bg-slate-800/60 animate-pulse"
                                />
                            ))}
                        </div>
                    )}

                    {/* Error */}
                    {isError && (
                        <Reveal direction="up">
                            <div className="text-center py-20">
                                <p className="text-lg font-medium text-rose-500">
                                    Failed to load skills: {(error as Error)?.message}
                                </p>
                            </div>
                        </Reveal>
                    )}

                    {/* Empty */}
                    {!isLoading && !isError && skills && skills.length === 0 && (
                        <Reveal direction="up">
                            <div className="text-center py-20">
                                <p className="text-lg text-slate-500 dark:text-slate-400">No skills added yet.</p>
                            </div>
                        </Reveal>
                    )}

                    {/* Content */}
                    {skills && skills.length > 0 && (
                        <Reveal direction="up" delay={0.1}>
                            {filter === 'all' ? <SkillsSection skills={filtered} /> : <SkillsGrid skills={filtered} />}
                        </Reveal>
                    )}
                    </div>
                    </div>
                </PageTransition>
                </main>
        </div>
    );
}
