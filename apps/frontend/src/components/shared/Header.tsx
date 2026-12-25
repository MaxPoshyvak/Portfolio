'use client';

import { useState } from 'react';
import { useTranslations } from 'next-intl';
import LanguageToggle from '@/components/ui/LanguageToggle';
import ThemeToggle from '@/components/ui/ThemeToggle';
import { navLinks } from '@/lib/data';
import Link from 'next/dist/client/link';

export const MenuIcon = ({ isOpen }: { isOpen: boolean }) => (
    <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth={2}
            d={isOpen ? 'M6 18L18 6M6 6l12 12' : 'M4 6h16M4 12h16M4 18h16'}
        />
    </svg>
);

export default function Header() {
    const t = useTranslations('header');
    const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

    return (
        <header className="sticky top-0 w-full z-50 transition-all duration-300 backdrop-blur-sm bg-white/30 dark:bg-slate-950/40 border-b border-slate-200 dark:border-slate-900">
            <div className="max-w-7xl mx-auto px-6 h-20 flex justify-between items-center">
                <Link href="#" className="text-xl font-bold tracking-tight flex items-center gap-2 group">
                    <div className="w-9 h-9 rounded-xl bg-linear-to-br from-indigo-500 to-purple-600 flex items-center justify-center text-white font-black shadow-lg shadow-indigo-500/20 group-hover:shadow-indigo-500/40 transition-all duration-300">
                        P
                    </div>
                    <span>
                        Max<span className="text-indigo-500">.</span>
                    </span>
                </Link>

                <nav className="flex max-md:hidden items-center gap-8">
                    {navLinks.map((link) => (
                        <Link
                            data-magnetic="true"
                            key={link.key}
                            href={link.href}
                            className="text-sm font-medium text-slate-600 dark:text-slate-300 hover:text-indigo-500 dark:hover:text-indigo-400 transition-colors">
                            {t(link.key)}
                        </Link>
                    ))}
                </nav>

                <div className="flex items-center gap-4">
                    <LanguageToggle />
                    <ThemeToggle />

                    <button
                        onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
                        className="md:hidden p-2 text-slate-600 dark:text-slate-300"
                        aria-label={t(isMobileMenuOpen ? 'closeMenu' : 'openMenu')}>
                        <MenuIcon isOpen={isMobileMenuOpen} />
                    </button>
                </div>
            </div>

            {isMobileMenuOpen && (
                <div className="md:hidden absolute top-20 left-0 w-full bg-white dark:bg-slate-950 border-b border-slate-200 dark:border-slate-800 px-6 py-4 shadow-xl">
                    <div className="flex flex-col gap-4">
                        {navLinks.map((link) => (
                            <Link
                                key={link.key}
                                href={link.href}
                                onClick={() => setIsMobileMenuOpen(false)}
                                className="text-base font-medium text-slate-600 dark:text-slate-300 hover:text-indigo-500">
                                {t(link.key)}
                            </Link>
                        ))}
                    </div>
                </div>
            )}
        </header>
    );
}
