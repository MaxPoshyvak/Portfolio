import { QueryProvider } from '@/lib/query-client';
import { ReactNode } from 'react';
import './globals.css';
import AdminEasterEgg from '@/components/shared/AdminEasterEgg';

export default function RootLayout({ children }: { children: ReactNode }) {
    return (
        <html lang="uk">
            <body>
                <QueryProvider>
                    {children}
                    <AdminEasterEgg />
                </QueryProvider>
            </body>
        </html>
    );
}
