export const locales = ['en', 'uk'] as const;
export type Locale = (typeof locales)[number];

export const LOCALE_COOKIE = 'locale';

export const isLocale = (value: unknown): value is Locale => locales.includes(value as Locale);

/**
 * Picks the language of a first visit. Ukrainian anywhere in the browser's language list wins even when
 * the first one is English: such a visitor reads Ukrainian. Then the country, then English.
 */
export function detectLocale(acceptLanguage: string | null, country: string | null): Locale {
    const readsUkrainian = (acceptLanguage ?? '')
        .split(',')
        .some((language) => /^uk(-|;|$)/i.test(language.trim()));
    return readsUkrainian || country === 'UA' ? 'uk' : 'en';
}

/**
 * Runs in <head> before anything is drawn. Chromium sends the server only the first browser language, so
 * "English, then Ukrainian" is visible only here. On the first visit it saves the choice and reloads;
 * the cookie check prevents a reload loop when cookies are blocked.
 */
export const detectLocaleScript = `
    try {
        var hasLocale = function () { return /(^|; )${LOCALE_COOKIE}=/.test(document.cookie); };
        if (document.documentElement.lang !== 'uk' && !hasLocale() &&
            navigator.languages.some(function (language) { return /^uk(-|$)/i.test(language); })) {
            document.cookie = '${LOCALE_COOKIE}=uk; path=/; max-age=31536000; samesite=lax';
            if (hasLocale()) location.reload();
        }
    } catch (_) {}
`;
