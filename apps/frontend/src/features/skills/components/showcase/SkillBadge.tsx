'use client';

import type { CSSProperties } from 'react';
import { useTranslations } from 'next-intl';
import { isSkillCategory } from '../categories';
import type { Skill } from '@my-app/database';
import SkillGlyph from './icons/SkillGlyph';

export default function SkillBadge({
    skill,
    accent,
    className = '',
    style,
}: {
    skill: Skill;
    accent: string;
    className?: string;
    style?: CSSProperties;
}) {
    const t = useTranslations('skills.categories');
    const levelDots = Math.min(4, Math.max(1, skill.level ?? 1));

    return (
        <div
            style={style}
            className={`group relative inline-flex items-center gap-3 rounded-2xl px-4 py-2.5 
            bg-white/90 dark:bg-slate-900/85 
            border border-slate-200/80 dark:border-white/10 
            shadow-[0_6px_24px_-6px_rgba(15,23,42,0.08)] dark:shadow-[0_10px_30px_-8px_rgba(0,0,0,0.45)] 
            hover:shadow-[0_14px_32px_-8px_rgba(99,102,241,0.28)] dark:hover:shadow-[0_14px_32px_-8px_rgba(168,85,247,0.35)]
            hover:border-indigo-400/60 dark:hover:border-violet-400/50 
            hover:-translate-y-1 hover:scale-[1.04]
            transition-transform duration-300 ease-out select-none cursor-default ${className}`}>
            {/* Top rim specular highlight sheen */}
            <div className="pointer-events-none absolute inset-x-3 top-0 h-[1px] bg-gradient-to-r from-transparent via-white/90 dark:via-white/30 to-transparent" />

            {/* Glowing Icon Well */}
            <span
                className={`relative flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br ${accent} text-white shadow-md shadow-indigo-500/20 group-hover:scale-110 group-hover:rotate-3 transition-transform duration-300`}>
                <SkillGlyph skill={skill} className="h-4.5 w-4.5 drop-shadow-sm" />
                <span className="absolute inset-0 rounded-xl bg-white/25 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
            </span>

            {/* Content Details */}
            <div className="flex flex-col text-left">
                <div className="flex items-center gap-2">
                    <span className="whitespace-nowrap text-sm font-semibold tracking-tight text-slate-800 dark:text-slate-100 group-hover:text-indigo-600 dark:group-hover:text-violet-300 transition-colors duration-200">
                        {skill.name}
                    </span>
                </div>

                <div className="mt-0.5 flex items-center gap-2 text-[11px] font-medium text-slate-400 dark:text-slate-400">
                    <span>{isSkillCategory(skill.category) ? t(skill.category) : skill.category}</span>
                    {skill.year > 0 && (
                        <>
                            <span>·</span>
                            <span>{skill.year}</span>
                        </>
                    )}
                    <span className="ml-0.5 inline-flex items-center gap-0.5" aria-hidden="true">
                        {[1, 2, 3, 4].map((dot) => (
                            <span
                                key={dot}
                                className={`h-1 w-1 rounded-full ${
                                    dot <= levelDots
                                        ? `bg-gradient-to-r ${accent}`
                                        : 'bg-slate-200 dark:bg-slate-700'
                                }`}
                            />
                        ))}
                    </span>
                </div>
            </div>
        </div>
    );
}
