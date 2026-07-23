import { ReactNode } from 'react';

export default function AdminCard({
    title,
    description,
    action,
    children,
    className,
}: {
    title?: string;
    description?: string;
    action?: ReactNode;
    children?: ReactNode;
    className?: string;
}) {
    return (
        <section
            className={`rounded-2xl border border-slate-200 bg-white p-6 shadow-sm dark:border-slate-800 dark:bg-slate-900 ${className ?? ''}`}>
            {(title || action) && (
                <div className="mb-5 flex items-start justify-between gap-4">
                    <div>
                        {title && (
                            <h2 className="text-lg font-bold text-slate-900 dark:text-white">{title}</h2>
                        )}
                        {description && (
                            <p className="mt-1 text-sm text-slate-500 dark:text-slate-400">{description}</p>
                        )}
                    </div>
                    {action}
                </div>
            )}
            {children}
        </section>
    );
}
