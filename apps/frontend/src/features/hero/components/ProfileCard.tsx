import TiltCard from '@/components/ui/TitlCard';
import Image from 'next/image';
import { useTranslations } from 'next-intl';

export default function ProfileCard({ imageUrl }: { imageUrl: string | null }) {
    const t = useTranslations('hero');

    return (
        <TiltCard className="flex justify-center items-center">
            <div className="relative w-64 h-64 sm:w-80 sm:h-80 animate-float">
                <div className="absolute inset-0 rounded-[2.5rem] bg-gradient-to-tr from-indigo-500 via-purple-500 to-pink-500 opacity-40 blur-2xl"></div>

                <div className="relative w-full h-full p-2 rounded-[2.5rem] bg-white/40 dark:bg-slate-900/40 backdrop-blur-xl border border-white/50 dark:border-slate-800/50 shadow-2xl">
                    {imageUrl ? (
                        <Image
                            width={800}
                            height={800}
                            src={imageUrl}
                            alt={t('photoAlt')}
                            className="w-full h-full object-cover rounded-[2rem] bg-slate-200 dark:bg-slate-800"
                        />
                    ) : (
                        <div className="w-full h-full rounded-[2.5rem] bg-slate-200 dark:bg-slate-800 flex items-center justify-center">
                            <span className="text-4xl text-slate-400 dark:text-slate-500">👤</span>
                        </div>
                    )}

                    <div className="absolute -bottom-6 -left-6 sm:-left-10 px-6 py-4 rounded-2xl bg-white/80 dark:bg-slate-900/80 backdrop-blur-md border border-slate-200/50 dark:border-slate-700/50 shadow-xl flex items-center gap-3">
                        <div className="w-10 h-10 rounded-full bg-slate-100 dark:bg-slate-800 flex items-center justify-center">
                            <span className="text-xl">🚀</span>
                        </div>
                        <div>
                            <p className="text-sm font-bold text-slate-900 dark:text-white">Full-Stack</p>
                            <p className="text-xs text-slate-500 dark:text-slate-400">{t('developer')}</p>
                        </div>
                    </div>
                </div>
            </div>
        </TiltCard>
    );
}
