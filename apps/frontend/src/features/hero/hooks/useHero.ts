'use client';

import { useMutation, useQuery } from '@tanstack/react-query';
import { HeroService } from '../api/hero.service';

export const useGetProfileData = () => {
    return useQuery({
        queryKey: ['profile'],
        queryFn: () => HeroService.getProfileData(),
    });
};

export const useAskAI = () => {
    return useMutation({
        mutationFn: (question: string) => HeroService.askAI(question),
    });
};
