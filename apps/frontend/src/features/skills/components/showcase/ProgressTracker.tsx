'use client';

import { motion, useTransform, type MotionValue } from 'framer-motion';
import { Sparkles } from 'lucide-react';
import { useTranslations } from 'next-intl';
import { useLevels } from './levels';

export default function ProgressTracker({
    activeLevel,
    progress,
    onJump,
}: {
    activeLevel: number;
    progress: MotionValue<number>;
    onJump: (i: number) => void;
}) {
    const t = useTranslations('skills');
    const levels = useLevels();
    const currentMeta = levels[activeLevel] || levels[0];
    const fillScale = useTransform(progress, [0, 1], [0.05, 1]);

    return (
        <aside
            aria-label={t('navigation')}
            className="pointer-events-auto absolute right-6 top-1/2 z-30 hidden -translate-y-1/2 lg:flex flex-col items-end gap-3">
            {/* Dynamic Island Floating Glass Pill */}
            <div className="relative flex flex-col gap-1 rounded-3xl bg-white/85 dark:bg-slate-900/85 p-2.5 border border-slate-200/80 dark:border-white/10 shadow-[0_16px_40px_-8px_rgba(0,0,0,0.12)] dark:shadow-[0_20px_50px_-10px_rgba(0,0,0,0.5)]">
                {/* Continuous progress track rail (compositor scaleY) */}
                <div className="absolute right-4 top-5 bottom-5 w-1 overflow-hidden rounded-full bg-slate-200/70 dark:bg-white/10">
                    <motion.div
                        style={{ scaleY: fillScale, transformOrigin: 'top' }}
                        className="h-full w-full bg-gradient-to-b from-sky-400 via-purple-500 to-pink-500 rounded-full"
                    />
                </div>

                {levels.map((lvl, i) => {
                    const active = i === activeLevel;
                    const done = i < activeLevel;

                    return (
                        <button
                            key={lvl.id}
                            type="button"
                            onClick={() => onJump(i)}
                            aria-label={t('jumpTo', { title: lvl.title })}
                            className={`group relative flex items-center justify-between gap-4 rounded-2xl px-4 py-2.5 text-left transition-colors duration-200 ${
                                active
                                    ? 'text-slate-900 dark:text-white'
                                    : 'hover:bg-slate-900/[0.03] dark:hover:bg-white/[0.05]'
                            }`}>
                            {active && (
                                <motion.span
                                    layoutId="island-active-bg"
                                    transition={{ type: 'spring', stiffness: 360, damping: 32 }}
                                    className="absolute inset-0 rounded-2xl bg-slate-900/[0.06] dark:bg-white/10 shadow-sm"
                                />
                            )}

                            {/* Text Info */}
                            <div className="relative z-10 flex flex-col pr-3">
                                <div className="flex items-center gap-2">
                                    <span
                                        className={`font-mono text-[10px] font-bold tracking-wider transition-colors duration-200 ${
                                            active
                                                ? 'text-indigo-600 dark:text-violet-400'
                                                : 'text-slate-400 dark:text-slate-500'
                                        }`}>
                                        0{lvl.id}
                                    </span>
                                    <span
                                        className={`text-xs font-semibold tracking-tight transition-colors duration-200 ${
                                            active
                                                ? 'text-slate-900 dark:text-white font-bold'
                                                : 'text-slate-500 dark:text-slate-400 group-hover:text-slate-800 dark:group-hover:text-slate-200'
                                        }`}>
                                        {lvl.shortTitle}
                                    </span>
                                </div>

                                {active && (
                                    <span className="text-[10px] font-medium text-slate-500 dark:text-slate-400 mt-0.5">
                                        {lvl.specLabel}:{' '}
                                        <strong className="text-slate-700 dark:text-slate-200">{lvl.specMetric}</strong>
                                    </span>
                                )}
                            </div>

                            {/* Node Indicator Dot */}
                            <div className="relative z-10 flex h-6 w-6 shrink-0 items-center justify-center">
                                <span
                                    className={`h-2.5 w-2.5 rounded-full transition-transform duration-300 ${
                                        active
                                            ? `scale-125 bg-gradient-to-br ${lvl.accent} shadow-md shadow-indigo-500/50`
                                            : done
                                              ? 'bg-slate-400 dark:bg-slate-500'
                                              : 'bg-slate-300 dark:bg-slate-700'
                                    }`}
                                />
                                {active && (
                                    <span className="absolute inset-0 rounded-full border border-indigo-500/40 dark:border-violet-400/40 animate-ping opacity-60" />
                                )}
                            </div>
                        </button>
                    );
                })}
            </div>

            {/* Micro HUD Status pill */}
            <div className="inline-flex items-center gap-2 rounded-full bg-white/85 dark:bg-slate-900/85 px-3.5 py-1.5 border border-slate-200/70 dark:border-white/10 shadow-sm text-[11px] font-medium text-slate-600 dark:text-slate-300">
                <Sparkles className="h-3 w-3 text-indigo-500 dark:text-violet-400 animate-pulse" />
                <span>
                    {t('stage', { current: `0${activeLevel + 1}`, total: `0${levels.length}` })}
                </span>
                <span className="text-slate-300 dark:text-slate-700">|</span>
                <span className="font-mono font-semibold text-slate-800 dark:text-slate-200">
                    {currentMeta.specMetric}
                </span>
            </div>
        </aside>
    );
}
