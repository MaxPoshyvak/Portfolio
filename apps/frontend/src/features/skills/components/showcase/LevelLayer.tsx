'use client';

import { motion, useTransform, type MotionValue } from 'framer-motion';
import { useTranslations } from 'next-intl';
import type { Skill } from '@my-app/database';
import type { LevelMeta } from './levels';
import AppleStage from './AppleStage';
import ScrollBadge from './ScrollBadge';

const FADE = 0.055;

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
    const t = useTranslations('skills');
    const seg = 1 / 4;
    const enter = index * seg;
    const exit = (index + 1) * seg;

    let oInputs: number[];
    let oOutputs: number[];
    let sInputs: number[];
    let sOutputs: number[];
    let yInputs: number[];
    let yOutputs: number[];

    if (index === 0) {
        oInputs = [0, exit - FADE, exit, 1];
        oOutputs = [1, 1, 0, 0];
        sInputs = [0, exit - FADE, exit, 1];
        sOutputs = [1.0, 1.0, 1.18, 1.18];
        yInputs = [0, exit - FADE, exit, 1];
        yOutputs = [0, 0, -56, -56];
    } else if (index === 3) {
        oInputs = [0, enter, enter + FADE, 1];
        oOutputs = [0, 0, 1, 1];
        sInputs = [0, enter, enter + FADE, 1];
        sOutputs = [0.78, 0.78, 1.0, 1.0];
        yInputs = [0, enter, enter + FADE, 1];
        yOutputs = [64, 64, 0, 0];
    } else {
        oInputs = [0, enter, enter + FADE, exit - FADE, exit, 1];
        oOutputs = [0, 0, 1, 1, 0, 0];
        sInputs = [0, enter, enter + FADE, exit - FADE, exit, 1];
        sOutputs = [0.78, 0.78, 1.0, 1.0, 1.18, 1.18];
        yInputs = [0, enter, enter + FADE, exit - FADE, exit, 1];
        yOutputs = [64, 64, 0, 0, -56, -56];
    }

    const uiOpacity = useTransform(progress, oInputs, oOutputs, { clamp: true });
    const uiScale = useTransform(progress, sInputs, sOutputs, { clamp: true });
    const uiY = useTransform(progress, yInputs, yOutputs, { clamp: true });

    // Staggered depth offset for headline & subtitle
    const titleY = useTransform(progress, [enter, enter + seg * 0.25], [index === 0 ? 0 : 28, 0], { clamp: true });
    const subtitleY = useTransform(progress, [enter, enter + seg * 0.3], [index === 0 ? 0 : 42, 0], { clamp: true });
    const finale = useTransform(progress, [0.85, 0.94], [0, 1], { clamp: true });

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

            {/* Giant Watermark Stage Number */}
            <motion.div
                style={{ opacity: uiOpacity }}
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 flex items-center justify-center overflow-hidden">
                <span className="font-mono text-[22vw] font-black tracking-tighter text-slate-900/[0.025] dark:text-white/[0.03] leading-none">
                    0{meta.id}
                </span>
            </motion.div>

            {/* Apple Keynote Stage Content (3D Fly-Through) */}
            <motion.div
                style={{ opacity: uiOpacity, scale: uiScale, y: uiY }}
                className="absolute inset-0 flex flex-col items-center justify-center px-6">
                <div className="relative z-10 flex w-full max-w-5xl flex-col items-center text-center">
                    {/* Apple Keynote Top Badge */}
                    <div className="mb-5 inline-flex items-center gap-2.5 rounded-full bg-white/85 px-4 py-1.5 text-xs font-semibold uppercase tracking-widest text-slate-700 shadow-sm border border-slate-200/80 dark:bg-slate-900/80 dark:border-white/10 dark:text-slate-200">
                        <span className={`h-2 w-2 rounded-full bg-gradient-to-r ${meta.accent} shadow-sm animate-pulse`} />
                        <span>{meta.badge}</span>
                        <span className="text-slate-300 dark:text-slate-700">·</span>
                        <span className="font-mono text-[11px] text-slate-500 dark:text-slate-400">
                            {meta.specLabel}: <strong className="text-slate-800 dark:text-slate-200">{meta.specMetric}</strong>
                        </span>
                    </div>

                    {/* Headline with layered parallax */}
                    <motion.h2
                        style={{ y: titleY }}
                        className="text-4xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight text-slate-900 dark:text-white leading-[1.08]">
                        <span className={`bg-gradient-to-r bg-clip-text text-transparent ${meta.accent}`}>
                            {meta.title}
                        </span>
                    </motion.h2>

                    {/* Subtitle & Tagline with secondary parallax depth */}
                    <motion.div style={{ y: subtitleY }} className="flex flex-col items-center">
                        <p className="mt-4 text-base sm:text-lg text-slate-600 dark:text-slate-300 max-w-2xl font-normal leading-relaxed">
                            {meta.subtitle}
                        </p>
                        <div className="mt-2 inline-flex items-center gap-2 text-xs sm:text-sm text-slate-400 dark:text-slate-500 font-mono">
                            <span>{meta.tagline}</span>
                            {skills.length > 0 && (
                                <>
                                    <span className="text-slate-300 dark:text-slate-700">·</span>
                                    <span className="text-slate-600 dark:text-slate-300 font-semibold">
                                        {t('tools', { count: skills.length })}
                                    </span>
                                </>
                            )}
                        </div>
                    </motion.div>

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
                    className="absolute bottom-14 left-1/2 z-20 -translate-x-1/2 px-6 text-center">
                    <span className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/85 dark:bg-slate-900/85 border border-slate-200/70 dark:border-white/10 text-xs font-semibold text-slate-700 dark:text-slate-300 shadow-lg">
                        <span className="h-2 w-2 rounded-full bg-emerald-500 animate-ping" />
                        {t('finale')}
                    </span>
                </motion.div>
            )}
        </div>
    );
}
