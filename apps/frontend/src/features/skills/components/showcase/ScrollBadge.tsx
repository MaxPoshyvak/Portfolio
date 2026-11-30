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
    // Distribute badges smoothly in the initial 65% of the level segment
    const span = seg * 0.65;
    const step = span / Math.max(total, 1);
    const start = segStart + index * step;
    const reveal = start + step * 0.6;

    const opacity = useTransform(progress, [start, reveal], [0, 1], { clamp: true });
    const y = useTransform(progress, [start, reveal], [28, 0], { clamp: true });
    const scale = useTransform(progress, [start, reveal], [0.88, 1], { clamp: true });

    return (
        <motion.div style={{ opacity, y, scale }}>
            <SkillBadge skill={skill} accent={accent} />
        </motion.div>
    );
}
