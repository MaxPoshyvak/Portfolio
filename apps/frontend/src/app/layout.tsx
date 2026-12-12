import { QueryProvider } from '@/lib/query-client';
import { ReactNode } from 'react';
import './globals.css';
import AdminEasterEgg from '@/components/shared/AdminEasterEgg';
import Terminal from '@/components/shared/Terminal';
import StickyCursor from '@/components/ui/StickyCursor';
import ErrorReporter from '@/components/shared/ErrorReporter';
import { Metadata } from 'next';

export const metadata: Metadata = {
    title: 'Max Poshyvak — Full-Stack Developer',
    description:
        'Portfolio of Maksym Poshyvak, Full-Stack Developer specializing in Next.js, TypeScript, and modern web technologies.',
};

export default function RootLayout({ children }: { children: ReactNode }) {
    return (
        <html lang="uk" suppressHydrationWarning>
            <head>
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
                <QueryProvider>
                    {children}
                    <StickyCursor />
                    <AdminEasterEgg />
                    <Terminal />
                </QueryProvider>
            </body>
        </html>
    );
}
