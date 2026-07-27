export default function ProfileCardSkeleton() {
    return (
        // Звичайний div замість TiltCard, додано animate-pulse для блимання
        <div className="flex justify-center items-center animate-pulse">
            <div className="relative w-64 h-64 sm:w-80 sm:h-80">
                {/* 1. Світіння на фоні (зробив його нейтральним сірим замість градієнта) */}
                <div className="absolute inset-0 rounded-[2.5rem] bg-slate-300 dark:bg-slate-700 opacity-40 blur-2xl"></div>

                <div className="relative w-full h-full p-2 rounded-[2.5rem] bg-white/40 dark:bg-slate-900/40 backdrop-blur-xl border border-white/50 dark:border-slate-800/50 shadow-2xl">
                    {/* 2. Головне фото (просто сірий блок) */}
                    <div className="w-full h-full rounded-[2rem] bg-slate-200 dark:bg-slate-800/80"></div>

                    {/* 3. Плашка з професією */}
                    <div className="absolute -bottom-6 -left-6 sm:-left-10 px-6 py-4 rounded-2xl bg-white/80 dark:bg-slate-900/80 backdrop-blur-md border border-slate-200/50 dark:border-slate-700/50 shadow-xl flex items-center gap-3">
                        {/* Іконка ракети */}
                        <div className="w-10 h-10 rounded-full bg-slate-200 dark:bg-slate-700"></div>

                        {/* Текст (дві лінії різної ширини) */}
                        <div className="flex flex-col gap-2">
                            <div className="h-4 w-20 rounded-md bg-slate-200 dark:bg-slate-700"></div>
                            <div className="h-3 w-16 rounded-md bg-slate-200 dark:bg-slate-700"></div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}
