'use client';

import Header from '@/components/shared/Header';
import BackgroundBlobs from '@/components/ui/BackgroundBlobs';
import HeroContent from '@/features/hero/components/HeroContent';
import ProfileCard from '@/features/hero/components/ProfileCard';
import TechStackPills from '@/features/hero/components/TechStackPills';
import { useGetProfileData } from '@/features/hero/hooks/useHero';
import { useTheme } from '@/hooks/useTheme';

export default function PortfolioHero() {
    const { theme, toggleTheme, mounted } = useTheme();

    const { data: ProfileData, isLoading, isError } = useGetProfileData();

    if (!ProfileData) return <div className="min-h-screen bg-slate-50 dark:bg-slate-950" />;

    if (isLoading) return <div className="min-h-screen bg-slate-50 dark:bg-slate-950">Loading...</div>;
    if (isError) return <div className="min-h-screen bg-slate-50 dark:bg-slate-950">Error loading profile data.</div>;

    if (!mounted) return <div className="min-h-screen bg-slate-50 dark:bg-slate-950" />;

    return (
        <div className="min-h-screen bg-slate-50 text-slate-900 dark:bg-slate-950 dark:text-slate-50 font-sans transition-colors duration-300 selection:bg-indigo-500 selection:text-white">
            <Header theme={theme} onToggleTheme={toggleTheme} />

            <main
                className="relative min-h-screen flex items-center justify-center pt-24 pb-20 overflow-hidden"
                id="home">
                <BackgroundBlobs />

                <div className="relative z-10 max-w-7xl mx-auto px-6 w-full">
                    <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-8 items-center">
                        <HeroContent fullName={ProfileData.fullName} bio={ProfileData.bio} />
                        <ProfileCard imageUrl={ProfileData.photoUrl} />
                    </div>

                    <TechStackPills />
                </div>
            </main>
        </div>
    );
}
