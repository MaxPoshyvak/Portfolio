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
        'radial-gradient(circle, rgba(56, 189, 248, 0.28) 0%, rgba(99, 102, 241, 0.18) 38%, rgba(139, 92, 246, 0) 70%)',
    room:
        'radial-gradient(circle, rgba(56, 189, 248, 0.28) 0%, rgba(99, 102, 241, 0.18) 38%, rgba(139, 92, 246, 0) 70%)',
    fullstack:
        'radial-gradient(circle, rgba(139, 92, 246, 0.28) 0%, rgba(168, 85, 247, 0.18) 38%, rgba(217, 70, 239, 0) 70%)',
    desk:
        'radial-gradient(circle, rgba(139, 92, 246, 0.28) 0%, rgba(168, 85, 247, 0.18) 38%, rgba(217, 70, 239, 0) 70%)',
    data:
        'radial-gradient(circle, rgba(217, 70, 239, 0.28) 0%, rgba(236, 72, 153, 0.18) 38%, rgba(244, 63, 94, 0) 70%)',
    server:
        'radial-gradient(circle, rgba(217, 70, 239, 0.28) 0%, rgba(236, 72, 153, 0.18) 38%, rgba(244, 63, 94, 0) 70%)',
    cloud:
        'radial-gradient(circle, rgba(99, 102, 241, 0.28) 0%, rgba(217, 70, 239, 0.18) 38%, rgba(236, 72, 153, 0) 70%)',
    network:
        'radial-gradient(circle, rgba(99, 102, 241, 0.28) 0%, rgba(217, 70, 239, 0.18) 38%, rgba(236, 72, 153, 0) 70%)',
};

/* ----------------- Sub-scenes per level ----------------- */

/** Scene 1: Modern Web & Spatial Viewport Architecture */
function InterfaceScene({
    gradId,
    isActive,
    splitOffset,
}: {
    gradId: string;
    isActive: boolean;
    splitOffset: MotionValue<number>;
}) {
    const leftCardX = useTransform(splitOffset, (v) => -v);
    const rightCardX = useTransform(splitOffset, (v) => v);

    return (
        <g>
            {/* Precision Blueprint Grid */}
            <g opacity={0.25} stroke="currentColor" strokeWidth={1} strokeDasharray="3 8">
                <line x1="160" y1="180" x2="1040" y2="180" />
                <line x1="160" y1="400" x2="1040" y2="400" />
                <line x1="160" y1="620" x2="1040" y2="620" />
                <line x1="300" y1="100" x2="300" y2="700" />
                <line x1="600" y1="100" x2="600" y2="700" />
                <line x1="900" y1="100" x2="900" y2="700" />
            </g>

            {/* Back Floating Glass Window */}
            <motion.g style={{ x: leftCardX }}>
                <rect
                    x="150"
                    y="190"
                    width="340"
                    height="240"
                    rx="22"
                    fill="currentColor"
                    fillOpacity={0.04}
                    stroke={`url(#${gradId})`}
                    strokeWidth={1.6}
                    strokeOpacity={0.5}
                />
                <rect x="174" y="226" width="120" height="16" rx="8" fill={`url(#${gradId})`} opacity={0.35} />
                <rect x="174" y="258" width="292" height="72" rx="12" fill="currentColor" opacity={0.06} />
                <rect x="174" y="346" width="180" height="58" rx="12" fill="currentColor" opacity={0.05} />
            </motion.g>

            {/* Right Floating Responsive Mobile Frame */}
            <motion.g style={{ x: rightCardX }}>
                <rect
                    x="770"
                    y="230"
                    width="240"
                    height="360"
                    rx="28"
                    fill="currentColor"
                    fillOpacity={0.04}
                    stroke={`url(#${gradId})`}
                    strokeWidth={1.8}
                    strokeOpacity={0.55}
                />
                <rect x="855" y="246" width="70" height="6" rx="3" fill="currentColor" opacity={0.25} />
                <rect x="796" y="276" width="188" height="110" rx="14" fill={`url(#${gradId})`} opacity={0.14} />
                <rect x="796" y="402" width="188" height="46" rx="10" fill="currentColor" opacity={0.07} />
                <rect x="796" y="460" width="120" height="46" rx="10" fill="currentColor" opacity={0.05} />
            </motion.g>

            {/* Central Hero Viewport */}
            <rect
                x="280"
                y="180"
                width="640"
                height="420"
                rx="28"
                fill="currentColor"
                fillOpacity={0.03}
                stroke={`url(#${gradId})`}
                strokeWidth={2.2}
                strokeOpacity={0.75}
            />
            <rect
                x="312"
                y="224"
                width="576"
                height="344"
                rx="18"
                fill="none"
                stroke="currentColor"
                strokeWidth={1.2}
                strokeOpacity={0.25}
            />

            {/* Window control dots */}
            <circle cx="322" cy="204" r="5" fill="#fb7185" opacity={0.75} />
            <circle cx="340" cy="204" r="5" fill="#fbbf24" opacity={0.75} />
            <circle cx="358" cy="204" r="5" fill="#34d399" opacity={0.75} />

            {/* Bento blocks inside central frame */}
            <rect x="342" y="254" width="210" height="110" rx="14" fill="currentColor" opacity={0.06} />
            <rect x="570" y="254" width="288" height="110" rx="14" fill="currentColor" opacity={0.06} />
            <rect x="342" y="382" width="516" height="154" rx="14" fill="currentColor" opacity={0.04} />

            {/* Animated Laser Scan Sweep */}
            <motion.g
                animate={isActive ? { y: [0, 340, 0] } : undefined}
                transition={{ duration: 4.2, repeat: Infinity, ease: 'easeInOut' }}>
                <line
                    x1="314"
                    y1="226"
                    x2="886"
                    y2="226"
                    stroke={`url(#${gradId})`}
                    strokeWidth={2.5}
                    opacity={0.85}
                />
            </motion.g>

            {/* Corner Crosshairs */}
            <g stroke={`url(#${gradId})`} strokeWidth={2.4} opacity={0.85}>
                <path d="M 262 206 L 262 162 L 306 162" fill="none" />
                <path d="M 938 206 L 938 162 L 894 162" fill="none" />
                <path d="M 262 574 L 262 618 L 306 618" fill="none" />
                <path d="M 938 574 L 938 618 L 894 618" fill="none" />
            </g>
        </g>
    );
}

/** Scene 2: High-Speed Full-Stack Engine & Reactive Bus */
function FullStackScene({
    gradId,
    isActive,
    coreShift,
    reactorRotate,
}: {
    gradId: string;
    isActive: boolean;
    coreShift: MotionValue<number>;
    reactorRotate: MotionValue<number>;
}) {
    const leftX = useTransform(coreShift, (v) => 190 - v);
    const rightX = useTransform(coreShift, (v) => 730 + v);

    return (
        <g>
            {/* Left Die: Client Engine */}
            <g transform="translate(0, 245)">
            <motion.g style={{ x: leftX }}>
                <rect
                    width="280"
                    height="310"
                    rx="30"
                    fill="currentColor"
                    fillOpacity={0.03}
                    stroke={`url(#${gradId})`}
                    strokeWidth={2.2}
                    strokeOpacity={0.8}
                />
                <rect x="20" y="20" width="240" height="270" rx="20" fill="currentColor" opacity={0.05} />
                <text
                    x="140"
                    y="150"
                    textAnchor="middle"
                    fill="currentColor"
                    fontSize="14"
                    fontWeight="700"
                    letterSpacing="0.14em"
                    opacity={0.8}>
                    CLIENT CORE
                </text>
                <text x="140" y="174" textAnchor="middle" fill="currentColor" fontSize="11" opacity={0.45}>
                    REACT · NEXT.JS · MOTION
                </text>
                {[30, 65, 100, 135, 170, 205, 240, 275].map((py, i) => (
                    <line key={i} x1="280" y1={py} x2="306" y2={py} stroke={`url(#${gradId})`} strokeWidth={2} opacity={0.55} />
                ))}
            </motion.g>
            </g>

            {/* Right Die: Server Engine */}
            <g transform="translate(0, 245)">
            <motion.g style={{ x: rightX }}>
                <rect
                    width="280"
                    height="310"
                    rx="30"
                    fill="currentColor"
                    fillOpacity={0.03}
                    stroke={`url(#${gradId})`}
                    strokeWidth={2.2}
                    strokeOpacity={0.8}
                />
                <rect x="20" y="20" width="240" height="270" rx="20" fill="currentColor" opacity={0.05} />
                <text
                    x="140"
                    y="150"
                    textAnchor="middle"
                    fill="currentColor"
                    fontSize="14"
                    fontWeight="700"
                    letterSpacing="0.14em"
                    opacity={0.8}>
                    SERVER ENGINE
                </text>
                <text x="140" y="174" textAnchor="middle" fill="currentColor" fontSize="11" opacity={0.45}>
                    NESTJS · REST · TYPES
                </text>
                {[30, 65, 100, 135, 170, 205, 240, 275].map((py, i) => (
                    <line key={i} x1="-26" y1={py} x2="0" y2={py} stroke={`url(#${gradId})`} strokeWidth={2} opacity={0.55} />
                ))}
            </motion.g>
            </g>

            {/* Interconnect Bus Highways */}
            <path d="M 480 330 H 720" stroke={`url(#${gradId})`} strokeWidth={3} strokeOpacity={0.75} />
            <path d="M 480 400 H 720" stroke={`url(#${gradId})`} strokeWidth={3.5} strokeOpacity={0.9} />
            <path d="M 480 470 H 720" stroke={`url(#${gradId})`} strokeWidth={3} strokeOpacity={0.75} />

            {/* Central Scroll-Rotating Sync Reactor */}
            <g transform="translate(600, 400)">
                <motion.circle
                    r="56"
                    fill="none"
                    stroke={`url(#${gradId})`}
                    strokeWidth={2}
                    strokeDasharray="10 8"
                    style={{ rotate: reactorRotate, transformBox: 'fill-box', transformOrigin: 'center' }}
                />
                <circle r="34" fill="currentColor" fillOpacity={0.05} stroke={`url(#${gradId})`} strokeWidth={2.5} />
                <circle r="14" fill={`url(#${gradId})`} opacity={0.75} />
            </g>

            {/* Real-time Data Packets */}
            {[
                { y: 330, dur: 1.6, delay: 0 },
                { y: 400, dur: 2.0, delay: 0.45 },
                { y: 470, dur: 1.4, delay: 0.9 },
            ].map((pkt, i) => (
                <motion.g
                    key={i}
                    animate={isActive ? { x: [0, 240] } : undefined}
                    transition={{ duration: pkt.dur, repeat: Infinity, delay: pkt.delay, ease: 'easeInOut' }}>
                    <circle cx={480} cy={pkt.y} r={5.5} fill={`url(#${gradId})`} />
                </motion.g>
            ))}
        </g>
    );
}

/** Scene 3: Silicon Data Engine & Cryptographic Vault */
function DataScene({
    gradId,
    isActive,
    ringRotate,
}: {
    gradId: string;
    isActive: boolean;
    ringRotate: MotionValue<number>;
}) {
    const reverseRingRotate = useTransform(ringRotate, (v) => -v * 1.4);

    return (
        <g>
            {/* Hexagonal Security Vault in center */}
            <g transform="translate(600, 400)">
                <polygon
                    points="0,-180 156,-90 156,90 0,180 -156,90 -156,-90"
                    fill="currentColor"
                    fillOpacity={0.02}
                    stroke={`url(#${gradId})`}
                    strokeWidth={2.6}
                    strokeOpacity={0.85}
                />
                <polygon
                    points="0,-142 123,-71 123,71 0,142 -123,71 -123,-71"
                    fill="currentColor"
                    opacity={0.05}
                    stroke="currentColor"
                    strokeWidth={1}
                    strokeOpacity={0.25}
                />

                {/* Scroll-driven concentric rings */}
                <motion.circle
                    r={105}
                    fill="none"
                    stroke="currentColor"
                    strokeWidth={1.5}
                    strokeDasharray="14 14"
                    opacity={0.5}
                    style={{ rotate: ringRotate, transformBox: 'fill-box', transformOrigin: 'center' }}
                />
                <motion.circle
                    r={72}
                    fill="none"
                    stroke={`url(#${gradId})`}
                    strokeWidth={2.2}
                    strokeDasharray="10 8"
                    opacity={0.85}
                    style={{ rotate: reverseRingRotate, transformBox: 'fill-box', transformOrigin: 'center' }}
                />

                {/* Active lock core */}
                <motion.circle
                    r={28}
                    fill={`url(#${gradId})`}
                    fillOpacity={0.18}
                    stroke={`url(#${gradId})`}
                    strokeWidth={2}
                    animate={isActive ? { scale: [1, 1.12, 1] } : undefined}
                    transition={{ duration: 2.6, repeat: Infinity, ease: 'easeInOut' }}
                    style={{ transformBox: 'fill-box', transformOrigin: 'center' }}
                />
            </g>

            {/* Left Cylinder Node (PostgreSQL) */}
            <g transform="translate(210, 290)">
                <ellipse cx="70" cy="30" rx="70" ry="26" fill="none" stroke={`url(#${gradId})`} strokeWidth={2.2} opacity={0.85} />
                <path d="M 0 30 V 170 C 0 194, 140 194, 140 170 V 30" fill="currentColor" opacity={0.06} stroke="currentColor" strokeWidth={1.6} />
                <ellipse cx="70" cy="100" rx="70" ry="26" fill="none" stroke="currentColor" strokeWidth={1.2} strokeDasharray="5 6" opacity={0.45} />
                <ellipse cx="70" cy="170" rx="70" ry="26" fill="none" stroke={`url(#${gradId})`} strokeWidth={2.2} opacity={0.85} />
                <path d="M 140 100 Q 220 100 250 110" fill="none" stroke={`url(#${gradId})`} strokeWidth={2} strokeDasharray="6 6" opacity={0.65} />
            </g>

            {/* Right Cylinder Node (Prisma & Cache) */}
            <g transform="translate(850, 290)">
                <ellipse cx="70" cy="30" rx="70" ry="26" fill="none" stroke={`url(#${gradId})`} strokeWidth={2.2} opacity={0.85} />
                <path d="M 0 30 V 170 C 0 194, 140 194, 140 170 V 30" fill="currentColor" opacity={0.06} stroke="currentColor" strokeWidth={1.6} />
                <ellipse cx="70" cy="100" rx="70" ry="26" fill="none" stroke="currentColor" strokeWidth={1.2} strokeDasharray="5 6" opacity={0.45} />
                <ellipse cx="70" cy="170" rx="70" ry="26" fill="none" stroke={`url(#${gradId})`} strokeWidth={2.2} opacity={0.85} />
                <path d="M 0 100 Q -80 100 -110 110" fill="none" stroke={`url(#${gradId})`} strokeWidth={2} strokeDasharray="6 6" opacity={0.65} />
            </g>
        </g>
    );
}

/** Scene 4: Global Mesh, Constellation & Production Scale */
function CloudScene({
    gradId,
    isActive,
    meshScale,
}: {
    gradId: string;
    isActive: boolean;
    meshScale: MotionValue<number>;
}) {
    const orbitNodes = [
        { cx: 290, cy: 250, r: 9, label: 'US-EAST' },
        { cx: 910, cy: 250, r: 9, label: 'EU-CENTRAL' },
        { cx: 600, cy: 165, r: 11, label: 'EDGE-PRIMARY' },
        { cx: 360, cy: 575, r: 8, label: 'AP-NORTHEAST' },
        { cx: 840, cy: 575, r: 8, label: 'SA-EAST' },
    ];

    return (
        <motion.g style={{ scale: meshScale, transformBox: 'fill-box', transformOrigin: 'center' }}>
            {/* Global Concentric Orbital Rings */}
            <g transform="translate(600, 400)">
                <ellipse rx="500" ry="230" fill="none" stroke={`url(#${gradId})`} strokeWidth={1.8} strokeDasharray="10 8" opacity={0.45} />
                <ellipse rx="370" ry="165" fill="none" stroke="currentColor" strokeWidth={1.3} opacity={0.28} />
                <ellipse rx="230" ry="100" fill="none" stroke={`url(#${gradId})`} strokeWidth={2.2} opacity={0.7} />

                {/* High-availability central telemetry beacon */}
                <circle r="46" fill="currentColor" fillOpacity={0.04} stroke={`url(#${gradId})`} strokeWidth={2.4} />
                <circle r="20" fill={`url(#${gradId})`} opacity={0.35} />
                <motion.circle
                    r="46"
                    fill="none"
                    stroke={`url(#${gradId})`}
                    strokeWidth={2}
                    style={{ transformBox: 'fill-box', transformOrigin: 'center' }}
                    initial={{ scale: 1, opacity: 0.8 }}
                    animate={isActive ? { scale: [1, 2.5], opacity: [0.8, 0] } : undefined}
                    transition={{ duration: 2.6, repeat: Infinity, ease: 'easeOut' }}
                />
            </g>

            {/* Constellation Link Pathways */}
            {orbitNodes.map((n, i) => (
                <g key={i}>
                    <line x1="600" y1="400" x2={n.cx} y2={n.cy} stroke={`url(#${gradId})`} strokeWidth={1.8} opacity={0.45} />
                    <circle cx={n.cx} cy={n.cy} r={n.r + 9} fill="currentColor" opacity={0.07} />
                    <circle cx={n.cx} cy={n.cy} r={n.r} fill="none" stroke={`url(#${gradId})`} strokeWidth={2.2} />
                    <motion.circle
                        cx={n.cx}
                        cy={n.cy}
                        r={n.r - 2}
                        fill={`url(#${gradId})`}
                        animate={isActive ? { opacity: [0.45, 1, 0.45] } : undefined}
                        transition={{ duration: 2, repeat: Infinity, delay: i * 0.35 }}
                    />
                    <text
                        x={n.cx}
                        y={n.cy + n.r + 22}
                        textAnchor="middle"
                        fill="currentColor"
                        fontSize="10"
                        fontWeight="600"
                        letterSpacing="0.12em"
                        opacity={0.45}>
                        {n.label}
                    </text>
                </g>
            ))}
        </motion.g>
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
    const fade = 0.055;

    let sInputs: number[];
    let sOutputs: number[];
    let oInputs: number[];
    let oOutputs: number[];

    if (levelIndex === 0) {
        sInputs = [0, exit - fade, exit, 1];
        sOutputs = [1.0, 1.0, 1.12, 1.12];
        oInputs = [0, exit - fade, exit, 1];
        oOutputs = [1, 1, 0, 0];
    } else if (levelIndex === 3) {
        sInputs = [0, enter, enter + fade, 1];
        sOutputs = [0.86, 0.86, 1.0, 1.0];
        oInputs = [0, enter, enter + fade, 1];
        oOutputs = [0, 0, 1, 1];
    } else {
        sInputs = [0, enter, enter + fade, exit - fade, exit, 1];
        sOutputs = [0.86, 0.86, 1.0, 1.0, 1.12, 1.12];
        oInputs = [0, enter, enter + fade, exit - fade, exit, 1];
        oOutputs = [0, 0, 1, 1, 0, 0];
    }

    const scale = useTransform(progress, sInputs, sOutputs, { clamp: true });
    const opacity = useTransform(progress, oInputs, oOutputs, { clamp: true });

    // Continuous scroll-scrubbed kinetic motion inside each stage
    const splitOffset = useTransform(progress, [enter, enter + seg * 0.7], [40, 0], { clamp: true });
    const coreShift = useTransform(progress, [enter, enter + seg * 0.65], [45, 0], { clamp: true });
    const reactorRotate = useTransform(progress, [enter, exit], [0, 180], { clamp: true });
    const ringRotate = useTransform(progress, [enter, exit], [0, 150], { clamp: true });
    const meshScale = useTransform(progress, [enter, enter + seg * 0.65], [0.88, 1], { clamp: true });

    const stageContent = (
        <>
            {/* GPU-free Studio Lighting Ambient Glow */}
            <div
                className="pointer-events-none absolute left-1/2 top-1/2 h-[88vh] w-[88vh] -translate-x-1/2 -translate-y-1/2 rounded-full"
                style={{ background: GLOW_RADIALS[variant] }}
            />

            {/* Apple Precision Dot Matrix Grid */}
            <div
                className="absolute inset-0 opacity-[0.07] dark:opacity-[0.15] [mask-image:radial-gradient(ellipse_at_center,black_40%,transparent_75%)]"
                style={{
                    backgroundImage: `radial-gradient(currentColor 1.2px, transparent 1.2px)`,
                    backgroundSize: '28px 28px',
                }}
            />

            {/* Cinematic High-Tech Architectural SVG Layer */}
            <svg
                viewBox="0 0 1200 800"
                preserveAspectRatio="xMidYMid meet"
                className="absolute inset-0 h-full w-full text-slate-400 dark:text-slate-500">
                <defs>
                    <linearGradient id={gradId} x1="0%" y1="0%" x2="100%" y2="100%">
                        <stop offset="0%" stopColor="#38bdf8" />
                        <stop offset="50%" stopColor="#a855f7" />
                        <stop offset="100%" stopColor="#ec4899" />
                    </linearGradient>
                </defs>

                {(variant === 'interface' || variant === 'room') && (
                    <InterfaceScene gradId={gradId} isActive={isActive} splitOffset={splitOffset} />
                )}
                {(variant === 'fullstack' || variant === 'desk') && (
                    <FullStackScene
                        gradId={gradId}
                        isActive={isActive}
                        coreShift={coreShift}
                        reactorRotate={reactorRotate}
                    />
                )}
                {(variant === 'data' || variant === 'server') && (
                    <DataScene gradId={gradId} isActive={isActive} ringRotate={ringRotate} />
                )}
                {(variant === 'cloud' || variant === 'network') && (
                    <CloudScene gradId={gradId} isActive={isActive} meshScale={meshScale} />
                )}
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
