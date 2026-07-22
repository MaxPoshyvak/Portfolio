export default function SkillMeter({
    frontend,
    backend,
}: {
    frontend: number;
    backend: number;
}) {
    const total = Math.max(frontend + backend, 1);

    return (
        <div className="space-y-3">
            <div>
                <div className="flex justify-between text-xs font-medium text-slate-500 dark:text-slate-400 mb-1">
                    <span>Frontend</span>
                    <span>{frontend}%</span>
                </div>
                <div className="h-2 w-full rounded-full bg-slate-200 dark:bg-slate-800 overflow-hidden">
                    <div
                        className="h-full rounded-full bg-gradient-to-r from-indigo-500 to-purple-500"
                        style={{ width: `${(frontend / total) * 100}%` }}
                    />
                </div>
            </div>

            <div>
                <div className="flex justify-between text-xs font-medium text-slate-500 dark:text-slate-400 mb-1">
                    <span>Backend</span>
                    <span>{backend}%</span>
                </div>
                <div className="h-2 w-full rounded-full bg-slate-200 dark:bg-slate-800 overflow-hidden">
                    <div
                        className="h-full rounded-full bg-gradient-to-r from-purple-500 to-pink-500"
                        style={{ width: `${(backend / total) * 100}%` }}
                    />
                </div>
            </div>
        </div>
    );
}
