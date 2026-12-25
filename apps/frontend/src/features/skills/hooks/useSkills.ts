'use client';

import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';
import { CreateSkillDTO, UpdateSkillDTO } from '@my-app/types';
import { Skill } from '@my-app/database';
import { SkillsService } from '../api/skills.service';

export const useGetSkills = (initialData?: Skill[]) => {
    return useQuery({
        queryKey: ['skills'],
        queryFn: () => SkillsService.getSkills(),
        initialData,
    });
};

export const useCreateSkill = () => {
    const queryClient = useQueryClient();
    return useMutation({
        mutationFn: (dto: CreateSkillDTO) => SkillsService.createSkill(dto),
        onSuccess: () => {
            queryClient.invalidateQueries({ queryKey: ['skills'] });
        },
    });
};

export const useUpdateSkill = () => {
    const queryClient = useQueryClient();
    return useMutation({
        mutationFn: ({ id, dto }: { id: string; dto: UpdateSkillDTO }) => SkillsService.updateSkill(id, dto),
        onSuccess: () => {
            queryClient.invalidateQueries({ queryKey: ['skills'] });
        },
    });
};

export const useDeleteSkill = () => {
    const queryClient = useQueryClient();
    return useMutation({
        mutationFn: (id: string) => SkillsService.deleteSkill(id),
        onSuccess: () => {
            queryClient.invalidateQueries({ queryKey: ['skills'] });
        },
    });
};

export type { Skill };
