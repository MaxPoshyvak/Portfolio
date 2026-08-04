'use client';

import { useEffect, useState } from 'react';
import { motion, useMotionValue, useSpring } from 'framer-motion';

export default function StickyCursor() {
    const dotSpringConfig = { stiffness: 800, damping: 35, mass: 0.1 };
    const borderSpringConfig = { stiffness: 400, damping: 30, mass: 0.2 };
    // =========================================================================

    const mouseX = useMotionValue(-100);
    const mouseY = useMotionValue(-100);
    const mouseXSpring = useSpring(mouseX, dotSpringConfig);
    const mouseYSpring = useSpring(mouseY, dotSpringConfig);

    const borderX = useMotionValue(-100);
    const borderY = useMotionValue(-100);
    const borderXSpring = useSpring(borderX, borderSpringConfig);
    const borderYSpring = useSpring(borderY, borderSpringConfig);

    const [isHovered, setIsHovered] = useState(false);
    const [rect, setRect] = useState<DOMRect | null>(null);
    const [hasMouse, setHasMouse] = useState(false);

    useEffect(() => {
        const checkPointer = window.matchMedia('(hover: hover) and (pointer: fine)').matches;
        setHasMouse(checkPointer);
    }, []);

    useEffect(() => {
        const moveCursor = (e: MouseEvent) => {
            mouseX.set(e.clientX);
            mouseY.set(e.clientY);

            if (isHovered && rect) {
                borderX.set(rect.left + rect.width / 2);
                borderY.set(rect.top + rect.height / 2);
            } else {
                borderX.set(e.clientX);
                borderY.set(e.clientY);
            }
        };

        window.addEventListener('mousemove', moveCursor);
        return () => window.removeEventListener('mousemove', moveCursor);
    }, [isHovered, rect, mouseX, mouseY, borderX, borderY]);

    useEffect(() => {
        const handleMouseOver = (e: MouseEvent) => {
            const target = e.target as HTMLElement;
            const magneticEl = target.closest('[data-magnetic="true"]');

            if (magneticEl) {
                setRect(magneticEl.getBoundingClientRect());
                setIsHovered(true);
            } else {
                setIsHovered(false);
                setRect(null);
            }
        };

        window.addEventListener('mouseover', handleMouseOver);
        return () => window.removeEventListener('mouseover', handleMouseOver);
    }, []);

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

    return (
        <>
            {/* --- 1. РАМКА --- */}
            <motion.div
                className={`fixed top-0 left-0 pointer-events-none z-[99998] border bg-transparent ${
                    isHovered
                        ? // НАВЕДЕНО НА КНОПКУ:
                          // Світла тема: темно-сіра рамка (border-slate-500/40)
                          // Темна тема: світла рамка (dark:border-white/40)
                          'border-slate-500/40 dark:border-white/40 shadow-[0_0_0_4px_rgba(0,0,0,0.03)] dark:shadow-[0_0_0_4px_rgba(255,255,255,0.05)]'
                        : // ЗВИЧАЙНИЙ СТАН:
                          // Легкий фіолетовий відтінок і тінь (адаптовано для обох тем)
                          'border-purple-500/40 shadow-[0_0_8px_rgba(168,85,247,0.2)]'
                }`}
                style={{
                    x: borderXSpring,
                    y: borderYSpring,
                    translateX: '-50%',
                    translateY: '-50%',
                }}
                animate={{
                    width: isHovered && rect ? rect.width + 16 : 32,
                    height: isHovered && rect ? rect.height + 16 : 32,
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
                    // Робимо точку трішки меншою при наведенні на кнопку, щоб виглядало акуратніше
                    width: isHovered ? 6 : 10,
                    height: isHovered ? 6 : 10,
                    borderRadius: '9999px',
                }}
                transition={{ type: 'spring', stiffness: 500, damping: 25 }}
            />
        </>
    );
}
