'use client';

import type { Skill } from '@my-app/database';
import type { LevelMeta } from './levels';
import { LEVELS } from './levels';
import LevelScene from './LevelScene';
import SkillBadge from './SkillBadge';
import Reveal from '@/components/ui/Reveal';
import { StaggerContainer, StaggerItem } from '@/components/ui/Stagger';

function LevelHeadingStatic({ meta }: { meta: LevelMeta }) {
    return (
        <div className="text-center">
            <span className="mb-4 inline-flex items-center gap-2 rounded-full bg-white/70 px-4 py-1.5 text-xs font-bold uppercase tracking-widest text-slate-600 shadow-sm backdrop-blur-md dark:bg-slate-900/70 dark:text-slate-300">
                <span className={`h-2 w-2 rounded-full bg-gradient-to-br ${meta.accent}`} />
                Level {meta.id}
            </span>
            <h2 className="text-3xl font-extrabold tracking-tight text-slate-900 dark:text-white sm:text-4xl">
                <span className={`bg-gradient-to-r bg-clip-text text-transparent ${meta.accent}`}>{meta.title}</span>
            </h2>
            <p className="mt-3 text-sm text-slate-500 dark:text-slate-400">{meta.subtitle}</p>
        </div>
    );
}

export default function ShowcaseMobile({ groups }: { groups: Skill[][] }) {
    return (
        <div className="space-y-5">
            {LEVELS.map((lvl, i) => {
                const sk = groups[i] ?? [];
                return (
                    <section
                        key={lvl.id}
                        className="relative flex min-h-[72vh] items-center justify-center overflow-hidden rounded-3xl border border-slate-200/50 bg-white/40 px-6 py-16 backdrop-blur-sm dark:border-white/10 dark:bg-slate-900/40">
                        <LevelScene variant={lvl.scene} glow={lvl.glow} className="absolute inset-0 opacity-60" />
                        <div className="relative z-10 flex w-full max-w-xl flex-col items-center text-center">
                            <Reveal direction="up">
                                <LevelHeadingStatic meta={lvl} />
                                {sk.length > 0 && (
                                    <StaggerContainer className="mt-8 flex flex-wrap items-center justify-center gap-3">
                                        {sk.map((s) => (
                                            <StaggerItem key={s.id}>
                                                <SkillBadge skill={s} accent={lvl.accent} />
                                            </StaggerItem>
                                        ))}
                                    </StaggerContainer>
                                )}
                            </Reveal>
                        </div>
                    </section>
                );
            })}
        </div>
    );
}
