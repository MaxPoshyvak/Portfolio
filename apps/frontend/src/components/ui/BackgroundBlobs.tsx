export default function BackgroundBlobs() {
    return (
        <div
            className="absolute inset-0 overflow-hidden pointer-events-none"
            style={{ contain: 'strict' }}
            aria-hidden="true">
            {/* Soft GPU-free radial ambient glows (replaces heavy runtime blur-[100px] + mix-blend) */}
            <div
                className="absolute -top-32 left-0 md:left-[15%] h-[34rem] w-[34rem] rounded-full opacity-55 dark:opacity-30"
                style={{
                    background: 'radial-gradient(circle, rgba(192, 132, 252, 0.55) 0%, rgba(192, 132, 252, 0) 70%)',
                }}
            />
            <div
                className="absolute top-12 right-0 md:right-[15%] h-[34rem] w-[34rem] rounded-full opacity-55 dark:opacity-30"
                style={{
                    background: 'radial-gradient(circle, rgba(129, 140, 248, 0.55) 0%, rgba(129, 140, 248, 0) 70%)',
                }}
            />
            <div
                className="absolute -bottom-32 left-1/2 -translate-x-1/2 h-[34rem] w-[34rem] rounded-full opacity-50 dark:opacity-25"
                style={{
                    background: 'radial-gradient(circle, rgba(244, 114, 182, 0.5) 0%, rgba(244, 114, 182, 0) 70%)',
                }}
            />
            <div className="absolute inset-0 pointer-events-none bg-[url('data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iMjAiIGhlaWdodD0iMjAiIHhtbG5zPSJodHRwOi8vd3d3LnczLm9yZy8yMDAwL3N2ZyI+PGNpcmNsZSBjeD0iMSIgY3k9IjEiIHI9IjEiIGZpbGw9InJnYmEoMTQ4LCAxNjMsIDE4NCwgMC4xKSIvPjwvc3ZnPg==')] [mask-image:linear-gradient(to_bottom,white,transparent)] dark:[mask-image:linear-gradient(to_bottom,black,transparent)]" />
        </div>
    );
}
