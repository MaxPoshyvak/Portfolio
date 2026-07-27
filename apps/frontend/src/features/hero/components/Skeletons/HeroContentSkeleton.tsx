export default function HeroContentSkeleton() {
    return (
        // Додано flex flex-col items-center lg:items-start для правильного позиціонування блоків
        <div className="text-center lg:text-left order-2 lg:order-1 flex flex-col items-center lg:items-start w-full animate-pulse">
            {/* 1. Badge Skeleton (Available for new projects) */}
            <div className="h-10 w-56 rounded-full bg-slate-200 dark:bg-slate-800/80 mb-8"></div>

            {/* 2. H1 Skeleton (Hi, I'm Max Poshyvak) */}
            <div className="flex flex-col items-center lg:items-start gap-4 mb-6 w-full">
                {/* Hi, I'm */}
                <div className="h-12 sm:h-14 lg:h-16 w-32 rounded-2xl bg-slate-200 dark:bg-slate-800/80"></div>
                {/* Ім'я */}
                <div className="h-12 sm:h-14 lg:h-16 w-64 sm:w-80 lg:w-96 rounded-2xl bg-slate-200 dark:bg-slate-800/80"></div>
            </div>

            {/* 3. Paragraph / Bio Skeleton */}
            <div className="flex flex-col items-center lg:items-start gap-3 mb-10 w-full max-w-2xl">
                <div className="h-5 w-full rounded-lg bg-slate-200 dark:bg-slate-800/80"></div>
                <div className="h-5 w-11/12 rounded-lg bg-slate-200 dark:bg-slate-800/80"></div>
                <div className="h-5 w-4/5 rounded-lg bg-slate-200 dark:bg-slate-800/80"></div>
            </div>

            {/* 4. Buttons Skeleton */}
            <div className="flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-4 mb-10 w-full">
                {/* View My Work button */}
                <div className="h-14 w-full sm:w-48 rounded-xl bg-slate-200 dark:bg-slate-800/80"></div>
                {/* Let's Talk button */}
                <div className="h-14 w-full sm:w-40 rounded-xl bg-slate-200 dark:bg-slate-800/80"></div>
            </div>

            {/* 5. Social Links Skeleton */}
            <div className="flex items-center justify-center lg:justify-start gap-4">
                {[1, 2, 3, 4].map((i) => (
                    <div key={i} className="h-12 w-12 rounded-xl bg-slate-200 dark:bg-slate-800/80"></div>
                ))}
            </div>
        </div>
    );
}
