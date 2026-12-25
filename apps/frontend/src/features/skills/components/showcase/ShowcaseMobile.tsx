'use client';

import type { Skill } from '@my-app/database';
import type { LevelMeta } from './levels';
import { useLevels } from './levels';
import AppleStage from './AppleStage';
import SkillBadge from './SkillBadge';
import Reveal from '@/components/ui/Reveal';
import { useMotionValue } from 'framer-motion';

function LevelHeadingStatic({ meta }: { meta: LevelMeta }) {
    return (
        <div className="text-center">
            {/* Apple Keynote Top Badge */}
            <div className="mb-3 inline-flex items-center gap-2 rounded-full bg-white/90 px-3.5 py-1 text-[11px] font-semibold uppercase tracking-widest text-slate-700 shadow-sm border border-slate-200/80 dark:bg-slate-900/85 dark:border-white/10 dark:text-slate-200">
                <span className={`h-2 w-2 rounded-full bg-gradient-to-r ${meta.accent} shadow-sm animate-pulse`} />
                <span>{meta.badge}</span>
                <span className="text-slate-300 dark:text-slate-700">·</span>
                <span className="font-mono text-[10px] text-slate-500 dark:text-slate-400">
                    {meta.specMetric}
                </span>
            </div>

            {/* Headline */}
            <h2 className="text-3xl font-extrabold tracking-tight text-slate-900 dark:text-white sm:text-4xl leading-tight">
                <span className={`bg-gradient-to-r bg-clip-text text-transparent ${meta.accent}`}>
                    {meta.title}
                </span>
            </h2>

            {/* Subtitle */}
            <p className="mt-3 text-sm text-slate-600 dark:text-slate-300 font-normal">{meta.subtitle}</p>
            <p className="mt-1 text-xs text-slate-400 dark:text-slate-500 font-mono">{meta.tagline}</p>
        </div>
    );
}

export default function ShowcaseMobile({ groups }: { groups: Skill[][] }) {
    const levels = useLevels();
    const staticProgress = useMotionValue(0);

    return (
        <div className="space-y-8">
            {levels.map((lvl, i) => {
                const sk = groups[i] ?? [];
                return (
                    <section
                        key={lvl.id}
                        className="relative flex min-h-[60vh] flex-col items-center justify-center overflow-hidden rounded-3xl border border-slate-200/70 bg-white/90 px-5 py-14 shadow-xl dark:border-white/10 dark:bg-slate-900/85 contain-card">
                        {/* Top stage accent bar */}
                        <div className={`absolute inset-x-0 top-0 h-1 bg-gradient-to-r ${lvl.accent}`} aria-hidden="true" />

                        {/* Subtle giant stage watermark */}
                        <span
                            aria-hidden="true"
                            className="pointer-events-none absolute top-4 right-6 font-mono text-6xl font-black text-slate-900/[0.04] dark:text-white/[0.05]">
                            0{lvl.id}
                        </span>

                        {/* High-Tech Silicon & Lighting Stage */}
                        <AppleStage
                            variant={lvl.scene}
                            accent={lvl.accent}
                            glow={lvl.glow}
                            progress={staticProgress}
                            levelIndex={i}
                            isActive={false}
                            staticMode
                            className="opacity-70"
                        />

                        {/* Stage Content */}
                        <div className="relative z-10 flex w-full max-w-xl flex-col items-center text-center">
                            <Reveal direction="up">
                                <LevelHeadingStatic meta={lvl} />
                                {sk.length > 0 && (
                                    <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
                                        {sk.map((s) => (
                                            <SkillBadge key={s.id} skill={s} accent={lvl.accent} />
                                        ))}
                                    </div>
                                )}
                            </Reveal>
                        </div>
                    </section>
                );
            })}
        </div>
    );
}
