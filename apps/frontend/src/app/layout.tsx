import { QueryProvider } from '@/lib/query-client';
import { ReactNode } from 'react';
import './globals.css';
import AdminEasterEgg from '@/components/shared/AdminEasterEgg';
import Terminal from '@/components/shared/Terminal';
import StickyCursor from '@/components/ui/StickyCursor';
import ErrorReporter from '@/components/shared/ErrorReporter';
import { Metadata } from 'next';
import { NextIntlClientProvider } from 'next-intl';
import { getLocale, getTranslations } from 'next-intl/server';
import { detectLocaleScript } from '@/i18n/config';

export async function generateMetadata(): Promise<Metadata> {
    const t = await getTranslations('meta');
    return { title: t('title'), description: t('description') };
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
                        <StickyCursor />
                        <AdminEasterEgg />
                        <Terminal />
                    </QueryProvider>
                </NextIntlClientProvider>
            </body>
        </html>
    );
}
