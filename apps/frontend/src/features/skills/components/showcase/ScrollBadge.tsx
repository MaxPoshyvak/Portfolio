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
    // Distribute badges smoothly in the initial 65% of the level segment
    const span = seg * 0.65;
    const step = span / Math.max(total, 1);
    const start = segStart + index * step;
    const reveal = start + step * 0.6;

    const rawOpacity = useTransform(progress, [start, reveal], [0, 1], { clamp: true });
    const rawY = useTransform(progress, [start, reveal], [36, 0], { clamp: true });
    const rawScale = useTransform(progress, [start, reveal], [0.82, 1], { clamp: true });
    const rawRotateX = useTransform(progress, [start, reveal], [14, 0], { clamp: true });

    // Apple-tuned spring physics for fluid responsiveness
    const opacity = useSpring(rawOpacity, { stiffness: 220, damping: 24, mass: 0.5 });
    const y = useSpring(rawY, { stiffness: 220, damping: 24, mass: 0.5 });
    const scale = useSpring(rawScale, { stiffness: 260, damping: 22, mass: 0.4 });
    const rotateX = useSpring(rawRotateX, { stiffness: 200, damping: 24 });

    return (
        <motion.div
            style={{
                opacity,
                y,
                scale,
                rotateX,
                perspective: 1000,
                transformStyle: 'preserve-3d',
            }}
            className="will-change-transform">
            <SkillBadge skill={skill} accent={accent} />
        </motion.div>
    );
}
