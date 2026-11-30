'use client';

import { motion, useTransform, type MotionValue } from 'framer-motion';
import type { Skill } from '@my-app/database';
import type { LevelMeta } from './levels';
import AppleStage from './AppleStage';
import ScrollBadge from './ScrollBadge';

const FADE = 0.04;

export default function LevelLayer({
    progress,
    meta,
    index,
    skills,
    isActive = true,
    isNear = true,
}: {
    progress: MotionValue<number>;
    meta: LevelMeta;
    index: number;
    skills: Skill[];
    isActive?: boolean;
    isNear?: boolean;
}) {
    const seg = 1 / 4;
    const enter = index * seg;
    const exit = (index + 1) * seg;

    let uInputs: number[];
    let uOutputs: number[];
    let sInputs: number[];
    let sOutputs: number[];

    if (index === 0) {
        uInputs = [0, exit - FADE, exit, 1];
        uOutputs = [1, 1, 0, 0];
        sInputs = [0, exit - FADE, exit, 1];
        sOutputs = [1.0, 1.0, 1.05, 1.05];
    } else if (index === 3) {
        uInputs = [0, enter, enter + FADE, 1];
        uOutputs = [0, 0, 1, 1];
        sInputs = [0, enter, enter + FADE, 1];
        sOutputs = [0.94, 0.94, 1.0, 1.0];
    } else {
        uInputs = [0, enter, enter + FADE, exit - FADE, exit, 1];
        uOutputs = [0, 0, 1, 1, 0, 0];
        sInputs = [0, enter, enter + FADE, exit - FADE, exit, 1];
        sOutputs = [0.94, 0.94, 1.0, 1.0, 1.05, 1.05];
    }

    const uiOpacity = useTransform(progress, uInputs, uOutputs, { clamp: true });
    const uiScale = useTransform(progress, sInputs, sOutputs, { clamp: true });
    const finale = useTransform(progress, [0.86, 0.94], [0, 1]);

    return (
        <div className={`absolute inset-0 select-none ${isNear ? '' : 'invisible pointer-events-none'}`}>
            {/* High-Tech Silicon & Lighting Stage */}
            <AppleStage
                variant={meta.scene}
                accent={meta.accent}
                glow={meta.glow}
                progress={progress}
                levelIndex={index}
                isActive={isActive}
            />

            {/* Apple Keynote Stage Content */}
            <motion.div
                style={{ opacity: uiOpacity, scale: uiScale }}
                className="absolute inset-0 flex flex-col items-center justify-center px-6">
                <div className="relative z-10 flex w-full max-w-5xl flex-col items-center text-center">
                    {/* Apple Keynote Top Badge */}
                    <div className="mb-4 inline-flex items-center gap-2.5 rounded-full bg-white/70 px-4 py-1.5 text-xs font-semibold uppercase tracking-widest text-slate-700 shadow-sm backdrop-blur-2xl border border-slate-200/80 dark:bg-slate-900/70 dark:border-white/10 dark:text-slate-200">
                        <span className={`h-2 w-2 rounded-full bg-gradient-to-r ${meta.accent} shadow-sm animate-pulse`} />
                        <span>{meta.badge}</span>
                        <span className="text-slate-300 dark:text-slate-700">·</span>
                        <span className="font-mono text-[11px] text-slate-500 dark:text-slate-400">
                            {meta.specLabel}: {meta.specMetric}
                        </span>
                    </div>

                    {/* Headline with cinematic gradient */}
                    <h2 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight text-slate-900 dark:text-white leading-[1.1]">
                        <span className={`bg-gradient-to-r bg-clip-text text-transparent ${meta.accent}`}>
                            {meta.title}
                        </span>
                    </h2>

                    {/* Subtitle & Tagline */}
                    <p className="mt-4 text-base sm:text-lg text-slate-600 dark:text-slate-300 max-w-2xl font-normal leading-relaxed">
                        {meta.subtitle}
                    </p>
                    <p className="mt-1 text-xs sm:text-sm text-slate-400 dark:text-slate-500 max-w-xl font-mono">
                        {meta.tagline}
                    </p>

                    {/* Interactive Glass Skill Tiles */}
                    {skills.length > 0 && (
                        <div className="mt-10 flex flex-wrap items-center justify-center gap-3.5 max-w-4xl">
                            {skills.map((s, i) => (
                                <ScrollBadge
                                    key={s.id}
                                    progress={progress}
                                    levelIndex={index}
                                    index={i}
                                    total={skills.length}
                                    skill={s}
                                    accent={meta.accent}
                                />
                            ))}
                        </div>
                    )}
                </div>
            </motion.div>

            {/* Final Stage Keynote Tag */}
            {index === 3 && (
                <motion.div
                    style={{ opacity: finale }}
                    className="absolute bottom-16 left-1/2 z-20 -translate-x-1/2 px-6 text-center">
                    <span className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/80 dark:bg-slate-900/80 backdrop-blur-xl border border-slate-200/60 dark:border-white/10 text-xs font-semibold text-slate-700 dark:text-slate-300 shadow-lg">
                        <span className="h-2 w-2 rounded-full bg-emerald-500 animate-ping" />
                        Production-grade systems · Ready to deploy
                    </span>
                </motion.div>
            )}
        </div>
    );
}
