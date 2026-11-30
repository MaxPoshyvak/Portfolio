import ProjectCard from './ProjectCard';
import { Project } from '@my-app/database';
import PageTransition from '@/components/ui/PageTransition';

export default function ProjectsGrid({ projects }: { projects: Project[] }) {
    return (
        <PageTransition className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-8">
            {projects.map((project, index) => (
                <div key={project.id} className="h-full">
                    <ProjectCard project={project} priority={index < 3} />
                </div>
            ))}
        </PageTransition>
    );
}
