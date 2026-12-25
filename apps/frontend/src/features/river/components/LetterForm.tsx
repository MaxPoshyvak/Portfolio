import { useTranslations } from 'next-intl';
import { type FormEvent, useRef, useState } from 'react';
import { useSendContact } from '@/features/contact/hooks/useContact';
import { ApiError } from '@/lib/api-client';

type Problem = 'nameError' | 'emailError' | 'messageError' | 'sendRateLimit' | 'sendError';

const FIELDS = { nameError: 'name', emailError: 'email', messageError: 'message' } as const;

interface LetterFormProps {
    /** Folds the sheet into a boat; resolves when the boat is on the water. */
    onSent: () => Promise<void> | undefined;
    onAgain: () => void;
}

/** The contact form. It sails away only after the server has saved the message. */
export default function LetterForm({ onSent, onAgain }: LetterFormProps) {
    const t = useTranslations('river');
    const { mutateAsync: sendContact, isPending } = useSendContact();
    const [problem, setProblem] = useState<Problem | null>(null);
    const [isSent, setIsSent] = useState(false);
    const formRef = useRef<HTMLFormElement>(null);
    const badField = problem && problem in FIELDS ? FIELDS[problem as keyof typeof FIELDS] : null;

    const submit = async (event: FormEvent<HTMLFormElement>) => {
        event.preventDefault();
        if (isPending) return;
        const form = event.currentTarget;
        const data = new FormData(form);
        const value = (name: string) => String(data.get(name) ?? '').trim();
        const letter = {
            name: value('name'),
            email: value('email'),
            message: value('message'),
            website: value('website'),
        };

        const mistake =
            letter.name.length < 2
                ? 'nameError'
                : !/^\S+@\S+\.\S+$/.test(letter.email)
                  ? 'emailError'
                  : letter.message.length < 5
                    ? 'messageError'
                    : null;
        setProblem(mistake);
        if (mistake) {
            (form.elements.namedItem(FIELDS[mistake]) as HTMLElement).focus();
            return;
        }

        try {
            await sendContact(letter);
        } catch (error) {
            setProblem(error instanceof ApiError && error.status === 429 ? 'sendRateLimit' : 'sendError');
            return;
        }
        await onSent();
        form.reset();
        setIsSent(true);
    };

    const writeAgain = () => {
        setIsSent(false);
        onAgain();
        (formRef.current?.elements.namedItem('name') as HTMLElement | null)?.focus();
    };

    return (
        <>
            <form ref={formRef} className="sheet" noValidate onSubmit={submit}>
                <label>
                    {t('name')}
                    <input name="name" autoComplete="name" maxLength={100} aria-invalid={badField === 'name'} />
                </label>
                <label>
                    {t('email')}
                    <input
                        name="email"
                        type="email"
                        autoComplete="email"
                        maxLength={255}
                        aria-invalid={badField === 'email'}
                    />
                </label>
                <label>
                    {t('message')}
                    <textarea name="message" rows={2} maxLength={3000} aria-invalid={badField === 'message'} />
                </label>
                {/* Honeypot: people never see it, bots fill it in */}
                <input className="trap" name="website" tabIndex={-1} autoComplete="off" aria-hidden="true" />
                <div className="err" role="alert">
                    {problem && t(problem)}
                </div>
                <button className="send" disabled={isPending}>
                    {t(isPending ? 'sending' : 'send')}
                </button>
            </form>
            <div className="sent" role="status" hidden={!isSent}>
                <p>{t('sent')}</p>
                <button type="button" onClick={writeAgain}>
                    {t('writeAgain')}
                </button>
            </div>
        </>
    );
}
