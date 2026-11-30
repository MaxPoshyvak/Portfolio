'use client';

import { useEffect, useRef, useState } from 'react';
import { motion, useMotionValue, useSpring } from 'framer-motion';

export default function StickyCursor() {
    const dotSpringConfig = { stiffness: 800, damping: 35, mass: 0.1 };
    const borderSpringConfig = { stiffness: 400, damping: 30, mass: 0.2 };

    const mouseX = useMotionValue(-100);
    const mouseY = useMotionValue(-100);
    const mouseXSpring = useSpring(mouseX, dotSpringConfig);
    const mouseYSpring = useSpring(mouseY, dotSpringConfig);

    const borderX = useMotionValue(-100);
    const borderY = useMotionValue(-100);
    const borderXSpring = useSpring(borderX, borderSpringConfig);
    const borderYSpring = useSpring(borderY, borderSpringConfig);

    const [hoverSize, setHoverSize] = useState<{ width: number; height: number } | null>(null);
    const [hasMouse, setHasMouse] = useState(false);

    const activeElRef = useRef<Element | null>(null);
    const rectRef = useRef<DOMRect | null>(null);

    useEffect(() => {
        const checkPointer = window.matchMedia('(hover: hover) and (pointer: fine)').matches;
        setHasMouse(checkPointer);
    }, []);

    useEffect(() => {
        if (!hasMouse) return;

        const moveCursor = (e: MouseEvent) => {
            mouseX.set(e.clientX);
            mouseY.set(e.clientY);

            const rect = rectRef.current;
            if (rect) {
                borderX.set(rect.left + rect.width / 2);
                borderY.set(rect.top + rect.height / 2);
            } else {
                borderX.set(e.clientX);
                borderY.set(e.clientY);
            }
        };

        const handleMouseOver = (e: MouseEvent) => {
            const target = e.target as HTMLElement | null;
            const magneticEl = target?.closest?.('[data-magnetic="true"]') ?? null;

            if (magneticEl === activeElRef.current) return;
            activeElRef.current = magneticEl;

            if (magneticEl) {
                const r = magneticEl.getBoundingClientRect();
                rectRef.current = r;
                setHoverSize({ width: r.width + 16, height: r.height + 16 });
                borderX.set(r.left + r.width / 2);
                borderY.set(r.top + r.height / 2);
            } else {
                rectRef.current = null;
                setHoverSize(null);
            }
        };

        window.addEventListener('mousemove', moveCursor, { passive: true });
        window.addEventListener('mouseover', handleMouseOver, { passive: true });
        return () => {
            window.removeEventListener('mousemove', moveCursor);
            window.removeEventListener('mouseover', handleMouseOver);
        };
    }, [hasMouse, mouseX, mouseY, borderX, borderY]);

    useEffect(() => {
        if (!hasMouse) return;

        const style = document.createElement('style');
        style.innerHTML = `* { cursor: none !important; }`;
        document.head.appendChild(style);
        return () => {
            document.head.removeChild(style);
        };
    }, [hasMouse]);

    if (!hasMouse) return null;

    const isHovered = hoverSize !== null;

    return (
        <>
            {/* --- 1. РАМКА --- */}
            <motion.div
                className={`fixed top-0 left-0 pointer-events-none z-[99998] border bg-transparent ${
                    isHovered
                        ? 'border-slate-500/40 dark:border-white/40 shadow-[0_0_0_4px_rgba(0,0,0,0.03)] dark:shadow-[0_0_0_4px_rgba(255,255,255,0.05)]'
                        : 'border-purple-500/40 shadow-[0_0_8px_rgba(168,85,247,0.2)]'
                }`}
                style={{
                    x: borderXSpring,
                    y: borderYSpring,
                    translateX: '-50%',
                    translateY: '-50%',
                }}
                animate={{
                    width: hoverSize ? hoverSize.width : 32,
                    height: hoverSize ? hoverSize.height : 32,
                    borderRadius: isHovered ? '20px' : '100%',
                }}
                transition={{ type: 'spring', stiffness: 300, damping: 20 }}
            />

            {/* --- 2. ТОЧКА --- */}
            <motion.div
                className="fixed top-0 left-0 pointer-events-none z-[99999] bg-gradient-to-r from-purple-500 to-pink-500 shadow-[0_0_10px_rgba(168,85,247,0.7)]"
                style={{
                    x: mouseXSpring,
                    y: mouseYSpring,
                    translateX: '-50%',
                    translateY: '-50%',
                }}
                animate={{
                    width: isHovered ? 6 : 10,
                    height: isHovered ? 6 : 10,
                    borderRadius: '9999px',
                }}
                transition={{ type: 'spring', stiffness: 500, damping: 25 }}
            />
        </>
    );
}
