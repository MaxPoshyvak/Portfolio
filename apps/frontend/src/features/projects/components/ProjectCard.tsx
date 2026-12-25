import { GithubIcon } from '@/components/ui/SocialLinks';
import { getLanguageColor } from './languageColors';
import SkillMeter from './SkillMeter';
import { Project } from '@my-app/database';
import Image from 'next/image';
import TiltCard from '@/components/ui/TitlCard';
import Link from 'next/link';
import { Radio } from 'lucide-react';
import { useLocale, useTranslations } from 'next-intl';
import { projectDescription } from '@/i18n/localized';

export default function ProjectCard({ project, priority = false }: { project: Project; priority?: boolean }) {
    const t = useTranslations('projects');
    const locale = useLocale();
    const description = projectDescription(project, locale) || t('noDescription');

    return (
        <TiltCard className="flex flex-col h-full">
            <div className="group relative flex flex-col h-full w-full rounded-3xl bg-white/85 dark:bg-slate-900/80 border border-slate-200/60 dark:border-slate-800/60 shadow-xl hover:shadow-2xl hover:-translate-y-1 transition-transform duration-300 overflow-hidden contain-card">
                {/* Cover / gradient header */}
                <div className="relative h-40 w-full shrink-0 overflow-hidden bg-gradient-to-tr from-indigo-500 via-purple-500 to-pink-500">
                    {project.coverImage ? (
                        <Image
                            src={project.coverImage}
                            alt={project.name}
                            width={400}
                            height={160}
                            sizes="(max-width: 768px) 100vw, (max-width: 1280px) 50vw, 33vw"
                            priority={priority}
                            className="h-full w-full object-cover rounded-t-[20px]"
                        />
                    ) : (
                        <div className="absolute inset-0 flex items-center justify-center opacity-30">
                            <span className="text-6xl font-black text-white">{'</>'}</span>
                        </div>
                    )}

                    {project.featured && (
                        <span className="absolute top-3 left-3 px-3 py-1 rounded-full bg-white/90 dark:bg-slate-900/90 text-xs font-semibold text-indigo-600 dark:text-indigo-300 backdrop-blur-sm">
                            ⭐ {t('featured')}
                        </span>
                    )}

                    {project.language && (
                        <span className="absolute top-3 right-3 inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-slate-900/40 backdrop-blur-sm text-xs font-medium text-white">
                            <span
                                className="w-2.5 h-2.5 rounded-full"
                                style={{ backgroundColor: getLanguageColor(project.language) }}
                            />
                            {project.language}
                        </span>
                    )}
                </div>

                {/* Body */}
                <div className="flex flex-1 flex-col p-6">
                    <div className="flex items-start justify-between gap-3">
                        <h3 className="text-lg font-bold text-slate-900 dark:text-white tracking-tight">
                            {project.name}
                        </h3>
                        <span className="inline-flex items-center gap-1 text-sm font-semibold text-slate-500 dark:text-slate-400 shrink-0">
                            <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24">
                                <path d="M12 .587l3.668 7.431 8.2 1.192-5.934 5.787 1.401 8.169L12 18.896l-7.335 3.87 1.401-8.169L.132 9.21l8.2-1.192z" />
                            </svg>
                            {project.stars}
                        </span>
                    </div>

                    <p className="mt-2 text-sm text-slate-600 dark:text-slate-400 line-clamp-3 leading-relaxed">
                        {description}
                    </p>

                    {/* Tags */}
                    {project.tags && project.tags.length > 0 && (
                        <div className="mt-4 flex flex-wrap gap-2">
                            {project.tags.map((tag) => (
                                <span
                                    key={tag}
                                    className="px-2.5 py-1 rounded-md bg-slate-100 dark:bg-slate-800 text-xs font-medium text-slate-600 dark:text-slate-300">
                                    {tag}
                                </span>
                            ))}
                        </div>
                    )}

                    {/* Skill meter */}
                    <div className="mt-auto flex flex-col pt-5">
                        {/* Skill meter */}
                        <SkillMeter frontend={project.frontendPct} backend={project.backendPct} />

                        {/* Actions */}
                        <div className="mt-6 flex items-center justify-end gap-3">
                            {/* 1. Кнопка Code (Зробив її трохи спокійнішою - Secondary) */}
                            <Link
                                data-magnetic="true"
                                href={project.githubUrl}
                                target="_blank"
                                rel="noreferrer"
                                className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-200 text-sm font-semibold hover:bg-slate-200 dark:hover:bg-slate-700 transition-colors">
                                <GithubIcon />
                                {t('code')}
                            </Link>

                            {/* 2. Кнопка Live (Акцентна, з градієнтом, світінням та пульсацією) */}
                            {project.projectUrl && (
                                <Link
                                    data-magnetic="true"
                                    href={project.projectUrl}
                                    target="_blank"
                                    rel="noreferrer"
                                    className="group inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-gradient-to-r from-indigo-500 to-purple-600 text-white text-sm font-semibold shadow-md shadow-indigo-500/25 hover:shadow-lg hover:shadow-indigo-500/40 hover:-translate-y-0.5 transition-all duration-300">
                                    {/* animate-pulse змусить іконку блимати, наче йде трансляція */}
                                    <Radio strokeWidth={2.5} className="w-4 h-4 text-white animate-pulse" />
                                    {t('live')}
                                </Link>
                            )}
                        </div>
                    </div>
                </div>
            </div>
        </TiltCard>
    );
}
