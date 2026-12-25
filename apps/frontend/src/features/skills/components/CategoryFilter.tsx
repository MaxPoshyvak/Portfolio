'use client';

import { useTranslations } from 'next-intl';
import { SKILL_CATEGORIES, SkillCategory } from './categories';

export type FilterValue = SkillCategory | 'all';

export default function CategoryFilter({
    active,
    counts,
    onChange,
}: {
    active: FilterValue;
    counts: Record<FilterValue, number>;
    onChange: (value: FilterValue) => void;
}) {
    const t = useTranslations('skills.categories');
    const tabs: { value: FilterValue; label: string }[] = [
        { value: 'all', label: t('all') },
        ...SKILL_CATEGORIES.map((c) => ({ value: c, label: t(c) })),
    ];

    return (
        <div className="flex flex-wrap items-center justify-center gap-2 mb-14">
            {tabs.map((tab) => {
                const isActive = active === tab.value;
                return (
                    <button
                        data-magnetic="true"
                        key={tab.value}
                        type="button"
                        onClick={() => onChange(tab.value)}
                        className={`inline-flex items-center gap-2 px-4 py-2 rounded-full text-sm font-semibold backdrop-blur-md border transition-all duration-200 ${
                            isActive
                                ? 'bg-slate-900 text-white dark:bg-white dark:text-slate-900 border-transparent shadow-md'
                                : 'bg-white/60 dark:bg-slate-900/60 border-slate-200/50 dark:border-slate-700/50 text-slate-600 dark:text-slate-300 hover:-translate-y-0.5'
                        }`}>
                        {tab.label}
                        <span
                            className={`rounded-full px-1.5 py-0.5 text-[10px] font-bold ${
                                isActive
                                    ? 'bg-white/20 text-white dark:bg-slate-900/20 dark:text-slate-900'
                                    : 'bg-slate-100 dark:bg-slate-800 text-slate-500 dark:text-slate-400'
                            }`}>
                            {counts[tab.value]}
                        </span>
                    </button>
                );
            })}
        </div>
    );
}
