import { useTranslations } from 'next-intl';
import { type FormEvent, useEffect, useRef, useState } from 'react';
import { useAskAI } from '@/features/hero/hooks/useHero';
import { ApiError } from '@/lib/api-client';

const WORD_DELAY_MS = 45;
const HINTS = ['askStack', 'askProjects', 'askHome'] as const;

interface Exchange {
    question: string;
    /** Missing while the AI is thinking. */
    answer?: string;
    error?: 'rateLimit' | 'aiError';
}

/** The paper from the bottle: questions about Max, answered by the AI. */
export default function BottleNote({ open, onClose }: { open: boolean; onClose: () => void }) {
    const t = useTranslations('river');
    const { mutateAsync: askAI, isPending } = useAskAI();
    const [log, setLog] = useState<Exchange[]>([]);
    const logRef = useRef<HTMLDivElement>(null);
    const noteRef = useRef<HTMLDivElement>(null);
    const inputRef = useRef<HTMLInputElement>(null);
    const closeRef = useRef<HTMLButtonElement>(null);

    useEffect(() => {
        if (!open) return;
        const bottle = document.activeElement as HTMLElement | null;
        // On a phone the keyboard would cover the note, so only a mouse user starts in the field.
        const timer = setTimeout(() => {
            const target = matchMedia('(hover: none)').matches ? closeRef.current : inputRef.current;
            target?.focus({ preventScroll: true });
        }, 420);
        const closeOutside = (event: PointerEvent) => {
            if (!(event.target as Element).closest('.note, .bottle')) onClose();
        };
        const closeOnEscape = (event: KeyboardEvent) => {
            if (event.key !== 'Escape') return;
            onClose();
            bottle?.focus({ preventScroll: true });
        };
        window.addEventListener('pointerdown', closeOutside);
        window.addEventListener('keydown', closeOnEscape);
        return () => {
            clearTimeout(timer);
            window.removeEventListener('pointerdown', closeOutside);
            window.removeEventListener('keydown', closeOnEscape);
        };
    }, [open, onClose]);

    useEffect(() => {
        logRef.current?.scrollTo({ top: logRef.current.scrollHeight });
    }, [log]);

    const ask = async (text: string) => {
        const question = text.trim();
        if (!question || isPending) return;

        // The same secret word works everywhere on the site.
        if (question.toLowerCase() === 'admin') {
            onClose();
            window.dispatchEvent(new CustomEvent('trigger-admin-easter-egg'));
            return;
        }

        const finish = (result: Partial<Exchange>) =>
            setLog((prev) => prev.map((item, i) => (i === prev.length - 1 ? { ...item, ...result } : item)));

        setLog((prev) => [...prev, { question }]);
        try {
            finish({ answer: (await askAI(question)).replaceAll('**', '') });
        } catch (error) {
            finish({ error: error instanceof ApiError && error.status === 429 ? 'rateLimit' : 'aiError' });
        }
    };

    const submit = (event: FormEvent<HTMLFormElement>) => {
        event.preventDefault();
        if (isPending || !inputRef.current) return;
        void ask(inputRef.current.value);
        inputRef.current.value = '';
    };

    return (
        <div ref={noteRef} className={open ? 'note open' : 'note'} role="dialog" aria-label={t('askAI')} inert={!open}>
            <div className="page">
                <div className="in">
                    <div className="top">
                        <h3>{t('noteTitle')}</h3>
                        <button ref={closeRef} type="button" className="x" onClick={onClose}>
                            {t('fold')}
                        </button>
                    </div>
                    <div ref={logRef} className="log" aria-live="polite" tabIndex={0}>
                        <p className="demo">{t('noteIntro')}</p>
                        {log.map((item, i) => (
                            <div key={i} className="pair">
                                <p className="q">{item.question}</p>
                                <p className="a">
                                    {item.answer?.split(/\s+/).map((word, j) => (
                                        <span key={j} style={{ animationDelay: `${j * WORD_DELAY_MS}ms` }}>
                                            {word}{' '}
                                        </span>
                                    ))}
                                    {item.error && t(item.error)}
                                    {!item.answer && !item.error && (
                                        <i className="dots" role="img" aria-label={t('thinking')}>
                                            <b />
                                            <b />
                                            <b />
                                        </i>
                                    )}
                                </p>
                            </div>
                        ))}
                    </div>
                    {log.length === 0 && (
                        <div className="try">
                            {HINTS.map((hint) => (
                                <button key={hint} type="button" onClick={() => void ask(t(hint))}>
                                    {t(hint)}
                                </button>
                            ))}
                        </div>
                    )}
                    <form noValidate onSubmit={submit}>
                        <label htmlFor="note-question">{t('question')}</label>
                        <input ref={inputRef} id="note-question" autoComplete="off" maxLength={300} />
                        <button disabled={isPending}>{t('ask')}</button>
                    </form>
                </div>
            </div>
            <div className="roll" />
        </div>
    );
}
