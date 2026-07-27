'use client';

import Header from '@/components/shared/Header';
import BackgroundBlobs from '@/components/ui/BackgroundBlobs';
import Reveal from '@/components/ui/Reveal';
import PageTransition from '@/components/ui/PageTransition';
import { useTheme } from '@/hooks/useTheme';
import ContactForm from '@/features/contact/components/ContactForm';

export default function ContactPage() {
    const { theme, toggleTheme, mounted } = useTheme();

    if (!mounted) return <div className="min-h-screen bg-slate-50 dark:bg-slate-950" />;

    return (
        <div className="relative min-h-screen overflow-x-clip bg-slate-50 text-slate-900 dark:bg-slate-950 dark:text-slate-50 font-sans transition-colors duration-300 ">
            <Header />
            <BackgroundBlobs />

            <PageTransition>
                <main className="relative z-10 flex items-center justify-center min-h-[calc(100dvh-5rem)] max-w-6xl mx-auto px-6 ">
                    <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-start">
                        {/* Left: intro */}
                        <Reveal direction="left" duration={0.7} className="text-center lg:text-left">
                            <span className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/60 dark:bg-slate-900/60 border border-slate-200/50 dark:border-slate-700/50 backdrop-blur-md mb-6 shadow-sm">
                                <span className="relative flex h-2 w-2">
                                    <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
                                    <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500"></span>
                                </span>
                                <span className="text-xs font-semibold text-slate-700 dark:text-slate-300 uppercase tracking-wider">
                                    Let's work together
                                </span>
                            </span>

                            <h1 className="text-5xl sm:text-6xl lg:text-7xl font-extrabold tracking-tight mb-6 leading-[1.1]">
                                Get in <br className="hidden lg:block" />
                                <span className="text-transparent bg-clip-text bg-gradient-to-r from-indigo-500 via-purple-500 to-pink-500">
                                    Touch
                                </span>
                            </h1>

                            <p className="text-lg text-slate-600 dark:text-slate-400 max-w-xl mx-auto lg:mx-0 leading-relaxed">
                                Have a project in mind or just want to say hi? Fill out the form and I'll get back to you as
                                soon as possible.
                            </p>
                        </Reveal>

                        {/* Right: form */}
                        <Reveal direction="right" delay={0.15} duration={0.7}>
                            <ContactForm />
                        </Reveal>
                    </div>
                </main>
            </PageTransition>
        </div>
    );
}
