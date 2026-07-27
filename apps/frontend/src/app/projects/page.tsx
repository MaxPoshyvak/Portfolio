'use client';

import Header from '@/components/shared/Header';
import BackgroundBlobs from '@/components/ui/BackgroundBlobs';
import Reveal from '@/components/ui/Reveal';
import PageTransition from '@/components/ui/PageTransition';
import { useTheme } from '@/hooks/useTheme';
import { useGetProjects } from '@/features/projects/hooks/useProjects';
import ProjectsGrid from '@/features/projects/components/ProjectsGrid';
import { Project } from '@my-app/database';

export default function ProjectsPage() {
    const { theme, toggleTheme, mounted } = useTheme();
    const { data: projects, isLoading, isError, error } = useGetProjects();

    if (!mounted) return <div className="min-h-screen bg-slate-50 dark:bg-slate-950" />;

    return (
        <div className="relative min-h-screen overflow-x-clip bg-slate-50 text-slate-900 dark:bg-slate-950 dark:text-slate-50 font-sans transition-colors duration-300">
            <Header />
            <BackgroundBlobs />

            <PageTransition>
                <main className="relative z-10 max-w-7xl mx-auto px-6 pt-10 pb-24">
                    {/* Heading */}
                    <Reveal direction="up" className="text-center mb-16">
                        <span className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/60 dark:bg-slate-900/60 border border-slate-200/50 dark:border-slate-700/50 backdrop-blur-md mb-6 shadow-sm">
                            <span className="relative flex h-2 w-2">
                                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
                                <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500"></span>
                            </span>
                            <span className="text-xs font-semibold text-slate-700 dark:text-slate-300 uppercase tracking-wider">
                                {projects ? `${projects.length} projects` : 'Portfolio'}
                            </span>
                        </span>

                        <h1 className="text-5xl sm:text-6xl lg:text-7xl font-extrabold tracking-tight mb-6 leading-[1.1]">
                            My <br className="hidden lg:block" />
                            <span className="text-transparent bg-clip-text bg-gradient-to-r from-indigo-500 via-purple-500 to-pink-500">
                                Projects
                            </span>
                        </h1>

                        <p className="text-lg text-slate-600 dark:text-slate-400 max-w-2xl mx-auto leading-relaxed">
                            A collection of full-stack applications, libraries and experiments built with modern web
                            technologies.
                        </p>
                    </Reveal>

                    {/* Loading */}
                    {isLoading && (
                        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-8">
                            {Array.from({ length: 6 }).map((_, i) => (
                                <div
                                    key={i}
                                    className="h-80 rounded-3xl bg-slate-200/60 dark:bg-slate-800/60 animate-pulse"
                                />
                            ))}
                        </div>
                    )}

                    {/* Error */}
                    {isError && (
                        <Reveal direction="up">
                            <div className="text-center py-20">
                                <p className="text-lg font-medium text-rose-500">
                                    Failed to load projects: {(error as Error)?.message}
                                </p>
                            </div>
                        </Reveal>
                    )}

                    {/* Empty */}
                    {!isLoading && !isError && projects && projects.length === 0 && (
                        <Reveal direction="up">
                            <div className="text-center py-20">
                                <p className="text-lg text-slate-500 dark:text-slate-400">
                                    No projects yet. Sync them from GitHub to get started.
                                </p>
                            </div>
                        </Reveal>
                    )}

                    {/* Grid */}
                    {projects && projects.length > 0 && <ProjectsGrid projects={projects} />}
                </main>
            </PageTransition>
        </div>
    );
}
