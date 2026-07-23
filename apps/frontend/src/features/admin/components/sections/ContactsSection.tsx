'use client';

import AdminCard from '../ui/AdminCard';
import { useToast } from '../ui/Toast';

export default function ContactsSection() {
    const { notify } = useToast();

    return (
        <AdminCard
            title="Contact messages"
            description="Review messages submitted through the contact form.">
            <div className="flex flex-col items-start gap-4 rounded-xl border border-dashed border-slate-300 p-6 text-center dark:border-slate-700">
                <p className="text-sm text-slate-500 dark:text-slate-400">
                    The message inbox isn’t wired up yet. It will let you read and manage contact requests in a future
                    update.
                </p>
                <button
                    onClick={() => notify('Contact messages viewer is coming soon', 'info')}
                    className="rounded-xl bg-slate-900 px-4 py-2 text-sm font-semibold text-white transition-colors hover:bg-slate-800 dark:bg-white dark:text-slate-900 dark:hover:bg-slate-100">
                    View messages
                </button>
            </div>
        </AdminCard>
    );
}
