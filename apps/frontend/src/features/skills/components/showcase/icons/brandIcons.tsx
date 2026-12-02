import type { SVGProps, ComponentType } from 'react';

export type IconProps = SVGProps<SVGSVGElement>;

const base = (className?: string) => ({
    viewBox: '0 0 24 24',
    fill: 'none',
    stroke: 'currentColor',
    strokeWidth: 1.5,
    strokeLinecap: 'round' as const,
    strokeLinejoin: 'round' as const,
    className,
});

export const ReactIcon = ({ className }: IconProps) => (
    <svg {...base(className)}>
        <circle cx="12" cy="12" r="1.6" fill="currentColor" stroke="none" />
        <ellipse cx="12" cy="12" rx="9.5" ry="4" />
        <ellipse cx="12" cy="12" rx="9.5" ry="4" transform="rotate(60 12 12)" />
        <ellipse cx="12" cy="12" rx="9.5" ry="4" transform="rotate(120 12 12)" />
    </svg>
);

export const NextIcon = ({ className }: IconProps) => (
    <svg {...base(className)}>
        <circle cx="12" cy="12" r="9.5" />
        <path d="M8.5 16.5V7.5l7 9V7.5" />
    </svg>
);

export const NodeIcon = ({ className }: IconProps) => (
    <svg {...base(className)}>
        <path d="M12 2.5l7.5 4.3v9.4L12 20.5 4.5 16.2V6.8z" />
        <path d="M9.4 15.1V8.9h3.2c1.2 0 2 .8 2 2s-.8 2-2 2h-2v2.2z" strokeWidth={1.2} />
    </svg>
);

export const NestIcon = ({ className }: IconProps) => (
    <svg {...base(className)}>
        <path d="M12 2.5l7.5 4.3v9.4L12 20.5 4.5 16.2V6.8z" />
        <path d="M9.4 15.4 9.4 8.6 14.6 15.4 14.6 8.6" strokeWidth={1.3} />
    </svg>
);

export const PostgresIcon = ({ className }: IconProps) => (
    <svg {...base(className)}>
        <path d="M6.6 13.6c0-3.7 2.7-6.4 6.1-6.4 2.2 0 4.1 1.1 5.1 2.8" />
        <path d="M12.7 7.2c1.5-.5 3.1-.2 3.9.7" strokeWidth={1.1} />
        <path d="M5.8 16.8c-.6 2 .4 3.4 1.9 3.6.9.1 1.6-.4 1.5-1.4" />
        <circle cx="9.4" cy="11.6" r=".9" fill="currentColor" stroke="none" />
    </svg>
);

export const PrismaIcon = ({ className }: IconProps) => (
    <svg {...base(className)}>
        <path d="M12 3 21 19H3z" />
        <path d="M12 3v16" strokeWidth={1} />
        <path d="M12 12 17 19" strokeWidth={1} />
    </svg>
);

export const DockerIcon = ({ className }: IconProps) => (
    <svg {...base(className)}>
        <path d="M3.5 14c0-2.8 2.4-4.8 5.8-4.8 1 0 2 .2 2.8.6.6-1.4 2-2.4 3.9-2.4 2.4 0 4.3 1.7 4.6 3.9.9.3 1.5 1 1.5 1.9 0 1-1 1.8-2.3 1.8H5.4c-1 0-1.9-.8-1.9-1.8 0-.6.3-1.1.8-1.5.1-.4.1-.7.2-1z" />
        <path d="M6 9V8M9 9V8M12 9V8M15 9V8" strokeWidth={1.2} />
    </svg>
);

export const TailwindIcon = ({ className }: IconProps) => (
    <svg {...base(className)}>
        <path d="M3 12.5c1.6-4 4.4-4 6 0s4.4 4 6 0 4.4-4 6 0" strokeWidth={2} />
        <path d="M3 17.5c1.6-4 4.4-4 6 0s4.4 4 6 0 4.4-4 6 0" strokeWidth={2} />
    </svg>
);

export const HtmlIcon = ({ className }: IconProps) => (
    <svg {...base(className)}>
        <path d="M12 2.2 20 5.4v6c0 4.6-3.4 7.8-8 9.4-4.6-1.6-8-4.8-8-9.4v-6z" />
        <text x="12" y="15.5" textAnchor="middle" fontSize="7" fontWeight="700" fill="currentColor" stroke="none">
            5
        </text>
    </svg>
);

export const CssIcon = ({ className }: IconProps) => (
    <svg {...base(className)}>
        <path d="M12 2.2 20 5.4v6c0 4.6-3.4 7.8-8 9.4-4.6-1.6-8-4.8-8-9.4v-6z" />
        <text x="12" y="15.5" textAnchor="middle" fontSize="7" fontWeight="700" fill="currentColor" stroke="none">
            3
        </text>
    </svg>
);

export const JavaScriptIcon = ({ className }: IconProps) => (
    <svg {...base(className)}>
        <path d="M12 2.2 20 5.4v6c0 4.6-3.4 7.8-8 9.4-4.6-1.6-8-4.8-8-9.4v-6z" />
        <text x="12" y="15" textAnchor="middle" fontSize="6" fontWeight="700" fill="currentColor" stroke="none">
            JS
        </text>
    </svg>
);

export const TypeScriptIcon = ({ className }: IconProps) => (
    <svg {...base(className)}>
        <rect x="3" y="3" width="18" height="18" rx="4" />
        <text x="12" y="15.5" textAnchor="middle" fontSize="7" fontWeight="700" fill="currentColor" stroke="none">
            TS
        </text>
    </svg>
);

export const ExpressIcon = ({ className }: IconProps) => (
    <svg {...base(className)}>
        <path d="M3 12 20.5 4 14 20.5 11.5 13z" />
        <path d="M3 12 11.5 13" strokeWidth={1.2} />
    </svg>
);

export const VercelIcon = ({ className }: IconProps) => (
    <svg {...base(className)}>
        <path d="M12 4 21 20H3z" />
    </svg>
);

export const GithubIcon = ({ className }: IconProps) => (
    <svg viewBox="0 0 24 24" fill="currentColor" className={className}>
        <path d="M12 .5C5.7.5.5 5.7.5 12c0 5.1 3.3 9.4 7.9 10.9.6.1.8-.3.8-.6v-2c-3.2.7-3.9-1.5-3.9-1.5-.5-1.3-1.3-1.7-1.3-1.7-1.1-.7.1-.7.1-.7 1.2.1 1.8 1.2 1.8 1.2 1 1.8 2.7 1.3 3.4 1 .1-.8.4-1.3.7-1.6-2.6-.3-5.3-1.3-5.3-5.8 0-1.3.5-2.3 1.2-3.1-.1-.3-.5-1.5.1-3.1 0 0 1-.3 3.3 1.2a11.5 11.5 0 0 1 6 0C17.3 4.7 18.3 5 18.3 5c.6 1.6.2 2.8.1 3.1.8.8 1.2 1.8 1.2 3.1 0 4.5-2.7 5.5-5.3 5.8.4.4.8 1.1.8 2.2v3.3c0 .3.2.7.8.6 4.6-1.5 7.9-5.8 7.9-10.9C23.5 5.7 18.3.5 12 .5Z" />
    </svg>
);

export const RustIcon = ({ className }: IconProps) => (
    <svg {...base(className)}>
        <circle cx="12" cy="12" r="7.5" strokeDasharray="3 2" />
        <path d="M9.2 16V8h3.6a2.2 2.2 0 0 1 0 4.4H9.2m3.4 0L15 16" />
    </svg>
);

export const MongoIcon = ({ className }: IconProps) => (
    <svg {...base(className)}>
        <path d="M12 3c3.5 3.6 5 6.8 5 10.2 0 3.2-2.1 5.6-5 7.3-2.9-1.7-5-4.1-5-7.3C7 9.8 8.5 6.6 12 3z" />
        <path d="M12 10v11" strokeWidth={1.3} />
    </svg>
);

export const StripeIcon = ({ className }: IconProps) => (
    <svg {...base(className)}>
        <rect x="3" y="4.5" width="18" height="15" rx="3.5" />
        <path d="M14.5 9.2c-.8-.5-1.8-.7-2.8-.5-1.3.2-2 .9-2 1.8 0 2.3 5 1.3 5 3.8 0 1.2-1.1 2-2.7 2.1-1.2.1-2.3-.2-3.1-.7" />
    </svg>
);

export const ZodIcon = ({ className }: IconProps) => (
    <svg {...base(className)}>
        <path d="M12 2.8 20 8l-3 11.2H7L4 8z" />
        <path d="M9 10h6l-6 5.5h6" />
    </svg>
);

export const TauriIcon = ({ className }: IconProps) => (
    <svg {...base(className)}>
        <circle cx="9.2" cy="9.2" r="2.2" />
        <circle cx="14.8" cy="14.8" r="2.2" />
        <path d="M13.5 5.2A7 7 0 0 1 18.8 14" />
        <path d="M10.5 18.8A7 7 0 0 1 5.2 10" />
    </svg>
);

export const PlaywrightIcon = ({ className }: IconProps) => (
    <svg {...base(className)}>
        <path d="M4.5 6.5c2.2-.8 4.8-.8 7 0v5.2c0 2.5-1.6 4.4-3.5 5-1.9-.6-3.5-2.5-3.5-5z" />
        <path d="M12.5 8.5c2.2-.8 4.8-.8 7 0v4.8c0 2.3-1.6 4.2-3.5 4.7-1.9-.5-3.5-2.4-3.5-4.7z" />
    </svg>
);

export const TurborepoIcon = ({ className }: IconProps) => (
    <svg {...base(className)}>
        <circle cx="12" cy="12" r="3.2" />
        <path d="M12 3.5a8.5 8.5 0 0 1 8.5 8.5" strokeWidth={2} />
        <path d="M20.5 12a8.5 8.5 0 0 1-8.5 8.5" strokeWidth={1.5} strokeDasharray="3 2" />
        <path d="M12 20.5A8.5 8.5 0 0 1 3.5 12" strokeWidth={2} />
    </svg>
);

export const ZustandIcon = ({ className }: IconProps) => (
    <svg {...base(className)}>
        <circle cx="8" cy="8.5" r="2" />
        <circle cx="16" cy="8.5" r="2" />
        <circle cx="12" cy="13.5" r="5.5" />
        <circle cx="10.2" cy="12.5" r=".7" fill="currentColor" stroke="none" />
        <circle cx="13.8" cy="12.5" r=".7" fill="currentColor" stroke="none" />
    </svg>
);

/** Map of normalized alias -> brand icon component. Specific names first. */
export const brandAliases: Record<string, ComponentType<IconProps>> = {
    react: ReactIcon,
    nextjs: NextIcon,
    next: NextIcon,
    nodejs: NodeIcon,
    node: NodeIcon,
    nestjs: NestIcon,
    nest: NestIcon,
    postgresql: PostgresIcon,
    postgres: PostgresIcon,
    prisma: PrismaIcon,
    docker: DockerIcon,
    tailwindcss: TailwindIcon,
    tailwind: TailwindIcon,
    html5: HtmlIcon,
    html: HtmlIcon,
    css3: CssIcon,
    css: CssIcon,
    javascript: JavaScriptIcon,
    js: JavaScriptIcon,
    typescript: TypeScriptIcon,
    ts: TypeScriptIcon,
    express: ExpressIcon,
    vercel: VercelIcon,
    githubactions: GithubIcon,
    github: GithubIcon,
    rust: RustIcon,
    mongodb: MongoIcon,
    mongo: MongoIcon,
    stripe: StripeIcon,
    zod: ZodIcon,
    tauri: TauriIcon,
    playwright: PlaywrightIcon,
    turborepo: TurborepoIcon,
    zustand: ZustandIcon,
};
