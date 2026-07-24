export default function SectionHeading({
    title,
    subtitle,
    badge,
}: {
    title: string;
    subtitle?: string;
    badge?: string;
}) {
    return (
        <div className="mb-8">
            {badge && (
                <span className="mb-6 inline-flex items-center gap-2 rounded-full border border-slate-200/50 bg-white/60 px-4 py-2 backdrop-blur-md shadow-sm dark:border-slate-700/50 dark:bg-slate-900/60">
                    <span className="relative flex h-2 w-2">
                        <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-75"></span>
                        <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-500"></span>
                    </span>
                    <span className="text-xs font-semibold uppercase tracking-wider text-slate-700 dark:text-slate-300">
                        {badge}
                    </span>
                </span>
            )}
            <h1 className="text-4xl font-extrabold tracking-tight leading-[1.1] sm:text-5xl">
                <span className="bg-gradient-to-r from-indigo-500 via-purple-500 to-pink-500 bg-clip-text text-transparent">
                    {title}
                </span>
            </h1>
            {subtitle && (
                <p className="mt-3 max-w-2xl text-lg text-slate-600 dark:text-slate-400">{subtitle}</p>
            )}
        </div>
    );
}
