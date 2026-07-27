import SkillCard from './SkillCard';
import { Skill } from '@my-app/database';
import { StaggerContainer, StaggerItem } from '@/components/ui/Stagger';

export default function SkillsGrid({ skills }: { skills: Skill[] }) {
    const animationKey = skills.map((skill) => skill.id).join('-');

    return (
        <StaggerContainer
            key={animationKey}
            className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {skills.map((skill) => (
                <StaggerItem key={skill.id} className="h-full">
                    <SkillCard skill={skill} />
                </StaggerItem>
            ))}
        </StaggerContainer>
    );
}
