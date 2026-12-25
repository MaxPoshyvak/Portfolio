'use client';

import { useTransition } from 'react';
import { useRouter } from 'next/navigation';
import { useLocale, useTranslations } from 'next-intl';
import { LOCALE_COOKIE } from '@/i18n/config';

export default function LanguageToggle() {
    const locale = useLocale();
    const t = useTranslations('header');
    const router = useRouter();
    const [isPending, startTransition] = useTransition();
    const next = locale === 'uk' ? 'en' : 'uk';

    const switchLanguage = () => {
        document.cookie = `${LOCALE_COOKIE}=${next}; path=/; max-age=${60 * 60 * 24 * 365}; samesite=lax`;
        startTransition(() => router.refresh());
    };

    return (
        <button
            data-magnetic="true"
            type="button"
            onClick={switchLanguage}
            disabled={isPending}
            aria-label={t('switchLanguage')}
            title={t('switchLanguage')}
            className="h-10 min-w-10 px-2.5 rounded-full bg-slate-100 dark:bg-slate-800/50 text-xs font-semibold text-slate-500 dark:text-slate-400 hover:bg-slate-200 dark:hover:bg-slate-700 disabled:opacity-60 transition-all focus:outline-none focus:ring-2 focus:ring-indigo-500/50">
            {next === 'uk' ? 'UA' : 'EN'}
        </button>
    );
}
