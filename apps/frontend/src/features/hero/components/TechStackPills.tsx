import { useTranslations } from 'next-intl';
import { techStack } from '@/lib/data';

export default function TechStackPills() {
    const t = useTranslations('hero');

    return (
        <div className="mt-24 pt-8 border-t border-slate-200/60 dark:border-slate-800/60 text-center lg:text-left">
            <p className="text-xs text-slate-400 dark:text-slate-500 mb-6 font-semibold uppercase tracking-widest">
                {t('techStack')}
            </p>
            <div className="flex flex-wrap justify-center lg:justify-start gap-3 md:gap-4">
                {techStack.map((tech) => (
                    <span
                        key={tech}
                        className="px-4 py-2 rounded-lg bg-white/60 dark:bg-slate-900/60 border border-slate-200/50 dark:border-slate-800/50 backdrop-blur-sm text-sm font-medium text-slate-700 dark:text-slate-300 shadow-sm hover:-translate-y-1 transition-transform cursor-default">
                        {tech}
                    </span>
                ))}
            </div>
        </div>
    );
}
