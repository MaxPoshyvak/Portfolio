'use client';

import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';
import { AdminService } from '../api/admin.service';
import { CreateSkillDTO, UpdateProfileDTO, UpdateProjectDTO, UpdateSkillDTO } from '@my-app/types';

export const useGetProjectsAdmin = () => {
    return useQuery({
        queryKey: ['projects-admin'],
        queryFn: () => AdminService.getProjectsAdmin(),
    });
};

export const useSyncProjects = () => {
    const queryClient = useQueryClient();
    return useMutation({
        mutationFn: () => AdminService.syncProjects(),
        onSuccess: () => {
            queryClient.invalidateQueries({ queryKey: ['projects-admin'] });
            queryClient.invalidateQueries({ queryKey: ['projects'] });
        },
    });
};

export const useSyncProject = () => {
    const queryClient = useQueryClient();
    return useMutation({
        mutationFn: ({ githubId }: { githubId: number }) => AdminService.syncProjectByGithubId(githubId),
        onSuccess: () => {
            queryClient.invalidateQueries({ queryKey: ['projects-admin'] });
            queryClient.invalidateQueries({ queryKey: ['projects'] });
        },
    });
};

export const useEditProject = () => {
    const queryClient = useQueryClient();
    return useMutation({
        mutationFn: ({ id, data }: { id: string; data: UpdateProjectDTO }) => AdminService.editProject(id, data),
        onSuccess: () => {
            queryClient.invalidateQueries({ queryKey: ['projects-admin'] });
            queryClient.invalidateQueries({ queryKey: ['projects'] });
        },
    });
};

export const useCreateSkill = () => {
    const queryClient = useQueryClient();
    return useMutation({
        mutationFn: (dto: CreateSkillDTO) => AdminService.addSkill(dto),
        onSuccess: () => {
            queryClient.invalidateQueries({ queryKey: ['skills'] });
        },
    });
};

export const useUpdateSkill = () => {
    const queryClient = useQueryClient();
    return useMutation({
        mutationFn: ({ id, dto }: { id: string; dto: UpdateSkillDTO }) => AdminService.updateSkill(id, dto),
        onSuccess: () => {
            queryClient.invalidateQueries({ queryKey: ['skills'] });
        },
    });
};

export const useDeleteSkill = () => {
    const queryClient = useQueryClient();
    return useMutation({
        mutationFn: (id: string) => AdminService.deleteSkill(id),
        onSuccess: () => {
            queryClient.invalidateQueries({ queryKey: ['skills'] });
        },
    });
};

export const useUpdateProfile = () => {
    const queryClient = useQueryClient();
    return useMutation({
        mutationFn: (dto: UpdateProfileDTO) => AdminService.updateProfile(dto),
        onSuccess: () => {
            queryClient.invalidateQueries({ queryKey: ['profile'] });
        },
    });
};

export const useGetContactMessages = () => {
    return useQuery({
        queryKey: ['contact-messages'],
        queryFn: () => AdminService.getContactMessages(),
    });
};

export const useDeleteContactMessage = () => {
    const queryClient = useQueryClient();
    return useMutation({
        mutationFn: (id: string) => AdminService.deleteContactMessage(id),
        onSuccess: () => {
            queryClient.invalidateQueries({ queryKey: ['contact-messages'] });
        },
    });
};
