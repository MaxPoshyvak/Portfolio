'use client';

import { motion } from 'framer-motion';
import { Mail, Inbox } from 'lucide-react';
import SectionHeading from '../ui/SectionHeading';
import { useToast } from '../ui/Toast';

export default function ContactsSection() {
    const { notify } = useToast();

    return (
        <div>
            <SectionHeading
                title="Contacts"
                badge="Inbox"
                subtitle="Review messages submitted through your contact form."
            />

            <motion.div
                initial={{ opacity: 0, y: 18 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.4, ease: 'easeOut' }}
                className="flex flex-col items-center gap-5 rounded-3xl border border-dashed border-slate-300 bg-white/60 p-12 text-center backdrop-blur-xl dark:border-slate-700 dark:bg-slate-900/60">
                <div className="flex h-16 w-16 items-center justify-center rounded-2xl bg-gradient-to-tr from-indigo-500 to-purple-500 text-white shadow-md">
                    <Inbox className="h-8 w-8" />
                </div>
                <div>
                    <h3 className="text-xl font-bold text-slate-900 dark:text-white">No inbox yet</h3>
                    <p className="mx-auto mt-2 max-w-md text-sm text-slate-500 dark:text-slate-400">
                        The contact message viewer isn’t wired up on the backend. Once it is, you’ll be able to read and manage
                        incoming messages right here.
                    </p>
                </div>
                <button
                    onClick={() => notify('Contact messages viewer is coming soon', 'info')}
                    className="inline-flex items-center gap-2 rounded-xl bg-slate-900 px-4 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-slate-800 dark:bg-white dark:text-slate-900 dark:hover:bg-slate-100">
                    <Mail className="h-4 w-4" />
                    View messages
                </button>
            </motion.div>
        </div>
    );
}
