'use client';

interface ToggleProps {
    checked: boolean;
    onChange: (checked: boolean) => void;
    label?: string;
    disabled?: boolean;
}

export default function Toggle({ checked, onChange, label, disabled }: ToggleProps) {
    return (
        <button
            data-magnetic="true"
            type="button"
            role="switch"
            aria-checked={checked}
            aria-label={label}
            disabled={disabled}
            onClick={() => onChange(!checked)}
            className={`relative inline-flex h-6 w-11 shrink-0 items-center rounded-full transition-colors duration-200 focus:outline-none focus:ring-2 focus:ring-indigo-500/40 disabled:cursor-not-allowed disabled:opacity-50 ${
                checked ? 'bg-emerald-500' : 'bg-slate-300 dark:bg-slate-700'
            }`}>
            <span
                className={`inline-block h-5 w-5 transform rounded-full bg-white shadow transition-transform duration-200 ${
                    checked ? 'translate-x-[1.375rem]' : 'translate-x-0.5'
                }`}
            />
        </button>
    );
}
