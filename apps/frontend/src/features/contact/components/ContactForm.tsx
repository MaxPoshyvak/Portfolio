'use client';

import { useState } from 'react';
import { useSendContact } from '../hooks/useContact';
import SocialLinks from '@/components/ui/SocialLinks';
import { ContactDTO } from '@my-app/types';

export default function ContactForm() {
    const { mutate, isPending } = useSendContact();

    const [form, setForm] = useState<ContactDTO>({ name: '', email: '', message: '' });
    const [status, setStatus] = useState<'idle' | 'success' | 'error'>('idle');
    const [errorMsg, setErrorMsg] = useState('');

    const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
        setForm((prev) => ({ ...prev, [e.target.name]: e.target.value }));
    };

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        setStatus('idle');
        setErrorMsg('');

        const payload: ContactDTO = {
            name: form.name.trim(),
            email: form.email.trim(),
            message: form.message.trim(),
        };

        mutate(payload, {
            onSuccess: (res) => {
                if (res.success) {
                    setStatus('success');
                    setForm({ name: '', email: '', message: '' });
                } else {
                    setStatus('error');
                    setErrorMsg(res.error);
                }
            },
            onError: (err) => {
                setStatus('error');
                setErrorMsg(err.message);
            },
        });
    };

    const inputClass =
        'w-full px-4 py-3 rounded-xl bg-white/80 dark:bg-slate-900/80 border border-slate-200/70 dark:border-slate-700/70 text-slate-900 dark:text-white placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-indigo-500/50 transition-all';

    return (
        <div className="rounded-3xl bg-white/85 dark:bg-slate-900/80 border border-slate-200/60 dark:border-slate-800/60 shadow-xl p-8">
            <form onSubmit={handleSubmit} className="space-y-5">
                <div>
                    <label className="block text-sm font-medium text-slate-600 dark:text-slate-300 mb-2">Name</label>
                    <input
                        data-magnetic="true"
                        type="text"
                        name="name"
                        value={form.name}
                        onChange={handleChange}
                        required
                        minLength={2}
                        maxLength={100}
                        placeholder="Your name"
                        className={inputClass}
                    />
                </div>

                <div>
                    <label className="block text-sm font-medium text-slate-600 dark:text-slate-300 mb-2">Email</label>
                    <input
                        data-magnetic="true"
                        type="email"
                        name="email"
                        value={form.email}
                        onChange={handleChange}
                        required
                        maxLength={255}
                        placeholder="you@example.com"
                        className={inputClass}
                    />
                </div>

                <div>
                    <label className="block text-sm font-medium text-slate-600 dark:text-slate-300 mb-2">Message</label>
                    <textarea
                        data-magnetic="true"
                        name="message"
                        value={form.message}
                        onChange={handleChange}
                        required
                        minLength={5}
                        maxLength={3000}
                        rows={5}
                        placeholder="Tell me about your project..."
                        className={`${inputClass} resize-none`}
                    />
                </div>

                {status === 'success' && (
                    <p className="text-sm font-medium text-emerald-500">
                        ✅ Message sent successfully! I'll get back to you soon.
                    </p>
                )}
                {status === 'error' && <p className="text-sm font-medium text-rose-500">❌ {errorMsg}</p>}

                <button
                    data-magnetic="true"
                    type="submit"
                    disabled={isPending}
                    className="w-full px-8 py-4 rounded-xl bg-gradient-to-r from-indigo-500 via-purple-500 to-pink-500 text-white font-semibold hover:opacity-90 disabled:opacity-60 transition-all duration-300 shadow-[0_0_40px_-10px_rgba(99,102,241,0.4)] flex items-center justify-center gap-2">
                    {isPending ? 'Sending...' : 'Send Message'}
                    {!isPending && (
                        <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path
                                strokeLinecap="round"
                                strokeLinejoin="round"
                                strokeWidth={2}
                                d="M14 5l7 7m0 0l-7 7m7-7H3"
                            />
                        </svg>
                    )}
                </button>
            </form>

            <div className="mt-8 pt-6 border-t border-slate-200/60 dark:border-slate-800/60">
                <p className="text-xs text-slate-400 dark:text-slate-500 mb-4 font-semibold uppercase tracking-widest">
                    Or find me on
                </p>
                <SocialLinks />
            </div>
        </div>
    );
}
