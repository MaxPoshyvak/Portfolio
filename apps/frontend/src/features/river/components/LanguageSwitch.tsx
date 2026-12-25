import { useLocale, useTranslations } from 'next-intl';
import type { Locale } from '@/i18n/config';
import { WavyLine } from './icons';

const LABELS: Record<Locale, string> = { uk: 'UA', en: 'EN' };

/** The current language stands on the water, the other one is its reflection. */
export default function LanguageSwitch({ onSwitch }: { onSwitch: (next: Locale) => void }) {
    const t = useTranslations('header');
    const locale = useLocale();
    const next: Locale = locale === 'uk' ? 'en' : 'uk';

    return (
        <button
            type="button"
            className="lang"
            lang={next}
            aria-label={t('switchLanguage')}
            title={t('switchLanguage')}
            onClick={() => onSwitch(next)}>
            <span>{LABELS[locale]}</span>
            <WavyLine />
            <span className="mirrored">{LABELS[next]}</span>
        </button>
    );
}
