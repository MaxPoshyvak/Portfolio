'use client';

import { motion, useReducedMotion } from 'framer-motion';
import type { ReactNode } from 'react';

type Direction = 'up' | 'down' | 'left' | 'right';

interface RevealProps {
    children: ReactNode;
    className?: string;
    direction?: Direction;
    delay?: number;
    distance?: number;
    duration?: number;
    once?: boolean;
    amount?: number;
}

const EASE = [0.22, 1, 0.36, 1] as const;

export default function Reveal({
    children,
    className,
    direction = 'up',
    delay = 0,
    distance = 28,
    duration = 0.6,
    once = true,
    amount = 0.2,
}: RevealProps) {
    const reduceMotion = useReducedMotion();

    if (reduceMotion) {
        return <div className={className}>{children}</div>;
    }

    const offset = {
        up: { x: 0, y: distance },
        down: { x: 0, y: -distance },
        left: { x: distance, y: 0 },
        right: { x: -distance, y: 0 },
    }[direction];

    return (
        <motion.div
            className={className}
            initial={{ opacity: 0, ...offset }}
            whileInView={{ opacity: 1, x: 0, y: 0 }}
            viewport={{ once, amount }}
            transition={{ duration, delay, ease: EASE }}>
            {children}
        </motion.div>
    );
}
