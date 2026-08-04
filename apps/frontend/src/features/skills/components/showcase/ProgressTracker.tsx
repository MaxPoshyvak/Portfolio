'use client';

import { motion, useTransform, type MotionValue } from 'framer-motion';
import { Check } from 'lucide-react';
import { LEVELS } from './levels';

export default function ProgressTracker({
    activeLevel,
    progress,
    onJump,
}: {
    activeLevel: number;
    progress: MotionValue<number>;
    onJump: (i: number) => void;
}) {
    const fill = useTransform(progress, [0, 1], ['0%', '100%']);

    return (
        <div className="absolute right-6 top-1/2 z-20 hidden -translate-y-1/2 lg:block">
            <div className="relative flex flex-col gap-10">
                <div className="absolute bottom-3 left-1/2 top-3 w-0.5 -translate-x-1/2 overflow-hidden rounded-full bg-slate-200 dark:bg-white/10">
                    <motion.div
                        style={{ height: fill }}
                        className="w-full bg-gradient-to-b from-indigo-500 via-purple-500 to-pink-500"
                    />
                </div>

                {LEVELS.map((lvl, i) => {
                    const done = i < activeLevel;
                    const active = i === activeLevel;
                    return (
                        <button
                            key={lvl.id}
                            type="button"
                            onClick={() => onJump(i)}
                            aria-label={lvl.title}
                            className="group relative z-10 flex items-center">
                            <span
                                className={`flex h-4 w-4 items-center justify-center rounded-full border-2 transition-all duration-300 ${
                                    active
                                        ? `scale-125 border-transparent bg-gradient-to-br ${lvl.accent}`
                                        : done
                                          ? `border-transparent bg-gradient-to-br ${lvl.accent}`
                                          : 'border-slate-300 bg-white dark:border-white/20 dark:bg-slate-900'
                                }`}>
                                {done && <Check className="h-3 w-3 text-white" strokeWidth={3} />}
                            </span>
                            <span
                                className={`pointer-events-none absolute right-7 whitespace-nowrap rounded-full border border-slate-200 bg-white/80 px-3 py-1 text-xs font-semibold text-slate-700 opacity-0 backdrop-blur-md transition-opacity duration-200 dark:border-white/10 dark:bg-slate-900/80 dark:text-slate-200 ${
                                    active ? 'opacity-100' : 'group-hover:opacity-100'
                                }`}>
                                {lvl.title}
                            </span>
                        </button>
                    );
                })}
            </div>
        </div>
    );
}
