import Header from '@/components/shared/Header';
import BackgroundBlobs from '@/components/ui/BackgroundBlobs';
import Reveal from '@/components/ui/Reveal';
import HeroContentContainer from '@/features/hero/components/HeroContentContainer';
import TechStackPills from '@/features/hero/components/TechStackPills';

export default function PortfolioHero() {
    return (
        <div className="relative min-h-screen overflow-x-clip bg-slate-50 text-slate-900 dark:bg-slate-950 dark:text-slate-50 font-sans transition-colors duration-300 selection:bg-indigo-500 selection:text-white">
            <Header />

            <main
                className="relative flex items-center justify-center min-h-[calc(100dvh-5rem)] overflow-hidden"
                id="home">
                <BackgroundBlobs />

                <div className="relative z-10 max-w-7xl mx-auto px-6 w-full">
                    <Reveal direction="up" duration={0.7}>
                        <HeroContentContainer />
                    </Reveal>
                    <Reveal direction="up" delay={0.15} duration={0.7}>
                        <TechStackPills />
                    </Reveal>
                </div>
            </main>
        </div>
    );
}
