import { useTranslations } from 'next-intl';

export default function SkillLevelMeter({ level, gradient }: { level: number; gradient: string }) {
    const t = useTranslations('skills');
    const max = 4;
    const normalized = Math.min(Math.max(level, 0), max);

    return (
        <div>
            <div className="flex items-center justify-between mb-1.5">
                <span className="text-xs font-medium text-slate-500 dark:text-slate-400">{t('level')}</span>
                <span className="text-xs font-semibold text-slate-700 dark:text-slate-200">{normalized}/4</span>
            </div>
            <div className="flex gap-1.5">
                {Array.from({ length: max }).map((_, i) => (
                    <div key={i} className="h-1.5 flex-1 rounded-full bg-slate-200 dark:bg-slate-800 overflow-hidden">
                        <div
                            className={`h-full rounded-full bg-gradient-to-r ${i < normalized ? gradient : ''} transition-all duration-500`}
                            style={{ width: i < normalized ? '100%' : '0%' }}
                        />
                    </div>
                ))}
            </div>
        </div>
    );
}
