export default function SectionHeading({ title, subtitle }: { title: string; subtitle?: string }) {
    return (
        <div className="mb-8">
            <h1 className="text-4xl leading-[1.05] font-semibold tracking-[-0.04em] sm:text-6xl">{title}</h1>
            {subtitle && <p className="mt-3 max-w-2xl text-lg text-slate-600 dark:text-slate-400">{subtitle}</p>}
        </div>
    );
}
