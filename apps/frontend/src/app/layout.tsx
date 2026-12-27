import { QueryProvider } from '@/lib/query-client';
import { ReactNode } from 'react';
import './globals.css';
import AdminEasterEgg from '@/components/shared/AdminEasterEgg';
import ErrorReporter from '@/components/shared/ErrorReporter';
import type { Metadata, Viewport } from 'next';
import { NextIntlClientProvider } from 'next-intl';
import { getLocale, getTranslations } from 'next-intl/server';
import { detectLocaleScript } from '@/i18n/config';
import { siteUrl } from '@/lib/data';

// The page goes under the bars of a phone. The colour is the night sky; the river repaints it as the day comes.
export const viewport: Viewport = { themeColor: '#030a0e', viewportFit: 'cover' };

export async function generateMetadata(): Promise<Metadata> {
    const [t, locale] = await Promise.all([getTranslations('meta'), getLocale()]);
    const title = t('title');
    const description = t('description');

    return {
        metadataBase: new URL(siteUrl),
        title,
        description,
        authors: [{ name: 'Max Poshyvak', url: siteUrl }],
        openGraph: {
            type: 'website',
            siteName: 'Max Poshyvak',
            url: '/',
            title,
            description,
            locale: locale === 'uk' ? 'uk_UA' : 'en_US',
        },
        twitter: { card: 'summary_large_image', title, description },
    };
}

export default async function RootLayout({ children }: { children: ReactNode }) {
    const locale = await getLocale();

    return (
        <html lang={locale} suppressHydrationWarning>
            <head>
                <script dangerouslySetInnerHTML={{ __html: detectLocaleScript }} />
                <script
                    dangerouslySetInnerHTML={{
                        __html: `
                            try {
                                if (localStorage.getItem('theme') === 'dark' || (!('theme' in localStorage) && window.matchMedia('(prefers-color-scheme: dark)').matches)) {
                                    document.documentElement.classList.add('dark')
                                } else {
                                    document.documentElement.classList.remove('dark')
                                }
                            } catch (_) {}
                        `,
                    }}
                />
            </head>
            <body>
                <ErrorReporter />
                <NextIntlClientProvider>
                    <QueryProvider>
                        {children}
                        <AdminEasterEgg />
                    </QueryProvider>
                </NextIntlClientProvider>
            </body>
        </html>
    );
}
