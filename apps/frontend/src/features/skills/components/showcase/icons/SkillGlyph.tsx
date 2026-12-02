import type { ComponentType } from 'react';
import type { Skill } from '@my-app/database';
import * as Lucide from 'lucide-react';
import {
    LayoutGrid,
    Network,
    ShieldCheck,
    Blocks,
    Cloud,
    Gauge,
    CheckCircle2,
    GitBranch,
    Database,
    Server,
    Rocket,
    Lock,
    Webhook,
    Table2,
    ArrowLeftRight,
    Zap,
    Flame,
    Sparkles,
    type LucideIcon,
} from 'lucide-react';
import { brandAliases, type IconProps } from './brandIcons';

type AnyIcon = ComponentType<IconProps> | LucideIcon;

const lucideByName: Record<string, LucideIcon> = {
    'responsive design': LayoutGrid,
    'rest api': Network,
    authentication: ShieldCheck,
    jwt: ShieldCheck,
    'system design': Blocks,
    'cloud deploy': Cloud,
    performance: Gauge,
    'code review': CheckCircle2,
    'code review & testing': CheckCircle2,
    'ci/cd': GitBranch,
    'ci/cd (github actions)': GitBranch,
    git: GitBranch,
    database: Database,
    sql: Database,
    mysql: Database,
    'relational data modeling': Table2,
    transactions: ArrowLeftRight,
    webhooks: Webhook,
    supabase: Zap,
    firebase: Flame,
    neon: Sparkles,
    server: Server,
    devops: Rocket,
    security: Lock,
    api: Network,
};

function normalize(value: string): string {
    return value.toLowerCase().replace(/[^a-z0-9+#]/g, '');
}

export type ResolvedIcon =
    | { kind: 'image'; url: string }
    | { kind: 'text'; text: string }
    | { kind: 'icon'; Comp: AnyIcon };

export function resolveSkillIcon(skill: Skill): ResolvedIcon {
    const icon = (skill.icon ?? '').trim();
    const name = normalize(skill.name);

    // 1) Image URL stored directly in the icon field.
    if (/^https?:\/\//.test(icon)) {
        return { kind: 'image', url: icon };
    }

    // 2) A lucide component name stored in the icon field.
    const lucideComp = (Lucide as unknown as Record<string, unknown>)[icon];
    if (typeof lucideComp === 'function') {
        return { kind: 'icon', Comp: lucideComp as LucideIcon };
    }

    // 3) Brand logo matched by skill name.
    const brandKey = Object.keys(brandAliases).find((alias) => name.includes(alias));
    if (brandKey) {
        return { kind: 'icon', Comp: brandAliases[brandKey] };
    }

    // 4) Conceptual lucide icon matched by skill name.
    const lucideKey = Object.keys(lucideByName).find((key) => name.includes(normalize(key)));
    if (lucideKey) {
        return { kind: 'icon', Comp: lucideByName[lucideKey] };
    }

    // 5) Fallback to the first letter.
    return { kind: 'text', text: skill.name.charAt(0).toUpperCase() };
}

export default function SkillGlyph({ skill, className }: { skill: Skill; className?: string }) {
    const resolved = resolveSkillIcon(skill);

    if (resolved.kind === 'image') {
        // eslint-disable-next-line @next/next/no-img-element
        return <img src={resolved.url} alt={skill.name} className={className} />;
    }
    if (resolved.kind === 'text') {
        return <span className={`inline-flex items-center justify-center leading-none ${className ?? ''}`}>{resolved.text}</span>;
    }
    const Comp = resolved.Comp;
    return <Comp className={className} />;
}
