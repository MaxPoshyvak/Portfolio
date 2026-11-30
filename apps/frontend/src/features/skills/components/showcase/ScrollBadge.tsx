'use client';

import { motion, useTransform, type MotionValue } from 'framer-motion';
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
    // Fan-in finishes smoothly within the first 52% of the stage so user has plenty of dwell time
    const span = seg * 0.52;
    const step = span / Math.max(total, 1);
    const start = segStart + seg * 0.04 + index * step;
    const reveal = start + Math.max(step * 0.85, 0.03);

    // Subtle alternating lateral sweep + depth pop (pure compositor transform + opacity)
    const lateralOffset = index % 2 === 0 ? -24 : 24;

    const opacity = useTransform(progress, [start, reveal], [0, 1], { clamp: true });
    const y = useTransform(progress, [start, reveal], [44, 0], { clamp: true });
    const x = useTransform(progress, [start, reveal], [lateralOffset, 0], { clamp: true });
    const scale = useTransform(progress, [start, reveal], [0.72, 1], { clamp: true });

    return (
        <motion.div style={{ opacity, x, y, scale }}>
            <SkillBadge skill={skill} accent={accent} />
        </motion.div>
    );
}
