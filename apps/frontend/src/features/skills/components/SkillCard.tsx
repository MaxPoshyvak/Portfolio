import Image from 'next/image';
import { Skill } from '@my-app/database';
import { useTranslations } from 'next-intl';
import { CATEGORY_META, isSkillCategory } from './categories';
import SkillLevelMeter from './SkillLevelMeter';
import SkillGlyph from './showcase/icons/SkillGlyph';

export default function SkillCard({ skill }: { skill: Skill }) {
    const t = useTranslations('skills');
    const category = (CATEGORY_META as Record<string, (typeof CATEGORY_META)[keyof typeof CATEGORY_META]>)[
        skill.category
    ] ?? {
        label: skill.category,
        gradient: 'from-slate-500 to-slate-400',
        badge: 'bg-slate-100 text-slate-700 dark:bg-slate-500/15 dark:text-slate-300',
    };

    const isImageIcon = !!skill.icon && /^https?:\/\//.test(skill.icon);

    return (
        <div className="group relative flex h-full flex-col rounded-3xl bg-white/85 dark:bg-slate-900/80 border border-slate-200/60 dark:border-slate-800/60 shadow-xl hover:shadow-2xl hover:-translate-y-1 transition-transform duration-300 overflow-hidden contain-card">
            <div
                className={`absolute inset-x-0 top-0 h-1 bg-gradient-to-r ${category.gradient} opacity-80`}
                aria-hidden
            />

            <div className="flex flex-1 flex-col p-6">
                <div className="flex items-start justify-between gap-3">
                    <div className="flex items-center gap-3">
                        <div
                            className={`flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-gradient-to-tr ${category.gradient} text-xl font-black text-white shadow-md`}>
                            {isImageIcon ? (
                                <Image
                                    src={skill.icon as string}
                                    alt={skill.name}
                                    width={32}
                                    height={32}
                                    className="h-7 w-7 rounded-md object-cover"
                                />
                            ) : (
                                <SkillGlyph skill={skill} className="h-6 w-6" />
                            )}
                        </div>
                        <div>
                            <h3 className="text-lg font-bold text-slate-900 dark:text-white tracking-tight">
                                {skill.name}
                            </h3>
                            <span
                                className={`mt-1 inline-block rounded-md px-2 py-0.5 text-xs font-semibold ${category.badge}`}>
                                {isSkillCategory(skill.category) ? t(`categories.${skill.category}`) : category.label}
                            </span>
                        </div>
                    </div>

                    {skill.year > 0 && (
                        <span className="shrink-0 text-xs font-medium text-slate-400 dark:text-slate-500">
                            {t('since', { year: String(skill.year) })}
                        </span>
                    )}
                </div>

                <div className="mt-6">
                    <SkillLevelMeter level={skill.level} gradient={category.gradient} />
                </div>
            </div>
        </div>
    );
}
