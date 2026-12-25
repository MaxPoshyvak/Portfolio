import SocialLinks from '@/components/ui/SocialLinks';
import Link from 'next/link';
import { useTranslations } from 'next-intl';

export default function HeroContent({ fullName, bio }: { fullName: string; bio: string }) {
    const t = useTranslations('hero');

    return (
        <div className="text-center lg:text-left order-2 lg:order-1">
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/60 dark:bg-slate-900/60 border border-slate-200/50 dark:border-slate-700/50 backdrop-blur-md mb-8 shadow-sm">
                <span className="relative flex h-2 w-2">
                    <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
                    <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500"></span>
                </span>
                <span className="text-xs font-semibold text-slate-700 dark:text-slate-300 uppercase tracking-wider">
                    {t('available')}
                </span>
            </div>

            <h1 className="text-5xl sm:text-6xl lg:text-7xl font-extrabold tracking-tight mb-6 leading-[1.1]">
                {t('greeting')} <br className="hidden lg:block" />
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-indigo-500 via-purple-500 to-pink-500">
                    {fullName}
                </span>
            </h1>

            <p className="text-lg md:text-xl text-slate-600 dark:text-slate-400 mb-10 max-w-2xl mx-auto lg:mx-0 leading-relaxed">
                {bio}
            </p>

            <div className="flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-4 mb-10">
                <Link
                    href="/projects"
                    data-magnetic="true"
                    className="w-full sm:w-auto px-8 py-4 rounded-xl bg-slate-900 dark:bg-white text-white dark:text-slate-900 font-semibold hover:bg-slate-800 dark:hover:bg-slate-100 transition-all duration-300 shadow-[0_0_40px_-10px_rgba(99,102,241,0.4)] flex items-center justify-center gap-2 group">
                    {t('viewWork')}
                    <svg
                        className="w-4 h-4 group-hover:translate-x-1 transition-transform"
                        fill="none"
                        stroke="currentColor"
                        viewBox="0 0 24 24">
                        <path
                            strokeLinecap="round"
                            strokeLinejoin="round"
                            strokeWidth={2}
                            d="M14 5l7 7m0 0l-7 7m7-7H3"
                        />
                    </svg>
                </Link>

                <Link
                    href="/contact"
                    data-magnetic="true"
                    className="w-full sm:w-auto px-8 py-4 rounded-xl bg-white/50 dark:bg-slate-900/50 text-slate-900 dark:text-white font-semibold border border-slate-200 dark:border-slate-800 hover:bg-slate-100 dark:hover:bg-slate-800 backdrop-blur-md transition-all duration-300 flex items-center justify-center gap-2">
                    {t('letsTalk')}
                </Link>
            </div>

            <SocialLinks />
        </div>
    );
}
