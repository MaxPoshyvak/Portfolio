import SkillCard from './SkillCard';
import { Skill } from '@my-app/database';

export default function SkillsGrid({ skills }: { skills: Skill[] }) {
    return (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {skills.map((skill) => (
                <div key={skill.id} className="h-full">
                    <SkillCard skill={skill} />
                </div>
            ))}
        </div>
    );
}
