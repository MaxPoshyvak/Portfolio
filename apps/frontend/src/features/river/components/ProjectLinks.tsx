import type { Project } from '@my-app/database';
import { useTranslations } from 'next-intl';
import { GithubIcon } from './icons';

export default function ProjectLinks({ project }: { project: Project }) {
    const t = useTranslations('river');

    return (
        <div className="acts">
            {project.projectUrl && (
                <a className="visit" href={project.projectUrl} target="_blank" rel="noreferrer">
                    {t('visit')}
                </a>
            )}
            <a className="code" href={project.githubUrl} target="_blank" rel="noreferrer">
                <GithubIcon />
                {t('code')}
            </a>
        </div>
    );
}
