'use client';

import { useId } from 'react';
import { motion, type MotionValue, useTransform } from 'framer-motion';
import type { LevelMeta } from './levels';

interface AppleStageProps {
    variant: LevelMeta['scene'];
    accent: string;
    glow: string;
    progress: MotionValue<number>;
    levelIndex: number;
    isActive?: boolean;
    staticMode?: boolean;
    className?: string;
}

const GLOW_RADIALS: Record<LevelMeta['scene'], string> = {
    interface:
        'radial-gradient(circle, rgba(56, 189, 248, 0.24) 0%, rgba(99, 102, 241, 0.16) 40%, rgba(139, 92, 246, 0) 70%)',
    room:
        'radial-gradient(circle, rgba(56, 189, 248, 0.24) 0%, rgba(99, 102, 241, 0.16) 40%, rgba(139, 92, 246, 0) 70%)',
    fullstack:
        'radial-gradient(circle, rgba(139, 92, 246, 0.24) 0%, rgba(168, 85, 247, 0.16) 40%, rgba(217, 70, 239, 0) 70%)',
    desk:
        'radial-gradient(circle, rgba(139, 92, 246, 0.24) 0%, rgba(168, 85, 247, 0.16) 40%, rgba(217, 70, 239, 0) 70%)',
    data:
        'radial-gradient(circle, rgba(217, 70, 239, 0.24) 0%, rgba(236, 72, 153, 0.16) 40%, rgba(244, 63, 94, 0) 70%)',
    server:
        'radial-gradient(circle, rgba(217, 70, 239, 0.24) 0%, rgba(236, 72, 153, 0.16) 40%, rgba(244, 63, 94, 0) 70%)',
    cloud:
        'radial-gradient(circle, rgba(99, 102, 241, 0.24) 0%, rgba(217, 70, 239, 0.16) 40%, rgba(236, 72, 153, 0) 70%)',
    network:
        'radial-gradient(circle, rgba(99, 102, 241, 0.24) 0%, rgba(217, 70, 239, 0.16) 40%, rgba(236, 72, 153, 0) 70%)',
};

/* ----------------- Sub-scenes per level ----------------- */

/** Scene 1: Modern Web & Responsive Viewport Matrix */
function InterfaceScene({ gradId, isActive }: { gradId: string; isActive: boolean }) {
    return (
        <g className="transition-opacity duration-700">
            {/* Ambient responsive coordinate grid */}
            <g opacity={0.35} stroke="currentColor" strokeWidth={1} strokeDasharray="3 6">
                <line x1="200" y1="200" x2="1000" y2="200" />
                <line x1="200" y1="400" x2="1000" y2="400" />
                <line x1="200" y1="600" x2="1000" y2="600" />
                <line x1="350" y1="120" x2="350" y2="680" />
                <line x1="600" y1="120" x2="600" y2="680" />
                <line x1="850" y1="120" x2="850" y2="680" />
            </g>

            {/* Central Precision Canvas Frame (Apple Glass Window) */}
            <rect
                x="300"
                y="220"
                width="600"
                height="380"
                rx="24"
                fill="none"
                stroke={`url(#${gradId})`}
                strokeWidth={2}
                strokeOpacity={0.6}
            />

            {/* Inner responsive frame */}
            <rect
                x="330"
                y="260"
                width="540"
                height="310"
                rx="16"
                fill="none"
                stroke="currentColor"
                strokeWidth={1.2}
                strokeOpacity={0.25}
            />

            {/* Window control dots (macOS style) */}
            <circle cx="340" cy="242" r="4.5" fill="currentColor" opacity={0.3} />
            <circle cx="356" cy="242" r="4.5" fill="currentColor" opacity={0.3} />
            <circle cx="372" cy="242" r="4.5" fill="currentColor" opacity={0.3} />

            {/* Floating Component Nodes */}
            <rect x="360" y="290" width="180" height="90" rx="12" fill="currentColor" opacity={0.06} />
            <rect x="560" y="290" width="280" height="90" rx="12" fill="currentColor" opacity={0.06} />
            <rect x="360" y="400" width="480" height="140" rx="12" fill="currentColor" opacity={0.04} />

            {/* Animated Laser Scan line wrapped in motion group */}
            <motion.g
                animate={isActive ? { y: [0, 310, 0] } : undefined}
                transition={{ duration: 4.5, repeat: Infinity, ease: 'easeInOut' }}>
                <line
                    x1="330"
                    y1="260"
                    x2="870"
                    y2="260"
                    stroke={`url(#${gradId})`}
                    strokeWidth={2}
                    opacity={0.7}
                />
            </motion.g>

            {/* Floating Corner Crosshairs */}
            <g stroke={`url(#${gradId})`} strokeWidth={2} opacity={0.8}>
                <path d="M 285 240 L 285 205 L 320 205" fill="none" />
                <path d="M 915 240 L 915 205 L 880 205" fill="none" />
                <path d="M 285 580 L 285 615 L 320 615" fill="none" />
                <path d="M 915 580 L 915 615 L 880 615" fill="none" />
            </g>
        </g>
    );
}

/** Scene 2: High-Speed Full-Stack Engine & Reactive Bus */
function FullStackScene({ gradId, isActive }: { gradId: string; isActive: boolean }) {
    return (
        <g className="transition-opacity duration-700">
            {/* Dual Processing Silicon Dies */}
            {/* Left Die: Client Engine */}
            <g transform="translate(240, 260)">
                <rect
                    width="260"
                    height="280"
                    rx="28"
                    fill="none"
                    stroke={`url(#${gradId})`}
                    strokeWidth={2}
                    strokeOpacity={0.65}
                />
                <rect x="18" y="18" width="224" height="244" rx="20" fill="currentColor" opacity={0.05} />
                <text x="130" y="145" textAnchor="middle" fill="currentColor" fontSize="13" fontWeight="700" letterSpacing="0.1em" opacity={0.75}>
                    CLIENT CORE
                </text>
                <text x="130" y="165" textAnchor="middle" fill="currentColor" fontSize="11" opacity={0.4}>
                    REACT · NEXT.JS
                </text>
                {/* Circuit pins */}
                {[-10, 20, 50, 80, 110, 140, 170, 200, 230, 260].map((py, i) => (
                    <line key={i} x1="260" y1={py} x2="280" y2={py} stroke="currentColor" strokeWidth={1.5} opacity={0.4} />
                ))}
            </g>

            {/* Right Die: Server Engine */}
            <g transform="translate(700, 260)">
                <rect
                    width="260"
                    height="280"
                    rx="28"
                    fill="none"
                    stroke={`url(#${gradId})`}
                    strokeWidth={2}
                    strokeOpacity={0.65}
                />
                <rect x="18" y="18" width="224" height="244" rx="20" fill="currentColor" opacity={0.05} />
                <text x="130" y="145" textAnchor="middle" fill="currentColor" fontSize="13" fontWeight="700" letterSpacing="0.1em" opacity={0.75}>
                    SERVER ENGINE
                </text>
                <text x="130" y="165" textAnchor="middle" fill="currentColor" fontSize="11" opacity={0.4}>
                    NODE · REST · SSR
                </text>
                {/* Circuit pins */}
                {[-10, 20, 50, 80, 110, 140, 170, 200, 230, 260].map((py, i) => (
                    <line key={i} x1="-20" y1={py} x2="0" y2={py} stroke="currentColor" strokeWidth={1.5} opacity={0.4} />
                ))}
            </g>

            {/* High-Speed Interconnect Bus (Highways between Dies) */}
            <path d="M 520 340 H 680" stroke={`url(#${gradId})`} strokeWidth={3} strokeOpacity={0.8} />
            <path d="M 520 400 H 680" stroke={`url(#${gradId})`} strokeWidth={3} strokeOpacity={0.8} />
            <path d="M 520 460 H 680" stroke={`url(#${gradId})`} strokeWidth={3} strokeOpacity={0.8} />

            {/* Central Bus Arbiter / Hologram node */}
            <circle cx="600" cy="400" r="32" fill="none" stroke={`url(#${gradId})`} strokeWidth={2} />
            <circle cx="600" cy="400" r="16" fill="currentColor" opacity={0.12} />

            {/* Real-time Data Packets traveling along the bus */}
            {[
                { y: 340, dur: 1.8, delay: 0 },
                { y: 400, dur: 2.2, delay: 0.6 },
                { y: 460, dur: 1.5, delay: 1.1 },
            ].map((pkt, i) => (
                <motion.g
                    key={i}
                    animate={isActive ? { x: [0, 160] } : undefined}
                    transition={{ duration: pkt.dur, repeat: Infinity, delay: pkt.delay, ease: 'easeInOut' }}>
                    <circle cx={520} cy={pkt.y} r={5} fill={`url(#${gradId})`} />
                </motion.g>
            ))}
        </g>
    );
}

/** Scene 3: Silicon Data Engine & Cryptographic Vault */
function DataScene({ gradId, isActive }: { gradId: string; isActive: boolean }) {
    return (
        <g className="transition-opacity duration-700">
            {/* Hexagonal Security Vault in center */}
            <g transform="translate(600, 400)">
                <polygon
                    points="0,-160 140,-80 140,80 0,160 -140,80 -140,-80"
                    fill="none"
                    stroke={`url(#${gradId})`}
                    strokeWidth={2.5}
                    strokeOpacity={0.7}
                />
                <polygon
                    points="0,-130 115,-65 115,65 0,130 -115,65 -115,-65"
                    fill="currentColor"
                    opacity={0.04}
                />

                {/* Concentric rotating security rings */}
                <motion.circle
                    r={95}
                    fill="none"
                    stroke="currentColor"
                    strokeWidth={1}
                    strokeDasharray="12 16"
                    opacity={0.4}
                    style={{ transformBox: 'fill-box', transformOrigin: 'center' }}
                    animate={isActive ? { rotate: 360 } : undefined}
                    transition={{ duration: 30, repeat: Infinity, ease: 'linear' }}
                />
                <motion.circle
                    r={60}
                    fill="none"
                    stroke={`url(#${gradId})`}
                    strokeWidth={1.5}
                    strokeDasharray="8 8"
                    opacity={0.7}
                    style={{ transformBox: 'fill-box', transformOrigin: 'center' }}
                    animate={isActive ? { rotate: -360 } : undefined}
                    transition={{ duration: 20, repeat: Infinity, ease: 'linear' }}
                />
            </g>

            {/* Left & Right Cylindrical Data Nodes */}
            {/* Left node (Postgres) */}
            <g transform="translate(260, 310)">
                <ellipse cx="60" cy="30" rx="60" ry="24" fill="none" stroke={`url(#${gradId})`} strokeWidth={2} opacity={0.8} />
                <path d="M 0 30 V 130 C 0 150, 120 150, 120 130 V 30" fill="currentColor" opacity={0.06} stroke="currentColor" strokeWidth={1.5} />
                <ellipse cx="60" cy="80" rx="60" ry="24" fill="none" stroke="currentColor" strokeWidth={1} strokeDasharray="4 6" opacity={0.4} />
                <ellipse cx="60" cy="130" rx="60" ry="24" fill="none" stroke={`url(#${gradId})`} strokeWidth={2} opacity={0.8} />
                <path d="M 120 80 Q 200 80 460 360" fill="none" stroke="currentColor" strokeWidth={1.5} strokeDasharray="6 6" opacity={0.4} />
            </g>

            {/* Right node (Prisma ORM & Docker) */}
            <g transform="translate(820, 310)">
                <ellipse cx="60" cy="30" rx="60" ry="24" fill="none" stroke={`url(#${gradId})`} strokeWidth={2} opacity={0.8} />
                <path d="M 0 30 V 130 C 0 150, 120 150, 120 130 V 30" fill="currentColor" opacity={0.06} stroke="currentColor" strokeWidth={1.5} />
                <ellipse cx="60" cy="80" rx="60" ry="24" fill="none" stroke="currentColor" strokeWidth={1} strokeDasharray="4 6" opacity={0.4} />
                <ellipse cx="60" cy="130" rx="60" ry="24" fill="none" stroke={`url(#${gradId})`} strokeWidth={2} opacity={0.8} />
                <path d="M 0 80 Q -80 80 -100 360" fill="none" stroke="currentColor" strokeWidth={1.5} strokeDasharray="6 6" opacity={0.4} />
            </g>
        </g>
    );
}

/** Scene 4: Global Mesh, Constellation & Production Scale */
function CloudScene({ gradId, isActive }: { gradId: string; isActive: boolean }) {
    const orbitNodes = [
        { cx: 320, cy: 260, r: 8, label: 'US-EAST' },
        { cx: 880, cy: 260, r: 8, label: 'EU-CENTRAL' },
        { cx: 600, cy: 190, r: 10, label: 'EDGE-PRIMARY' },
        { cx: 400, cy: 560, r: 7, label: 'AP-NORTHEAST' },
        { cx: 800, cy: 560, r: 7, label: 'SA-EAST' },
    ];

    return (
        <g className="transition-opacity duration-700">
            {/* Global Concentric Orbital Rings */}
            <g transform="translate(600, 400)">
                <ellipse rx="480" ry="220" fill="none" stroke={`url(#${gradId})`} strokeWidth={1.5} strokeDasharray="8 8" opacity={0.4} />
                <ellipse rx="360" ry="160" fill="none" stroke="currentColor" strokeWidth={1.2} opacity={0.25} />
                <ellipse rx="220" ry="95" fill="none" stroke={`url(#${gradId})`} strokeWidth={2} opacity={0.6} />

                {/* High-availability central telemetry beacon */}
                <circle r="44" fill="none" stroke={`url(#${gradId})`} strokeWidth={2} />
                <circle r="20" fill="currentColor" opacity={0.15} />
                <motion.circle
                    r="44"
                    fill="none"
                    stroke={`url(#${gradId})`}
                    strokeWidth={2}
                    style={{ transformBox: 'fill-box', transformOrigin: 'center' }}
                    initial={{ scale: 1, opacity: 0.8 }}
                    animate={isActive ? { scale: [1, 2.5], opacity: [0.8, 0] } : undefined}
                    transition={{ duration: 2.8, repeat: Infinity, ease: 'easeOut' }}
                />
            </g>

            {/* Constellation Link Pathways */}
            {orbitNodes.map((n, i) => (
                <g key={i}>
                    <line x1="600" y1="400" x2={n.cx} y2={n.cy} stroke={`url(#${gradId})`} strokeWidth={1.5} opacity={0.35} />
                    <circle cx={n.cx} cy={n.cy} r={n.r + 8} fill="currentColor" opacity={0.06} />
                    <circle cx={n.cx} cy={n.cy} r={n.r} fill="none" stroke={`url(#${gradId})`} strokeWidth={2} />
                    <motion.circle
                        cx={n.cx}
                        cy={n.cy}
                        r={n.r - 2}
                        fill={`url(#${gradId})`}
                        animate={isActive ? { opacity: [0.4, 1, 0.4] } : undefined}
                        transition={{ duration: 2, repeat: Infinity, delay: i * 0.4 }}
                    />
                </g>
            ))}
        </g>
    );
}

export default function AppleStage({
    variant,
    progress,
    levelIndex,
    isActive = true,
    staticMode = false,
    className = '',
}: AppleStageProps) {
    const rawId = useId();
    const gradId = `apple-stage-grad-${rawId.replace(/:/g, '')}`;

    const seg = 1 / 4;
    const enter = levelIndex * seg;
    const exit = (levelIndex + 1) * seg;
    const fade = 0.05;

    let sInputs: number[];
    let sOutputs: number[];
    let oInputs: number[];
    let oOutputs: number[];

    if (levelIndex === 0) {
        sInputs = [0, exit - fade, exit, 1];
        sOutputs = [1.0, 1.0, 1.06, 1.06];
        oInputs = [0, exit - fade, exit, 1];
        oOutputs = [1, 1, 0, 0];
    } else if (levelIndex === 3) {
        sInputs = [0, enter, enter + fade, 1];
        sOutputs = [0.94, 0.94, 1.0, 1.0];
        oInputs = [0, enter, enter + fade, 1];
        oOutputs = [0, 0, 1, 1];
    } else {
        sInputs = [0, enter, enter + fade, exit - fade, exit, 1];
        sOutputs = [0.94, 0.94, 1.0, 1.0, 1.06, 1.06];
        oInputs = [0, enter, enter + fade, exit - fade, exit, 1];
        oOutputs = [0, 0, 1, 1, 0, 0];
    }

    const scale = useTransform(progress, sInputs, sOutputs, { clamp: true });
    const opacity = useTransform(progress, oInputs, oOutputs, { clamp: true });

    const stageContent = (
        <>
            {/* GPU-free Studio Lighting Ambient Glow */}
            <div
                className="pointer-events-none absolute left-1/2 top-1/2 h-[85vh] w-[85vh] -translate-x-1/2 -translate-y-1/2 rounded-full"
                style={{ background: GLOW_RADIALS[variant] }}
            />

            {/* Apple Precision Dot Matrix Grid */}
            <div
                className="absolute inset-0 opacity-[0.07] dark:opacity-[0.14] [mask-image:radial-gradient(ellipse_at_center,black_40%,transparent_75%)]"
                style={{
                    backgroundImage: `radial-gradient(currentColor 1.2px, transparent 1.2px)`,
                    backgroundSize: '28px 28px',
                }}
            />

            {/* Cinematic High-Tech Architectural SVG Layer */}
            <svg
                viewBox="0 0 1200 800"
                preserveAspectRatio="xMidYMid meet"
                className="absolute inset-0 h-full w-full text-slate-400 dark:text-slate-600">
                <defs>
                    <linearGradient id={gradId} x1="0%" y1="0%" x2="100%" y2="100%">
                        <stop offset="0%" stopColor="#38bdf8" />
                        <stop offset="50%" stopColor="#a855f7" />
                        <stop offset="100%" stopColor="#ec4899" />
                    </linearGradient>
                </defs>

                {(variant === 'interface' || variant === 'room') && <InterfaceScene gradId={gradId} isActive={isActive} />}
                {(variant === 'fullstack' || variant === 'desk') && <FullStackScene gradId={gradId} isActive={isActive} />}
                {(variant === 'data' || variant === 'server') && <DataScene gradId={gradId} isActive={isActive} />}
                {(variant === 'cloud' || variant === 'network') && <CloudScene gradId={gradId} isActive={isActive} />}
            </svg>
        </>
    );

    if (staticMode) {
        return <div className={`pointer-events-none absolute inset-0 overflow-hidden ${className}`}>{stageContent}</div>;
    }

    return (
        <motion.div
            style={{ scale, opacity }}
            className={`pointer-events-none absolute inset-0 overflow-hidden ${className}`}>
            {stageContent}
        </motion.div>
    );
}
