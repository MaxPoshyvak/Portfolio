'use client';

import HeroContent from '@/features/hero/components/HeroContent';
import ProfileCard from '@/features/hero/components/ProfileCard';
import HeroContentSkeleton from '@/features/hero/components/Skeletons/HeroContentSkeleton';
import ProfileCardSkeleton from '@/features/hero/components/Skeletons/ProfileCardSkeleton';
import { useGetProfileData } from '@/features/hero/hooks/useHero';
import { useLocale, useTranslations } from 'next-intl';
import { profileText } from '@/i18n/localized';
import React from 'react';

export default function HeroContentContainer() {
    const t = useTranslations('hero');
    const locale = useLocale();
    const { data: ProfileData, isLoading, isError } = useGetProfileData();

    if (isError) {
        return (
            <div className="w-full flex flex-col items-center justify-center py-20 text-center">
                <div className="w-16 h-16 mb-6 rounded-full bg-red-100 dark:bg-red-900/20 flex items-center justify-center text-red-500 text-2xl">
                    ⚠️
                </div>
                <h2 className="text-2xl font-bold text-slate-900 dark:text-white mb-3">{t('errorTitle')}</h2>
                <p className="text-slate-500 dark:text-slate-400 max-w-md mx-auto mb-8">
                    {t('errorText')}
                </p>
                <button
                    onClick={() => window.location.reload()}
                    className="px-6 py-3 rounded-xl bg-slate-900 dark:bg-white text-white dark:text-slate-900 font-medium hover:scale-105 transition-transform">
                    {t('tryAgain')}
                </button>
            </div>
        );
    }
    return (
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-8 items-center">
            <div className="order-2 lg:order-1 flex flex-col justify-center">
                {isLoading || !ProfileData ? (
                    <HeroContentSkeleton />
                ) : (
                    <HeroContent {...profileText(ProfileData, locale)} />
                )}
            </div>

            <div className="order-1 lg:order-2 flex justify-center items-center h-full">
                {isLoading || !ProfileData ? <ProfileCardSkeleton /> : <ProfileCard imageUrl={ProfileData.photoUrl} />}
            </div>
        </div>
    );
}
