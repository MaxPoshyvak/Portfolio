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
    return (
        <motion.div
            style={{ opacity }}
            className="absolute bottom-8 left-1/2 z-20 flex -translate-x-1/2 flex-col items-center gap-2 text-slate-400 dark:text-slate-500">
            <span className="text-xs font-semibold uppercase tracking-widest">Scroll to level up</span>
            <div className="flex h-5 w-3 justify-center rounded-full border-2 border-current">
                <motion.span
                    animate={{ y: [0, 6, 0] }}
                    transition={{ repeat: Infinity, duration: 1.6, ease: 'easeInOut' }}
                    className="mt-1 block h-1 w-1 rounded-full bg-current"
                />
            </div>
        </motion.div>
    );
}

export default function SkillsShowcase({ skills }: { skills: Skill[] }) {
    const groups = groupByLevel(skills ?? []);
    const sectionRef = useRef<HTMLDivElement>(null);
    const isDesktop = useMediaQuery('(min-width: 1024px)');
    const reduce = useReducedMotion();
    const { scrollYProgress } = useScroll({
        target: sectionRef,
        offset: ['start start', 'end end'],
    });
    const [activeLevel, setActiveLevel] = useState(0);

    useMotionValueEvent(scrollYProgress, 'change', (v) => {
        // Highlight the new node ~5% before the boundary, i.e. at the start of
        // the slide, not once the slide has finished.
        const idx = Math.min(LEVEL_COUNT - 1, Math.max(0, Math.floor((v + 0.05) * LEVEL_COUNT)));
        setActiveLevel(idx);
    });

    const handleJump = (i: number) => {
        const el = sectionRef.current;
        if (!el) return;
        const top = el.offsetTop + (i / LEVEL_COUNT) * el.offsetHeight - 80;
        window.scrollTo({ top, behavior: 'smooth' });
    };

    if (!skills || skills.length === 0) return null;

    if (!isDesktop || reduce) {
        return <ShowcaseMobile groups={groups} />;
    }

    return (
        <section ref={sectionRef} className="relative" style={{ height: `${LEVEL_COUNT * 100}vh` }}>
            <div className="sticky top-0 h-screen overflow-hidden">
                {groups.map((sk, i) => (
                    <LevelLayer
                        key={i}
                        progress={scrollYProgress}
                        meta={LEVELS[i]}
                        index={i}
                        skills={sk}
                    />
                ))}
                <ProgressTracker activeLevel={activeLevel} progress={scrollYProgress} onJump={handleJump} />
                <ScrollHint progress={scrollYProgress} />
            </div>
        </section>
    );
}
