import ProjectCard from './ProjectCard';
import { Project } from '@my-app/database';
import { StaggerContainer, StaggerItem } from '@/components/ui/Stagger';

export default function ProjectsGrid({ projects }: { projects: Project[] }) {
    return (
        <StaggerContainer amount={0} className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-8">
            {projects.map((project) => (
                <StaggerItem key={project.id} className="h-full">
                    <ProjectCard project={project} />
                </StaggerItem>
            ))}
        </StaggerContainer>
    );
}
