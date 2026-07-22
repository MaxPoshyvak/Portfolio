'use client';

import { useQuery } from '@tanstack/react-query';
import { ProjectsService } from '../api/projects.service';

export const useGetProjects = () => {
    return useQuery({
        queryKey: ['projects'],
        queryFn: () => ProjectsService.getProjects(),
    });
};
