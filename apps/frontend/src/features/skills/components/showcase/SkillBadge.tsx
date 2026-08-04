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
            className={`inline-flex items-center gap-2.5 rounded-full bg-white/70 py-2 pl-2.5 pr-4 backdrop-blur-md border border-slate-200/60 shadow-sm dark:bg-slate-900/70 dark:border-white/10 ${className}`}
            style={style}>
            <span
                className={`flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-gradient-to-br ${accent} text-white shadow-sm`}>
                <SkillGlyph skill={skill} className="h-4 w-4" />
            </span>
            <span className="whitespace-nowrap text-sm font-semibold text-slate-800 dark:text-slate-100">
                {skill.name}
            </span>
            {skill.year > 0 && (
                <span className="whitespace-nowrap text-[11px] font-medium text-slate-400 dark:text-slate-500">
                    · {skill.year}
                </span>
            )}
        </div>
    );
}
