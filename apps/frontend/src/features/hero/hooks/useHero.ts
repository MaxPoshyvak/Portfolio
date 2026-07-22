'use client';

import { useQuery } from '@tanstack/react-query';
import { HeroService } from '../api/hero.service';

export const useGetProfileData = () => {
    return useQuery({
        queryKey: ['profile'],
        queryFn: () => HeroService.getProfileData(),
    });
};
