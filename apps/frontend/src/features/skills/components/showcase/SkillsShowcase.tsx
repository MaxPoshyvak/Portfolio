'use client';

import { useRef, useState } from 'react';
import { motion, useScroll, useTransform, useMotionValueEvent, useReducedMotion, type MotionValue } from 'framer-motion';
import type { Skill } from '@my-app/database';
import { LEVELS, LEVEL_COUNT, groupByLevel } from './levels';
import LevelLayer from './LevelLayer';
import ProgressTracker from './ProgressTracker';
import ShowcaseMobile from './ShowcaseMobile';
import useMediaQuery from '@/hooks/useMediaQuery';

function ScrollHint({ progress }: { progress: MotionValue<number> }) {
    const opacity = useTransform(progress, [0, 0.04], [1, 0]);
    const y = useTransform(progress, [0, 0.04], [0, 10]);

    return (
        <motion.div
            style={{ opacity, y }}
            className="pointer-events-none absolute bottom-8 left-1/2 z-20 flex -translate-x-1/2 flex-col items-center gap-2.5">
            <div className="inline-flex items-center gap-2 rounded-full bg-white/70 dark:bg-slate-900/70 px-4 py-1.5 backdrop-blur-xl border border-slate-200/60 dark:border-white/10 shadow-sm text-xs font-semibold text-slate-600 dark:text-slate-300">
                <span className="relative flex h-2 w-2">
                    <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-indigo-400 opacity-75" />
                    <span className="relative inline-flex rounded-full h-2 w-2 bg-indigo-500" />
                </span>
                <span className="tracking-wide uppercase text-[10px]">Scroll to enter architecture</span>
            </div>

            <div className="flex h-5 w-3.5 justify-center rounded-full border-2 border-slate-400/60 dark:border-slate-500/60">
                <motion.span
                    animate={{ y: [0, 6, 0] }}
                    transition={{ repeat: Infinity, duration: 1.5, ease: 'easeInOut' }}
                    className="mt-1 block h-1 w-1 rounded-full bg-slate-500 dark:bg-slate-400"
                />
            </div>
        </motion.div>
    );
}

function SkillsShowcaseDesktop({ groups }: { groups: Skill[][] }) {
    const sectionRef = useRef<HTMLDivElement>(null);
    const { scrollYProgress } = useScroll({
        target: sectionRef,
        offset: ['start start', 'end end'],
    });
    const [activeLevel, setActiveLevel] = useState(0);

    useMotionValueEvent(scrollYProgress, 'change', (v) => {
        const idx = Math.min(LEVEL_COUNT - 1, Math.max(0, Math.floor((v + 0.05) * LEVEL_COUNT)));
        setActiveLevel((prev) => (prev === idx ? prev : idx));
    });

    const handleJump = (i: number) => {
        const el = sectionRef.current;
        if (!el) return;
        const top = el.offsetTop + (i / LEVEL_COUNT) * el.offsetHeight + 10;
        window.scrollTo({ top, behavior: 'smooth' });
    };

    return (
        <section
            ref={sectionRef}
            className="relative"
            style={{ height: `${LEVEL_COUNT * 115}vh` }}>
            <div className="sticky top-0 h-screen overflow-hidden">
                {groups.map((sk, i) => (
                    <LevelLayer
                        key={i}
                        progress={scrollYProgress}
                        meta={LEVELS[i]}
                        index={i}
                        skills={sk}
                        isActive={i === activeLevel}
                        isNear={Math.abs(i - activeLevel) <= 1}
                    />
                ))}
                <ProgressTracker activeLevel={activeLevel} progress={scrollYProgress} onJump={handleJump} />
                <ScrollHint progress={scrollYProgress} />
            </div>
        </section>
    );
}

export default function SkillsShowcase({ skills }: { skills: Skill[] }) {
    const isDesktop = useMediaQuery('(min-width: 1024px)');
    const reduce = useReducedMotion();

    if (!skills || skills.length === 0) return null;

    const groups = groupByLevel(skills);

    if (!isDesktop || reduce) {
        return <ShowcaseMobile groups={groups} />;
    }

    return <SkillsShowcaseDesktop groups={groups} />;
}
