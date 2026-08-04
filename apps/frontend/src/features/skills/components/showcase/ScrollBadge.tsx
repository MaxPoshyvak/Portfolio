'use client';

import { motion, useTransform, useSpring, type MotionValue } from 'framer-motion';
import type { Skill } from '@my-app/database';
import SkillBadge from './SkillBadge';

export default function ScrollBadge({
    progress,
    levelIndex,
    index,
    total,
    skill,
    accent,
}: {
    progress: MotionValue<number>;
    levelIndex: number;
    index: number;
    total: number;
    skill: Skill;
    accent: string;
}) {
    const seg = 1 / 4;
    const segStart = levelIndex * seg;
    // Compress the reveal window into the first ~70% of the segment, so every
    // badge appears before the level's UI starts to fade out for the slide.
    const span = seg * 0.7;
    const step = span / Math.max(total, 1);
    const start = segStart + index * step;
    const reveal = start + step * 0.5;

    const o = useTransform(progress, [start, reveal], [0, 1]);
    const y = useTransform(progress, [start, reveal], [44, 0]);
    const sc = useTransform(progress, [start, reveal], [0.6, 1]);

    const opacity = useSpring(o, { stiffness: 130, damping: 22, mass: 0.6 });
    const yp = useSpring(y, { stiffness: 130, damping: 22, mass: 0.6 });
    const scale = useSpring(sc, { stiffness: 160, damping: 18, mass: 0.5 });

    return (
        <motion.div style={{ opacity, y: yp, scale }}>
            <SkillBadge skill={skill} accent={accent} />
        </motion.div>
    );
}
