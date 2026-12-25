'use client';

import { useQuery } from '@tanstack/react-query';
import type { Project } from '@my-app/database';
import { ProjectsService } from '../api/projects.service';

export const useGetProjects = (initialData?: Project[]) => {
    return useQuery({
        queryKey: ['projects'],
        queryFn: () => ProjectsService.getProjects(),
        initialData,
    });
};
