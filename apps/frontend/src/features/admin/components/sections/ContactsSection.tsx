'use client';

import { useMemo, useState } from 'react';
import { motion, Variants } from 'framer-motion';
import { Mail, Inbox, Trash2, RefreshCw, Search, Copy, Check, ExternalLink, Clock, Eye } from 'lucide-react';
import type { ContactMessage } from '@my-app/database';
import { getErrorMessage } from '@my-app/types';
import SectionHeading from '../ui/SectionHeading';
import Modal from '../ui/Modal';
import { useToast } from '../ui/Toast';
import { useDeleteContactMessage, useGetContactMessages } from '@/features/admin/hooks/useAdmin';

const listVariants: Variants = {
    hidden: {},
    show: { transition: { staggerChildren: 0.05 } },
};

const cardVariant: Variants = {
    hidden: { opacity: 0, y: 14 },
    show: { opacity: 1, y: 0, transition: { duration: 0.3, ease: 'easeOut' } },
};

function formatDate(dateValue: Date | string) {
    const date = new Date(dateValue);
    if (Number.isNaN(date.getTime())) return '';
    return new Intl.DateTimeFormat('en-US', {
        month: 'short',
        day: 'numeric',
        year: 'numeric',
        hour: '2-digit',
        minute: '2-digit',
    }).format(date);
}

function getInitials(name: string) {
    const parts = name.trim().split(/\s+/);
    if (parts.length >= 2) {
        return `${parts[0][0]}${parts[1][0]}`.toUpperCase();
    }
    return name.trim().slice(0, 2).toUpperCase() || '?';
}

export default function ContactsSection() {
    const { notify } = useToast();
    const { data: messages, isLoading, isFetching, isError, error, refetch } = useGetContactMessages();
    const deleteMutation = useDeleteContactMessage();

    const [search, setSearch] = useState('');
    const [selected, setSelected] = useState<ContactMessage | null>(null);
    const [confirmDeleteId, setConfirmDeleteId] = useState<string | null>(null);
    const [copiedEmail, setCopiedEmail] = useState(false);

    const filtered = useMemo(() => {
        if (!messages) return [];
        const q = search.trim().toLowerCase();
        if (!q) return messages;
        return messages.filter(
            (m) =>
                m.name.toLowerCase().includes(q) ||
                m.email.toLowerCase().includes(q) ||
                m.message.toLowerCase().includes(q),
        );
    }, [messages, search]);

    const handleCopyEmail = async (email: string) => {
        try {
            await navigator.clipboard.writeText(email);
            setCopiedEmail(true);
            notify('Email copied to clipboard', 'success');
            setTimeout(() => setCopiedEmail(false), 2000);
        } catch {
            notify('Failed to copy email', 'error');
        }
    };

    const handleDelete = async (id: string) => {
        try {
            const res = await deleteMutation.mutateAsync(id);
            if (res.success) {
                notify('Message deleted', 'success');
                if (selected?.id === id) setSelected(null);
                setConfirmDeleteId(null);
            } else {
                notify(res.error || 'Failed to delete message', 'error');
            }
        } catch (err) {
            notify(getErrorMessage(err), 'error');
        }
    };

    return (
        <div>
            <SectionHeading
                title="Contacts"
                badge={messages ? `${messages.length} messages` : 'Inbox'}
                subtitle="Messages submitted through your public Contact Me form are saved here."
            />

            {/* Toolbar */}
            <div className="mb-6 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
                <div className="relative flex-1 max-w-md">
                    <Search className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
                    <input
                        type="text"
                        value={search}
                        onChange={(e) => setSearch(e.target.value)}
                        placeholder="Search by name, email or message..."
                        className="w-full rounded-xl border border-slate-200/70 bg-white/85 py-2.5 pl-10 pr-4 text-sm text-slate-900 placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-indigo-500/50 dark:border-slate-700/70 dark:bg-slate-900/80 dark:text-white"
                    />
                </div>

                <button
                    type="button"
                    onClick={() => refetch()}
                    disabled={isFetching}
                    className="inline-flex items-center justify-center gap-2 rounded-xl border border-slate-200/70 bg-white/85 px-4 py-2.5 text-sm font-semibold text-slate-700 shadow-sm transition-colors hover:bg-slate-100 disabled:opacity-60 dark:border-slate-700/70 dark:bg-slate-900/80 dark:text-slate-200 dark:hover:bg-slate-800">
                    <RefreshCw className={`h-4 w-4 ${isFetching ? 'animate-spin' : ''}`} />
                    Refresh
                </button>
            </div>

            {/* Loading */}
            {isLoading && (
                <div className="space-y-4">
                    {Array.from({ length: 3 }).map((_, i) => (
                        <div
                            key={i}
                            className="h-32 rounded-3xl bg-slate-200/60 dark:bg-slate-800/60 animate-pulse"
                        />
                    ))}
                </div>
            )}

            {/* Error */}
            {isError && (
                <div className="rounded-3xl border border-rose-200 bg-rose-50/70 p-8 text-center dark:border-rose-900/40 dark:bg-rose-950/30">
                    <p className="text-sm font-medium text-rose-600 dark:text-rose-400">
                        Failed to load messages: {(error as Error)?.message}
                    </p>
                    <button
                        type="button"
                        onClick={() => refetch()}
                        className="mt-4 inline-flex items-center gap-2 rounded-xl bg-rose-600 px-4 py-2 text-xs font-semibold text-white hover:bg-rose-500">
                        <RefreshCw className="h-3.5 w-3.5" />
                        Try again
                    </button>
                </div>
            )}

            {/* Empty */}
            {!isLoading && !isError && filtered.length === 0 && (
                <motion.div
                    initial={{ opacity: 0, y: 18 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.35, ease: 'easeOut' }}
                    className="flex flex-col items-center gap-4 rounded-3xl border border-dashed border-slate-300 bg-white/75 p-12 text-center dark:border-slate-700 dark:bg-slate-900/75">
                    <div className="flex h-16 w-16 items-center justify-center rounded-2xl bg-gradient-to-tr from-indigo-500 to-purple-500 text-white shadow-md">
                        <Inbox className="h-8 w-8" />
                    </div>
                    <div>
                        <h3 className="text-xl font-bold text-slate-900 dark:text-white">
                            {search ? 'No matching messages' : 'Inbox is empty'}
                        </h3>
                        <p className="mx-auto mt-2 max-w-md text-sm text-slate-500 dark:text-slate-400">
                            {search
                                ? 'Try a different search query or clear the filter.'
                                : 'Messages submitted on the Contact page will appear here automatically.'}
                        </p>
                    </div>
                </motion.div>
            )}

            {/* Messages list */}
            {!isLoading && !isError && filtered.length > 0 && (
                <motion.div variants={listVariants} initial="hidden" animate="show" className="space-y-4">
                    {filtered.map((msg) => (
                        <motion.article
                            key={msg.id}
                            variants={cardVariant}
                            className="group relative rounded-3xl border border-slate-200/60 bg-white/85 p-6 shadow-lg transition-all duration-200 hover:-translate-y-0.5 hover:shadow-xl dark:border-slate-800/60 dark:bg-slate-900/80">
                            <div className="flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between">
                                <div className="flex items-start gap-4 min-w-0">
                                    <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-gradient-to-tr from-indigo-500 via-purple-500 to-pink-500 text-sm font-bold text-white shadow-md">
                                        {getInitials(msg.name)}
                                    </div>

                                    <div className="min-w-0 flex-1">
                                        <div className="flex flex-wrap items-center gap-x-3 gap-y-1">
                                            <h3 className="text-base font-bold text-slate-900 dark:text-white">
                                                {msg.name}
                                            </h3>
                                            <a
                                                href={`mailto:${msg.email}`}
                                                className="inline-flex items-center gap-1 text-xs font-medium text-indigo-600 hover:underline dark:text-indigo-400">
                                                <Mail className="h-3.5 w-3.5" />
                                                {msg.email}
                                            </a>
                                        </div>

                                        <p className="mt-1 flex items-center gap-1.5 text-xs text-slate-400 dark:text-slate-500">
                                            <Clock className="h-3.5 w-3.5" />
                                            {formatDate(msg.createdAt)}
                                        </p>

                                        <p className="mt-3 line-clamp-2 whitespace-pre-line text-sm leading-relaxed text-slate-600 dark:text-slate-300">
                                            {msg.message}
                                        </p>
                                    </div>
                                </div>

                                <div className="flex shrink-0 items-center gap-2 self-end sm:self-start">
                                    <button
                                        type="button"
                                        onClick={() => {
                                            setCopiedEmail(false);
                                            setSelected(msg);
                                        }}
                                        className="inline-flex items-center gap-1.5 rounded-xl bg-slate-100 px-3.5 py-2 text-xs font-semibold text-slate-700 transition-colors hover:bg-slate-200 dark:bg-slate-800 dark:text-slate-200 dark:hover:bg-slate-700">
                                        <Eye className="h-3.5 w-3.5" />
                                        Read
                                    </button>

                                    {confirmDeleteId === msg.id ? (
                                        <div className="flex items-center gap-1.5">
                                            <button
                                                type="button"
                                                onClick={() => handleDelete(msg.id)}
                                                disabled={deleteMutation.isPending}
                                                className="rounded-xl bg-rose-600 px-3 py-2 text-xs font-semibold text-white transition-colors hover:bg-rose-500 disabled:opacity-60">
                                                Confirm
                                            </button>
                                            <button
                                                type="button"
                                                onClick={() => setConfirmDeleteId(null)}
                                                className="rounded-xl bg-slate-100 px-2.5 py-2 text-xs font-semibold text-slate-600 hover:bg-slate-200 dark:bg-slate-800 dark:text-slate-300">
                                                Cancel
                                            </button>
                                        </div>
                                    ) : (
                                        <button
                                            type="button"
                                            onClick={() => setConfirmDeleteId(msg.id)}
                                            aria-label={`Delete message from ${msg.name}`}
                                            className="inline-flex items-center gap-1.5 rounded-xl bg-rose-50 px-3 py-2 text-xs font-semibold text-rose-600 transition-colors hover:bg-rose-100 dark:bg-rose-500/10 dark:text-rose-400 dark:hover:bg-rose-500/20">
                                            <Trash2 className="h-3.5 w-3.5" />
                                            Delete
                                        </button>
                                    )}
                                </div>
                            </div>
                        </motion.article>
                    ))}
                </motion.div>
            )}

            {/* Full message detail modal */}
            <Modal
                open={Boolean(selected)}
                onClose={() => setSelected(null)}
                title={selected ? `Message from ${selected.name}` : 'Message'}>
                {selected && (
                    <div className="space-y-5">
                        <div className="flex items-center gap-3 rounded-2xl bg-slate-50 p-4 dark:bg-slate-800/60">
                            <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-gradient-to-tr from-indigo-500 via-purple-500 to-pink-500 text-sm font-bold text-white">
                                {getInitials(selected.name)}
                            </div>
                            <div className="min-w-0 flex-1">
                                <p className="font-bold text-slate-900 dark:text-white">{selected.name}</p>
                                <p className="truncate text-xs text-slate-500 dark:text-slate-400">{selected.email}</p>
                                <p className="mt-0.5 text-[11px] text-slate-400 dark:text-slate-500">
                                    {formatDate(selected.createdAt)}
                                </p>
                            </div>
                        </div>

                        <div className="rounded-2xl border border-slate-200/70 bg-white p-4 text-sm leading-relaxed whitespace-pre-wrap text-slate-700 dark:border-slate-800 dark:bg-slate-950/50 dark:text-slate-200">
                            {selected.message}
                        </div>

                        <div className="flex flex-wrap items-center justify-between gap-2 pt-2">
                            <div className="flex items-center gap-2">
                                <button
                                    type="button"
                                    onClick={() => handleCopyEmail(selected.email)}
                                    className="inline-flex items-center gap-1.5 rounded-xl border border-slate-200 px-3.5 py-2 text-xs font-semibold text-slate-700 transition-colors hover:bg-slate-100 dark:border-slate-700 dark:text-slate-200 dark:hover:bg-slate-800">
                                    {copiedEmail ? <Check className="h-3.5 w-3.5 text-emerald-500" /> : <Copy className="h-3.5 w-3.5" />}
                                    {copiedEmail ? 'Copied' : 'Copy email'}
                                </button>

                                <a
                                    href={`mailto:${selected.email}?subject=Re:%20Portfolio%20Inquiry`}
                                    className="inline-flex items-center gap-1.5 rounded-xl bg-indigo-600 px-3.5 py-2 text-xs font-semibold text-white transition-colors hover:bg-indigo-500">
                                    <ExternalLink className="h-3.5 w-3.5" />
                                    Reply via email
                                </a>
                            </div>

                            <button
                                type="button"
                                onClick={() => handleDelete(selected.id)}
                                disabled={deleteMutation.isPending}
                                className="inline-flex items-center gap-1.5 rounded-xl bg-rose-50 px-3.5 py-2 text-xs font-semibold text-rose-600 transition-colors hover:bg-rose-100 disabled:opacity-60 dark:bg-rose-500/10 dark:text-rose-400 dark:hover:bg-rose-500/20">
                                <Trash2 className="h-3.5 w-3.5" />
                                Delete
                            </button>
                        </div>
                    </div>
                )}
            </Modal>
        </div>
    );
}
