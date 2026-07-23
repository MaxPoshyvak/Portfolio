'use client';

import { useMutation, useQuery } from '@tanstack/react-query';
import { AdminService } from '../api/admin.service';
import { CreateSkillDTO, UpdateProfileDTO, UpdateProjectDTO, UpdateSkillDTO } from '@my-app/types';

export const useSyncProjects = () => {
    return useQuery({
        queryKey: ['sync-projects'],
        queryFn: () => AdminService.syncProjects(),
    });
};

export const useEditProject = () => {
    return useMutation({
        mutationFn: ({ id, data }: { id: string; data: UpdateProjectDTO }) => AdminService.editProject(id, data),
    });
};

export const useDeleteSkill = () => {
    return useMutation({
        mutationFn: (id: string) => AdminService.deleteSkill(id),
    });
};

export const useUpdateSkill = () => {
    return useMutation({
        mutationFn: ({ id, dto }: { id: string; dto: UpdateSkillDTO }) => AdminService.updateSkill(id, dto),
    });
};

export const useUpdateProfile = () => {
    return useMutation({
        mutationFn: (updateProfileDto: UpdateProfileDTO) => AdminService.updateProfile(updateProfileDto),
    });
};

export const useCreateSkill = () => {
    return useMutation({
        mutationFn: (dto: CreateSkillDTO) => AdminService.addSkill(dto),
    });
};
