'use client';

import { useState, useEffect, useRef } from 'react';
import { useRouter } from 'next/navigation';
import { loginAdminAction, checkAdminAction } from '@/features/admin/api/admin.action';
import { getErrorMessage, LoginDTO } from '@my-app/types';

export default function AdminEasterEgg() {
    const [keys, setKeys] = useState('');
    const [isMounted, setIsMounted] = useState(false);
    const [isVisible, setIsVisible] = useState(false);
    const [isChecking, setIsChecking] = useState(false);
    const [error, setError] = useState<string | null>(null);
    const router = useRouter();
    const canvasRef = useRef<HTMLCanvasElement>(null);

    // 1. Слухач клавіатури
    useEffect(() => {
        const handleKeyDown = (e: KeyboardEvent) => {
            if (['INPUT', 'TEXTAREA'].includes((e.target as HTMLElement).tagName)) return;
            // The physical key, so the word also works with the Ukrainian layout on
            const letter = e.code?.startsWith('Key') ? e.code.slice(3) : e.key;
            setKeys((prev) => (prev + letter).slice(-5).toLowerCase());
        };

        window.addEventListener('keydown', handleKeyDown);
        return () => window.removeEventListener('keydown', handleKeyDown);
    }, []);

    useEffect(() => {
        const handleCustomTrigger = () => {
            triggerAdminFlow();
        };

        window.addEventListener('trigger-admin-easter-egg', handleCustomTrigger as EventListener);
        return () => window.removeEventListener('trigger-admin-easter-egg', handleCustomTrigger as EventListener);
    }, []);

    // Сторінка /admin без входу повертає сюди з ?login
    useEffect(() => {
        if (!new URLSearchParams(window.location.search).has('login')) return;
        window.history.replaceState(null, '', window.location.pathname);
        triggerAdminFlow();
    }, []);

    // 2. Активація
    useEffect(() => {
        if (keys === 'admin') {
            triggerAdminFlow();
            setKeys('');
        }
    }, [keys]);

    // 3. Скрипт "Матриці" (HTML5 Canvas для максимальної продуктивності)
    useEffect(() => {
        if (!isVisible || !canvasRef.current) return;

        const canvas = canvasRef.current;
        const ctx = canvas.getContext('2d');
        if (!ctx) return;

        // Налаштування екрану
        canvas.width = window.innerWidth;
        canvas.height = window.innerHeight;

        const characters = '01'; // Ті самі нулі та одиниці
        const fontSize = 16;
        const columns = canvas.width / fontSize;
        const drops: number[] = Array(Math.floor(columns)).fill(1);

        let animationFrameId: number;

        const drawMatrix = () => {
            // Напівпрозорий чорний фон для створення ефекту згасання (шлейфу)
            ctx.fillStyle = 'rgba(0, 0, 0, 0.05)';
            ctx.fillRect(0, 0, canvas.width, canvas.height);

            ctx.fillStyle = '#0F0'; // Класичний хакерський зелений
            ctx.font = `${fontSize}px monospace`;

            for (let i = 0; i < drops.length; i++) {
                const text = characters.charAt(Math.floor(Math.random() * characters.length));
                ctx.fillText(text, i * fontSize, drops[i] * fontSize);

                // Якщо крапля досягла дна або випадково обривається — повертаємо наверх
                if (drops[i] * fontSize > canvas.height && Math.random() > 0.975) {
                    drops[i] = 0;
                }
                drops[i]++;
            }
            animationFrameId = requestAnimationFrame(drawMatrix);
        };

        drawMatrix();

        const handleResize = () => {
            canvas.width = window.innerWidth;
            canvas.height = window.innerHeight;
        };
        window.addEventListener('resize', handleResize);

        return () => {
            cancelAnimationFrame(animationFrameId);
            window.removeEventListener('resize', handleResize);
        };
    }, [isVisible]);

    const closeEasterEgg = (redirectUrl?: string) => {
        setIsVisible(false);
        if (redirectUrl) {
            router.push(redirectUrl);
        }
        setTimeout(() => {
            setIsMounted(false);
        }, 600);
    };

    const triggerAdminFlow = async () => {
        setIsMounted(true);
        setTimeout(() => setIsVisible(true), 50);
        setIsChecking(true);

        const isLoggedIn = await checkAdminAction();

        if (isLoggedIn.success && isLoggedIn.data?.isAdmin) {
            setTimeout(() => {
                closeEasterEgg('/admin');
            }, 1200);
        } else {
            setIsChecking(false);
        }
    };

    async function handleSubmit(formData: FormData) {
        const email = formData.get('email') as string;
        const password = formData.get('password') as string;
        const loginDto: LoginDTO = { email, password };

        try {
            const response = await loginAdminAction(loginDto);
            if (!response.success) {
                setError(response.error || 'ACCESS_DENIED');
            } else {
                setKeys('');
                closeEasterEgg('/admin');
            }
        } catch (err: unknown) {
            setError(getErrorMessage(err) || 'SYSTEM_FAILURE');
        }
    }

    if (!isMounted) return null;

    return (
        <div
            className={`fixed inset-0 z-[9999] flex items-center justify-center bg-black transition-opacity duration-700 ease-in-out ${
                isVisible ? 'opacity-100' : 'opacity-0'
            }`}>
            {/* CSS для CRT-анімації включення */}
            <style jsx>{`
                @keyframes crtTurnOn {
                    0% {
                        transform: scale(1, 0.005);
                        opacity: 0;
                        filter: brightness(10) contrast(2);
                    }
                    30% {
                        transform: scale(1, 0.005);
                        opacity: 1;
                        filter: brightness(10) contrast(2);
                        background: #00ff00;
                    }
                    60% {
                        transform: scale(1, 1);
                        filter: brightness(3) contrast(2);
                        background: rgba(0, 0, 0, 0.85);
                    }
                    100% {
                        transform: scale(1, 1);
                        filter: brightness(1) contrast(1);
                        background: rgba(0, 0, 0, 0.85);
                    }
                }
                .crt-animate {
                    animation: crtTurnOn 0.6s cubic-bezier(0.86, 0, 0.07, 1) forwards;
                }

                /* Анімація для тексту (затримка, щоб форма з'явилась після розкриття екрану) */
                @keyframes textFadeIn {
                    0% {
                        opacity: 0;
                    }
                    80% {
                        opacity: 0;
                    }
                    100% {
                        opacity: 1;
                    }
                }
                .text-delayed-fade {
                    animation: textFadeIn 0.8s ease-out forwards;
                }
            `}</style>

            {/* Високопродуктивний Canvas для Матриці */}
            <canvas ref={canvasRef} className="absolute inset-0 z-0 opacity-40 pointer-events-none" />

            {/* Радіальний градієнт для затемнення країв, щоб текст читався краще */}
            <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,transparent_0%,rgba(0,0,0,0.8)_100%)] pointer-events-none z-0"></div>

            {/* Термінал з CRT анімацією */}
            <div
                className={`relative z-10 w-full max-w-md p-8 border border-green-500/50 backdrop-blur-md rounded-xl shadow-[0_0_80px_rgba(0,255,0,0.15)] overflow-hidden ${
                    isVisible ? 'crt-animate' : 'scale-95 opacity-0 transition-all duration-500'
                }`}>
                {/* Легка скануюча лінія поверх самого терміналу */}
                <div className="absolute inset-0 bg-[linear-gradient(to_bottom,transparent_0%,rgba(0,255,0,0.05)_50%,transparent_100%)] bg-[length:100%_4px] pointer-events-none mix-blend-screen opacity-50"></div>

                {isChecking ? (
                    <div className="text-green-500 font-mono text-center flex flex-col items-center gap-6 py-8 text-delayed-fade">
                        <div className="w-10 h-10 border-4 border-green-500/20 border-t-green-500 rounded-full animate-spin shadow-[0_0_15px_rgba(0,255,0,0.5)]"></div>
                        <p className="animate-pulse tracking-[0.2em] text-lg font-bold drop-shadow-[0_0_8px_rgba(0,255,0,0.8)]">
                            &gt; AUTHENTICATING_
                        </p>
                    </div>
                ) : (
                    <form action={handleSubmit} className="flex flex-col gap-6 text-delayed-fade">
                        <div className="text-center mb-2">
                            <h2 className="text-2xl font-mono text-green-500 tracking-widest font-bold drop-shadow-[0_0_5px_rgba(0,255,0,0.5)]">
                                &gt; ROOT_ACCESS
                            </h2>
                            <p className="text-green-700/80 font-mono text-xs mt-2 uppercase tracking-widest">
                                Awaiting authentication credentials
                            </p>
                        </div>

                        <input
                            type="email"
                            name="email"
                            placeholder="USER_ID"
                            className="bg-black/80 border border-green-500/50 text-green-400 placeholder-green-800/50 p-4 rounded-sm font-mono focus:outline-none focus:border-green-400 focus:bg-green-950/20 focus:shadow-[inset_0_0_15px_rgba(0,255,0,0.1)] transition-all duration-300"
                            required
                        />
                        <input
                            type="password"
                            name="password"
                            placeholder="PASSWORD"
                            className="bg-black/80 border border-green-500/50 text-green-400 placeholder-green-800/50 p-4 rounded-sm font-mono focus:outline-none focus:border-green-400 focus:bg-green-950/20 focus:shadow-[inset_0_0_15px_rgba(0,255,0,0.1)] transition-all duration-300"
                            required
                        />

                        <button
                            type="submit"
                            className="relative group bg-transparent border border-green-500 text-green-500 p-4 rounded-sm font-mono tracking-[0.3em] font-bold overflow-hidden transition-all duration-300 hover:text-black hover:shadow-[0_0_20px_rgba(0,255,0,0.4)] mt-2">
                            <span className="absolute inset-0 w-full h-full bg-green-500 -translate-x-full group-hover:translate-x-0 transition-transform duration-300 ease-out z-0"></span>
                            <span className="relative z-10">INITIALIZE</span>
                        </button>

                        {error && (
                            <p className="text-red-500 font-mono text-sm text-center animate-pulse drop-shadow-[0_0_5px_rgba(255,0,0,0.8)] border border-red-500/30 bg-red-950/30 p-2 rounded-sm">
                                [ {error} ]
                            </p>
                        )}

                        <button
                            type="button"
                            onClick={() => closeEasterEgg()}
                            className="absolute top-4 right-4 text-green-500/50 hover:text-green-500 font-mono text-xl transition-colors">
                            [x]
                        </button>
                    </form>
                )}
            </div>
        </div>
    );
}
