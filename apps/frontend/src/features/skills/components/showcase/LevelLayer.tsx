'use client';

import { motion, useTransform, type MotionValue } from 'framer-motion';
import type { Skill } from '@my-app/database';
import type { LevelMeta } from './levels';
import LevelScene from './LevelScene';
import ScrollBadge from './ScrollBadge';

const EASE = (t: number): number => (t < 0.5 ? 2 * t * t : 1 - Math.pow(-2 * t + 2, 2) / 2);
const EPS = 0.05;

export default function LevelLayer({
    progress,
    meta,
    index,
    skills,
}: {
    progress: MotionValue<number>;
    meta: LevelMeta;
    index: number;
    skills: Skill[];
}) {
    const seg = 1 / 4;
    const enter = index * seg;
    const exit = (index + 1) * seg;

    let sInputs: number[];
    let sOutputs: number[];
    let uInputs: number[];
    let uOutputs: number[];

    if (index === 0) {
        sInputs = [0, exit - EPS, exit, 1];
        sOutputs = [0, 0, -100, -100];
        uInputs = [0, exit - EPS, exit, 1];
        uOutputs = [1, 1, 0, 0];
    } else if (index === 3) {
        sInputs = [0, enter - EPS, enter, 1];
        sOutputs = [100, 100, 0, 0];
        uInputs = [0, enter - EPS, enter, 1];
        uOutputs = [0, 0, 1, 1];
    } else {
        sInputs = [0, enter - EPS, enter, exit - EPS, exit, 1];
        sOutputs = [100, 100, 0, 0, -100, -100];
        uInputs = [0, enter - EPS, enter, exit - EPS, exit, 1];
        uOutputs = [0, 0, 1, 1, 0, 0];
    }

    const slideNum = useTransform(progress, sInputs, sOutputs, { ease: EASE, clamp: true });
    const fgX = useTransform(slideNum, (v) => `${v}%`);
    const mgX = useTransform(slideNum, (v) => `${v * 0.6}%`);
    const bgX = useTransform(slideNum, (v) => `${v * 0.3}%`);
    const uiOpacity = useTransform(progress, uInputs, uOutputs);
    const finale = useTransform(progress, [0.88, 0.96], [0, 1]);

    return (
        <div className="absolute inset-0">
            <LevelScene variant={meta.scene} glow={meta.glow} bgX={bgX} mgX={mgX} fgX={fgX} />

            <motion.div
                style={{ opacity: uiOpacity }}
                className="absolute inset-0 flex flex-col items-center justify-center px-6">
                <div className="relative z-10 flex w-full max-w-4xl flex-col items-center text-center">
                    <span className="mb-4 inline-flex items-center gap-2 rounded-full bg-white/70 px-4 py-1.5 text-xs font-bold uppercase tracking-widest text-slate-600 shadow-sm backdrop-blur-md dark:bg-slate-900/70 dark:text-slate-300">
                        <span className={`h-2 w-2 rounded-full bg-gradient-to-br ${meta.accent}`} />
                        Level {meta.id}
                    </span>
                    <h2 className="text-4xl font-extrabold tracking-tight text-slate-900 dark:text-white sm:text-5xl">
                        <span className={`bg-gradient-to-r bg-clip-text text-transparent ${meta.accent}`}>
                            {meta.title}
                        </span>
                    </h2>
                    <p className="mt-3 text-base text-slate-500 dark:text-slate-400">{meta.subtitle}</p>

                    {skills.length > 0 && (
                        <div className="mt-10 flex flex-wrap items-center justify-center gap-3">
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

            {index === 3 && (
                <motion.p
                    style={{ opacity: finale }}
                    className="absolute bottom-24 left-1/2 z-10 -translate-x-1/2 px-6 text-center text-sm font-medium text-slate-500 dark:text-slate-400">
                    Ready to build production-grade systems.
                </motion.p>
            )}
        </div>
    );
}
