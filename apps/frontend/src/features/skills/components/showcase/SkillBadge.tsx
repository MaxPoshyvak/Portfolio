'use client';

import type { CSSProperties } from 'react';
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
    return (
        <div
            style={style}
            className={`group relative inline-flex items-center gap-3 rounded-2xl px-3.5 py-2.5 
            bg-white/70 dark:bg-slate-900/60 backdrop-blur-2xl 
            border border-slate-200/70 dark:border-white/10 
            shadow-[0_4px_20px_-4px_rgba(0,0,0,0.05)] dark:shadow-[0_8px_32px_-4px_rgba(0,0,0,0.35)] 
            hover:shadow-[0_12px_28px_-6px_rgba(99,102,241,0.2)] dark:hover:shadow-[0_12px_28px_-6px_rgba(168,85,247,0.3)]
            hover:border-indigo-400/50 dark:hover:border-violet-400/40 
            hover:-translate-y-1 hover:scale-[1.03]
            transition-all duration-300 ease-out select-none cursor-default ${className}`}>
            {/* Top rim specular highlight sheen */}
            <div className="pointer-events-none absolute inset-x-3 top-0 h-[1px] bg-gradient-to-r from-transparent via-white/80 dark:via-white/25 to-transparent" />

            {/* Glowing Icon Well */}
            <span
                className={`relative flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br ${accent} text-white shadow-md shadow-indigo-500/20 group-hover:scale-105 transition-transform duration-300`}>
                <SkillGlyph skill={skill} className="h-4.5 w-4.5 drop-shadow-sm" />
                {/* Micro ambient pulse inside icon */}
                <span className="absolute inset-0 rounded-xl bg-white/20 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
            </span>

            {/* Content Details */}
            <div className="flex flex-col text-left">
                <span className="whitespace-nowrap text-sm font-semibold tracking-tight text-slate-800 dark:text-slate-100 group-hover:text-indigo-600 dark:group-hover:text-violet-300 transition-colors duration-200">
                    {skill.name}
                </span>

                <div className="flex items-center gap-1.5 text-[11px] font-medium text-slate-400 dark:text-slate-400">
                    <span className="capitalize">{skill.category}</span>
                    {skill.year > 0 && (
                        <>
                            <span>·</span>
                            <span>{skill.year}</span>
                        </>
                    )}
                </div>
            </div>
        </div>
    );
}
