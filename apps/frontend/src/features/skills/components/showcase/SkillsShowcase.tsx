'use client';

import { useRef, useState } from 'react';
import {
    motion,
    useScroll,
    useTransform,
    useSpring,
    useMotionValue,
    useMotionValueEvent,
    useReducedMotion,
    type MotionValue,
} from 'framer-motion';
import type { Skill } from '@my-app/database';
import { useTranslations } from 'next-intl';
import { LEVEL_COUNT, groupByLevel, useLevels } from './levels';
import LevelLayer from './LevelLayer';
import ProgressTracker from './ProgressTracker';
import ShowcaseMobile from './ShowcaseMobile';
import useMediaQuery from '@/hooks/useMediaQuery';

function ScrollHint({ progress }: { progress: MotionValue<number> }) {
    const t = useTranslations('skills');
    const opacity = useTransform(progress, [0, 0.045], [1, 0]);
    const y = useTransform(progress, [0, 0.045], [0, 12]);

    return (
        <motion.div
            style={{ opacity, y }}
            className="pointer-events-none absolute bottom-8 left-1/2 z-20 flex -translate-x-1/2 flex-col items-center gap-2.5">
            <div className="inline-flex items-center gap-2 rounded-full bg-white/85 dark:bg-slate-900/85 px-4 py-1.5 border border-slate-200/70 dark:border-white/10 shadow-sm text-xs font-semibold text-slate-600 dark:text-slate-300">
                <span className="relative flex h-2 w-2">
                    <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-indigo-400 opacity-75" />
                    <span className="relative inline-flex rounded-full h-2 w-2 bg-indigo-500" />
                </span>
                <span className="tracking-wide uppercase text-[10px]">{t('scrollHint')}</span>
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

function TopChapterBar({ activeLevel, progress }: { activeLevel: number; progress: MotionValue<number> }) {
    const levels = useLevels();
    const current = levels[activeLevel] || levels[0];
    const barScale = useTransform(progress, [0, 1], [0.03, 1]);

    return (
        <div className="pointer-events-none absolute top-6 left-1/2 z-30 flex -translate-x-1/2 items-center gap-3 rounded-full bg-white/85 dark:bg-slate-900/85 px-4 py-2 border border-slate-200/70 dark:border-white/10 shadow-sm">
            <span className="font-mono text-[11px] font-bold tracking-wider text-indigo-600 dark:text-violet-400">
                0{current.id} / 0{LEVEL_COUNT}
            </span>
            <div className="h-1.5 w-28 sm:w-40 overflow-hidden rounded-full bg-slate-200/80 dark:bg-white/10">
                <motion.div
                    style={{ scaleX: barScale, transformOrigin: 'left' }}
                    className={`h-full w-full rounded-full bg-gradient-to-r ${current.accent}`}
                />
            </div>
            <span className="hidden sm:inline text-[11px] font-semibold text-slate-600 dark:text-slate-300">
                {current.shortTitle}
            </span>
        </div>
    );
}

function SkillsShowcaseDesktop({ groups }: { groups: Skill[][] }) {
    const levels = useLevels();
    const sectionRef = useRef<HTMLDivElement>(null);
    const { scrollYProgress } = useScroll({
        target: sectionRef,
        offset: ['start start', 'end end'],
    });
    const [activeLevel, setActiveLevel] = useState(0);

    // Single lightweight camera tilt rig driven by cursor position (zero React re-renders)
    const pointerX = useMotionValue(0);
    const pointerY = useMotionValue(0);
    const camRotateY = useSpring(useTransform(pointerX, [-0.5, 0.5], [-2.2, 2.2]), {
        stiffness: 120,
        damping: 22,
    });
    const camRotateX = useSpring(useTransform(pointerY, [-0.5, 0.5], [2.2, -2.2]), {
        stiffness: 120,
        damping: 22,
    });

    // Continuous background gyroscope rings scrubbed by scroll
    const outerRingRotate = useTransform(scrollYProgress, [0, 1], [0, 180]);
    const innerRingRotate = useTransform(scrollYProgress, [0, 1], [0, -140]);
    const horizonShift = useTransform(scrollYProgress, [0, 1], [0, -48]);

    useMotionValueEvent(scrollYProgress, 'change', (v) => {
        const idx = Math.min(LEVEL_COUNT - 1, Math.max(0, Math.floor((v + 0.05) * LEVEL_COUNT)));
        setActiveLevel((prev) => (prev === idx ? prev : idx));
    });

    const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
        const rect = e.currentTarget.getBoundingClientRect();
        pointerX.set((e.clientX - rect.left) / rect.width - 0.5);
        pointerY.set((e.clientY - rect.top) / rect.height - 0.5);
    };

    const handlePointerLeave = () => {
        pointerX.set(0);
        pointerY.set(0);
    };

    const handleJump = (i: number) => {
        const el = sectionRef.current;
        if (!el) return;
        const top = el.offsetTop + (i / LEVEL_COUNT) * el.offsetHeight + 12;
        window.scrollTo({ top, behavior: 'smooth' });
    };

    return (
        <section
            ref={sectionRef}
            className="relative"
            style={{ height: `${LEVEL_COUNT * 125}vh` }}>
            <div
                onPointerMove={handlePointerMove}
                onPointerLeave={handlePointerLeave}
                className="sticky top-0 h-screen overflow-hidden">
                {/* 3D Perspective Horizon Floor */}
                <div
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-x-0 bottom-0 h-[44vh] overflow-hidden opacity-35 dark:opacity-25 [mask-image:linear-gradient(to_top,black_15%,transparent_100%)]"
                    style={{ perspective: '700px' }}>
                    <div
                        className="h-[180%] w-full origin-bottom"
                        style={{ transform: 'rotateX(68deg)' }}>
                        <motion.div
                            style={{
                                y: horizonShift,
                                backgroundImage:
                                    'linear-gradient(to right, rgba(99, 102, 241, 0.28) 1px, transparent 1px), linear-gradient(to bottom, rgba(168, 85, 247, 0.28) 1px, transparent 1px)',
                                backgroundSize: '56px 56px',
                            }}
                            className="h-full w-full"
                        />
                    </div>
                </div>

                {/* Continuous Scroll-Driven Gyroscope Rings */}
                <div
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-0 flex items-center justify-center overflow-hidden">
                    <motion.div
                        style={{ rotate: outerRingRotate }}
                        className="h-[68vh] w-[68vh] rounded-full border border-dashed border-indigo-400/20 dark:border-violet-400/20"
                    />
                    <motion.div
                        style={{ rotate: innerRingRotate }}
                        className="absolute h-[52vh] w-[52vh] rounded-full border border-dotted border-fuchsia-400/25 dark:border-fuchsia-400/20"
                    />
                </div>

                {/* 3D Camera Stage Wrapper */}
                <motion.div
                    style={{
                        rotateX: camRotateX,
                        rotateY: camRotateY,
                        transformPerspective: 1200,
                    }}
                    className="relative h-full w-full">
                    {groups.map((sk, i) => (
                        <LevelLayer
                            key={i}
                            progress={scrollYProgress}
                            meta={levels[i]}
                            index={i}
                            skills={sk}
                            isActive={i === activeLevel}
                            isNear={Math.abs(i - activeLevel) <= 1}
                        />
                    ))}
                </motion.div>

                <TopChapterBar activeLevel={activeLevel} progress={scrollYProgress} />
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
