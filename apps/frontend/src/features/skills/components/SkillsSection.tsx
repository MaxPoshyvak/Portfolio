import { useTranslations } from 'next-intl';
import SkillsGrid from './SkillsGrid';
import { CATEGORY_META, SKILL_CATEGORIES, Skill } from './categories';

export default function SkillsSection({ skills }: { skills: Skill[] }) {
    const t = useTranslations('skills.categories');
    const grouped = SKILL_CATEGORIES.map((category) => ({
        category,
        items: skills
            .filter((s) => s.category === category)
            .sort((a, b) => a.order - b.order),
    })).filter((group) => group.items.length > 0);

    if (grouped.length === 0) return null;

    return (
        <div className="space-y-14">
            {grouped.map((group) => {
                const meta = CATEGORY_META[group.category];
                return (
                    <section key={group.category}>
                        <div className="flex items-center gap-3 mb-6">
                            <span className={`h-3 w-3 rounded-full bg-gradient-to-r ${meta.gradient}`} />
                            <h2 className="text-2xl font-bold tracking-tight text-slate-900 dark:text-white">
                                {t(group.category)}
                            </h2>
                            <span className="text-sm font-medium text-slate-400 dark:text-slate-500">
                                {group.items.length}
                            </span>
                        </div>
                        <SkillsGrid skills={group.items} />
                    </section>
                );
            })}
        </div>
    );
}
