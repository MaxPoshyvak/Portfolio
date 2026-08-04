'use client';

import { useEffect, useState, type ReactNode } from 'react';
import { motion, type MotionValue } from 'framer-motion';
import type { LevelMeta } from './levels';

type SceneProps = {
    variant: LevelMeta['scene'];
    glow: string;
    bgX?: MotionValue<string>;
    mgX?: MotionValue<string>;
    fgX?: MotionValue<string>;
    className?: string;
};

/* ---------- shared character ---------- */
function Character({ x, y, standing = false }: { x: number; y: number; standing?: boolean }) {
    const headY = standing ? -70 : -56;
    return (
        <g transform={`translate(${x},${y})`}>
            <circle cx={0} cy={headY} r={22} />
            <path d={standing ? 'M-24 -44 Q0 -56 24 -44 L20 10 -20 10 Z' : 'M-22 -34 Q0 -46 22 -34 L18 16 -18 16 Z'} />
            {standing ? (
                <>
                    <path d="M-19 10 L-26 60" />
                    <path d="M19 10 L26 60" />
                    <path d="M-12 -28 L-46 -8" />
                    <path d="M12 -28 L46 -12" />
                </>
            ) : (
                <>
                    <path d="M-16 16 L-28 58" />
                    <path d="M16 16 L28 58" />
                    <path d="M-12 -26 L-50 4" />
                    <path d="M12 -26 L50 -2" />
                </>
            )}
        </g>
    );
}

/* ---------- live background micro-animations (continuous loops) ---------- */
function BlinkCursor({ x, y }: { x: number; y: number }) {
    return (
        <motion.rect
            x={x}
            y={y}
            width={6}
            height={11}
            fill="currentColor"
            animate={{ opacity: [1, 0, 1] }}
            transition={{ duration: 1, repeat: Infinity }}
        />
    );
}

function LampFlicker() {
    return (
        <motion.circle
            cx={414}
            cy={468}
            r={12}
            className="text-amber-300"
            fill="currentColor"
            animate={{ opacity: [1, 0.9, 1, 0.85, 1] }}
            transition={{ duration: 3.5, repeat: Infinity, ease: 'easeInOut' }}
        />
    );
}

function Typewriter() {
    const lines = ['const app = create()', 'app.listen(3000)', 'await deploy()', 'console.log(ok)', 'export default app'];
    const [text, setText] = useState('');
    useEffect(() => {
        let li = 0;
        let ci = 0;
        let timer: ReturnType<typeof setTimeout>;
        const tick = () => {
            const line = lines[li];
            if (ci <= line.length) {
                setText(line.slice(0, ci));
                ci += 1;
                timer = setTimeout(tick, 55);
            } else {
                timer = setTimeout(() => {
                    li = (li + 1) % lines.length;
                    ci = 0;
                    tick();
                }, 1400);
            }
        };
        tick();
        return () => clearTimeout(timer);
    }, []);
    return (
        <>
            <text x={652} y={478} fontFamily="monospace" fontSize={12} opacity={0.5} fill="currentColor">
                $ build
            </text>
            <text x={652} y={502} fontFamily="monospace" fontSize={13} fill="currentColor">
                {text}
                <tspan className="text-fuchsia-300">▋</tspan>
            </text>
        </>
    );
}

function DataPackets() {
    const dots = [
        { from: [300, 380], to: [600, 392], delay: 0 },
        { from: [300, 430], to: [600, 432], delay: 0.9 },
        { from: [900, 400], to: [600, 412], delay: 1.6 },
    ];
    return (
        <>
            {dots.map((d, k) => (
                <motion.circle
                    key={k}
                    r={4}
                    className="text-fuchsia-400"
                    fill="currentColor"
                    initial={{ cx: d.from[0], cy: d.from[1], opacity: 0 }}
                    animate={{
                        cx: [d.from[0], d.to[0]],
                        cy: [d.from[1], d.to[1]],
                        opacity: [0, 1, 1, 0],
                    }}
                    transition={{ duration: 2.6, repeat: Infinity, delay: d.delay, ease: 'easeInOut' }}
                />
            ))}
        </>
    );
}

const NET_NODES: [number, number][] = [
    [300, 260],
    [520, 200],
    [760, 250],
    [900, 420],
    [250, 470],
    [600, 430],
    [600, 600],
];
const NET_LINES: [number, number][] = [
    [0, 1],
    [1, 2],
    [2, 3],
    [3, 5],
    [5, 4],
    [4, 0],
    [1, 5],
    [5, 6],
    [2, 5],
];

function NetworkLive() {
    const [active, setActive] = useState(6);
    useEffect(() => {
        const t = setInterval(() => setActive(Math.floor(Math.random() * NET_NODES.length)), 5000);
        return () => clearInterval(t);
    }, []);

    return (
        <g>
            {NET_LINES.map(([a, b], i) => (
                <path
                    key={`l${i}`}
                    d={`M${NET_NODES[a][0]} ${NET_NODES[a][1]} L${NET_NODES[b][0]} ${NET_NODES[b][1]}`}
                    opacity={0.35}
                />
            ))}
            {NET_LINES.map(([a, b], i) => (
                <motion.circle
                    key={`s${i}`}
                    r={3}
                    className="text-pink-400"
                    fill="currentColor"
                    initial={{ cx: NET_NODES[a][0], cy: NET_NODES[a][1], opacity: 0 }}
                    animate={{
                        cx: [NET_NODES[a][0], NET_NODES[b][0]],
                        cy: [NET_NODES[a][1], NET_NODES[b][1]],
                        opacity: [0, 1, 0],
                    }}
                    transition={{ duration: 2.2, repeat: Infinity, delay: (i % 3) * 0.5, ease: 'easeInOut' }}
                />
            ))}
            {NET_NODES.map(([cx, cy], i) => (
                <g key={`n${i}`}>
                    <circle cx={cx} cy={cy} r={i === 6 ? 10 : 26} opacity={0.3} />
                    <motion.circle
                        cx={cx}
                        cy={cy}
                        r={i === 6 ? 5 : 12}
                        className="text-pink-300"
                        fill="currentColor"
                        style={{ transformBox: 'fill-box', transformOrigin: 'center' }}
                        animate={
                            i === active
                                ? { opacity: [0.5, 1, 0.5], scale: [1, 1.5, 1] }
                                : { opacity: 1, scale: 1 }
                        }
                        transition={{ duration: 0.9 }}
                    />
                </g>
            ))}
        </g>
    );
}

/* ---------- layer builders per level ---------- */
function roomLayers(): { bg: ReactNode; mg: ReactNode; fg: ReactNode } {
    return {
        bg: (
            <g>
                <path d="M120 640 V320 M1080 640 V320" opacity={0.4} />
                <path d="M60 640 H1140" />
                <rect x={820} y={300} width={150} height={180} rx={8} opacity={0.22} />
            </g>
        ),
        mg: (
            <g>
                <path d="M360 640 V540 Q360 500 410 500" />
                <path d="M392 470 h44 l-10 30 h-24 z" />
                <LampFlicker />
                <rect x={430} y={560} width={340} height={18} rx={4} />
                <path d="M450 578 V640 M750 578 V640" />
            </g>
        ),
        fg: (
            <g>
                <rect x={520} y={470} width={170} height={92} rx={6} />
                <path d="M512 562 H708" />
                <BlinkCursor x={668} y={544} />
                <Character x={600} y={592} />
            </g>
        ),
    };
}

function deskLayers(): { bg: ReactNode; mg: ReactNode; fg: ReactNode } {
    return {
        bg: (
            <g>
                <path d="M120 640 V320 M1080 640 V320" opacity={0.4} />
                <path d="M60 640 H1140" />
            </g>
        ),
        mg: (
            <g>
                <rect x={250} y={360} width={120} height={70} rx={14} opacity={0.6} />
                <rect x={860} y={330} width={130} height={74} rx={14} opacity={0.6} />
                <rect x={900} y={470} width={110} height={64} rx={14} opacity={0.6} />
            </g>
        ),
        fg: (
            <g>
                <rect x={400} y={566} width={400} height={18} rx={4} />
                <path d="M420 584 V644 M780 584 V644" />
                <rect x={430} y={452} width={180} height={110} rx={8} />
                <path d="M470 562 H570" />
                <BlinkCursor x={445} y={540} />
                <rect x={640} y={452} width={180} height={110} rx={8} />
                <path d="M680 562 H780" />
                <Typewriter />
                <Character x={600} y={596} />
            </g>
        ),
    };
}

function serverLayers(): { bg: ReactNode; mg: ReactNode; fg: ReactNode } {
    const rack = (x: number) => (
        <g>
            <rect x={x} y={180} width={150} height={420} rx={12} />
            {[210, 270, 330, 390, 450, 510].map((ry) => (
                <g key={ry}>
                    <rect x={x + 14} y={ry} width={122} height={40} rx={6} opacity={0.6} />
                    <circle cx={x + 30} cy={ry + 20} r={4} className="animate-pulse" />
                    <circle cx={x + 46} cy={ry + 20} r={4} className="animate-pulse" style={{ animationDelay: '1.2s' }} />
                </g>
            ))}
        </g>
    );
    return {
        bg: (
            <g>
                <path d="M60 640 H1140" opacity={0.4} />
            </g>
        ),
        mg: (
            <g>
                {rack(150)}
                {rack(900)}
                <rect x={470} y={300} width={260} height={180} rx={10} />
                {[340, 380, 420].map((ry) => (
                    <path key={ry} d="M500 320 H700 M500 340 V480 M560 320 V480 M620 320 V480 M680 320 V480" opacity={0.45} />
                ))}
                <DataPackets />
            </g>
        ),
        fg: (
            <g>
                <rect x={440} y={566} width={320} height={18} rx={4} />
                <Character x={600} y={596} />
            </g>
        ),
    };
}

function networkLayers(): { bg: ReactNode; mg: ReactNode; fg: ReactNode } {
    return {
        bg: <g />,
        mg: <NetworkLive />,
        fg: <Character x={600} y={620} standing />,
    };
}

function getLayers(variant: LevelMeta['scene']) {
    switch (variant) {
        case 'room':
            return roomLayers();
        case 'desk':
            return deskLayers();
        case 'server':
            return serverLayers();
        case 'network':
            return networkLayers();
    }
}

export default function LevelScene({ variant, glow, bgX, mgX, fgX, className = '' }: SceneProps) {
    const layers = getLayers(variant);
    const svgProps = {
        viewBox: '0 0 1200 800',
        preserveAspectRatio: 'xMidYMid slice',
        fill: 'none',
        stroke: 'currentColor',
        strokeWidth: 3,
        strokeLinecap: 'round' as const,
        strokeLinejoin: 'round' as const,
        className: 'absolute inset-0 h-full w-full text-slate-300 dark:text-white/10',
    };

    return (
        <div className={`pointer-events-none ${className}`}>
            <motion.div style={{ x: bgX }} className="absolute inset-0">
                <div
                    className={`absolute left-1/2 top-1/2 h-[58vh] w-[58vh] -translate-x-1/2 -translate-y-1/2 rounded-full bg-gradient-to-br ${glow} blur-3xl opacity-60`}
                />
                <svg {...svgProps}>{layers.bg}</svg>
            </motion.div>

            <motion.div style={{ x: mgX }} className="absolute inset-0">
                <svg {...svgProps}>{layers.mg}</svg>
            </motion.div>

            <motion.div style={{ x: fgX }} className="absolute inset-0">
                <svg {...svgProps}>{layers.fg}</svg>
            </motion.div>
        </div>
    );
}
