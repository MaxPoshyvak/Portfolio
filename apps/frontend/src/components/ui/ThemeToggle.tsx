'use client';

import { useState, useEffect } from 'react';
import { useTranslations } from 'next-intl';

export const SunIcon = () => (
    <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth={2}
            d="M12 3v1m0 16v1m9-9h-1M4 12H3m15.364 6.364l-.707-.707M6.343 6.343l-.707-.707m12.728 0l-.707.707M6.343 17.657l-.707.707M16 12a4 4 0 11-8 0 4 4 0 018 0z"
        />
    </svg>
);

export const MoonIcon = () => (
    <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth={2}
            d="M20.354 15.354A9 9 0 018.646 3.646 9.003 9.003 0 0012 21a9.003 9.003 0 008.354-5.646z"
        />
    </svg>
);

export default function ThemeToggleBtn() {
    const t = useTranslations('header');
    const [isDark, setIsDark] = useState(false);
    const [mounted, setMounted] = useState(false);

    useEffect(() => {
        setMounted(true);

        // НОВЕ: При завантаженні сторінки перевіряємо localStorage
        const savedTheme = localStorage.getItem('theme');

        if (savedTheme === 'dark') {
            setIsDark(true);
            document.documentElement.classList.add('dark');
        } else if (savedTheme === 'light') {
            setIsDark(false);
            document.documentElement.classList.remove('dark');
        } else {
            // Якщо нічого не збережено, беремо те, що зараз є в DOM
            setIsDark(document.documentElement.classList.contains('dark'));
        }
    }, []);

    const toggleTheme = (e: React.MouseEvent<HTMLButtonElement>) => {
        const nextIsDark = !isDark;

        setIsDark(nextIsDark);

        // НОВЕ: Зберігаємо вибір користувача в localStorage
        localStorage.setItem('theme', nextIsDark ? 'dark' : 'light');

        if (!document.startViewTransition) {
            document.documentElement.classList.toggle('dark', nextIsDark);
            return;
        }

        const x = e.clientX;
        const y = e.clientY;
        const endRadius = Math.hypot(Math.max(x, window.innerWidth - x), Math.max(y, window.innerHeight - y));

        const transition = document.startViewTransition(() => {
            document.documentElement.classList.toggle('dark', nextIsDark);
        });

        transition.ready.then(() => {
            document.documentElement.animate(
                {
                    clipPath: [`circle(0px at ${x}px ${y}px)`, `circle(${endRadius}px at ${x}px ${y}px)`],
                },
                {
                    duration: 500,
                    easing: 'ease-in-out',
                    pseudoElement: '::view-transition-new(root)',
                },
            );
        });
    };

    if (!mounted) {
        return <button className="p-2.5 rounded-full bg-slate-100 dark:bg-slate-800/50 w-10 h-10" aria-hidden="true" />;
    }

    return (
        <button
            data-magnetic="true"
            onClick={toggleTheme}
            className="p-2.5 rounded-full bg-slate-100 dark:bg-slate-800/50 text-slate-500 dark:text-slate-400 hover:bg-slate-200 dark:hover:bg-slate-700 transition-all focus:outline-none focus:ring-2 focus:ring-indigo-500/50"
            aria-label={t('toggleTheme')}>
            {isDark ? <SunIcon /> : <MoonIcon />}
        </button>
    );
}
