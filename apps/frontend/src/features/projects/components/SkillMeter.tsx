import { useTranslations } from 'next-intl';

export default function SkillMeter({ frontend, backend }: { frontend: number; backend: number }) {
    const t = useTranslations('projects');
    const total = frontend + backend;
    if (total <= 0) return null;

    const sides = [
        { label: t('frontend'), value: frontend, color: 'bg-indigo-500' },
        { label: t('backend'), value: backend, color: 'bg-pink-500' },
    ].filter((side) => side.value > 0);

    return (
        <div>
            <div className="flex justify-between gap-3 text-xs font-medium text-slate-500 dark:text-slate-400 mb-2">
                {sides.map((side) => (
                    <span key={side.label} className="inline-flex items-center gap-1.5">
                        <span className={`h-2 w-2 rounded-full ${side.color}`} aria-hidden />
                        {side.label}
                        {sides.length > 1 && ` ${side.value}%`}
                    </span>
                ))}
            </div>
            <div className="flex h-2 w-full gap-0.5 rounded-full overflow-hidden" aria-hidden>
                {sides.map((side) => (
                    <div key={side.label} className={side.color} style={{ width: `${(side.value / total) * 100}%` }} />
                ))}
            </div>
        </div>
    );
}
