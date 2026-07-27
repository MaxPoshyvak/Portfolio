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
        <div className="relative min-h-screen overflow-x-clip bg-slate-50 text-slate-900 dark:bg-slate-950 dark:text-slate-50 font-sans transition-colors duration-300 selection:bg-indigo-500 selection:text-white">
            <Header />

            <main
                className="relative flex items-center justify-center min-h-[calc(100dvh-5rem)] overflow-hidden"
                id="home">
                <BackgroundBlobs />

                <div className="relative z-10 max-w-7xl mx-auto px-6 w-full">
                    <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-8 items-center">
                        <div className="order-2 lg:order-1 flex flex-col justify-center">
                            <HeroContent fullName={ProfileData.fullName} bio={ProfileData.bio} />
                        </div>

                        <div className="order-1 lg:order-2 flex justify-center items-center h-full">
                            <ProfileCard imageUrl={ProfileData.photoUrl} />
                        </div>
                    </div>

                    <TechStackPills />
                </div>
            </main>
        </div>
    );
}
