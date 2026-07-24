import { InputHTMLAttributes, TextareaHTMLAttributes, SelectHTMLAttributes, ReactNode } from 'react';

const base =
    'w-full rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900 px-3 py-2 text-sm text-slate-900 dark:text-slate-100 placeholder:text-slate-400 focus:border-indigo-500 focus:ring-2 focus:ring-indigo-500/30 outline-none transition';

function Label({ label, children }: { label: string; children: ReactNode }) {
    return (
        <label className="block">
            <span className="mb-1.5 block text-xs font-semibold uppercase tracking-wider text-slate-500 dark:text-slate-400">
                {label}
            </span>
            {children}
        </label>
    );
}

export function TextField({
    label,
    className,
    ...props
}: { label?: string } & InputHTMLAttributes<HTMLInputElement>) {
    const input = <input className={`${base} ${className ?? ''}`} {...props} />;
    return label ? <Label label={label}>{input}</Label> : input;
}

export function TextArea({
    label,
    rows = 4,
    className,
    ...props
}: { label?: string; rows?: number } & TextareaHTMLAttributes<HTMLTextAreaElement>) {
    const area = <textarea rows={rows} className={`${base} resize-y ${className ?? ''}`} {...props} />;
    return label ? <Label label={label}>{area}</Label> : area;
}

export function NumberField({
    label,
    className,
    ...props
}: { label?: string } & InputHTMLAttributes<HTMLInputElement>) {
    const input = <input type="number" className={`${base} ${className ?? ''}`} {...props} />;
    return label ? <Label label={label}>{input}</Label> : input;
}

export function SelectField({
    label,
    className,
    children,
    ...props
}: { label?: string; children: ReactNode } & SelectHTMLAttributes<HTMLSelectElement>) {
    const select = (
        <select className={`${base} ${className ?? ''}`} {...props}>
            {children}
        </select>
    );
    return label ? <Label label={label}>{select}</Label> : select;
}

export function CheckboxField({
    label,
    checked,
    onChange,
}: {
    label: string;
    checked: boolean;
    onChange: (checked: boolean) => void;
}) {
    return (
        <label className="flex items-center gap-2.5 cursor-pointer select-none">
            <input
                type="checkbox"
                checked={checked}
                onChange={(e) => onChange(e.target.checked)}
                className="h-4 w-4 rounded border-slate-300 dark:border-slate-700 text-indigo-600 focus:ring-indigo-500/30"
            />
            <span className="text-sm font-medium text-slate-700 dark:text-slate-300">{label}</span>
        </label>
    );
}
