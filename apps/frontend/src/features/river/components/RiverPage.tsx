import type { Profile, Project, Skill } from '@my-app/database';
import { getLocale } from 'next-intl/server';
import { apiClient } from '@/lib/api-client';
import { geologica } from '@/lib/fonts';
import en from '../../../../messages/en.json';
import uk from '../../../../messages/uk.json';
import StructuredData from './StructuredData';
import RiverSite, { type RiverStart, type SiteMessages } from './RiverSite';

const REVALIDATE_SECONDS = 60;
const TIMEOUT_MS = 5000;

/** Loads public data on the server. A silent API must not break the page: the browser tries again. */
const load = async <T,>(endpoint: string): Promise<T | null> => {
    try {
        const response = await apiClient<T>(endpoint, {
            next: { revalidate: REVALIDATE_SECONDS },
            signal: AbortSignal.timeout(TIMEOUT_MS),
        });
        return response.data;
    } catch (error) {
        console.error(`Failed to load ${endpoint}:`, error);
        return null;
    }
};

const siteMessages = ({ meta, header, river, skills, terminal }: typeof en): SiteMessages => ({
    meta,
    header,
    river,
    skills,
    terminal,
});

export default async function RiverPage({ start }: { start: RiverStart }) {
    const [locale, projects, skills, profile] = await Promise.all([
        getLocale(),
        load<Project[]>('/projects'),
        load<Skill[]>('/skills'),
        load<Profile>('/profile'),
    ]);

    return (
        <div className={geologica.variable}>
            <StructuredData skills={skills ?? []} />
            <RiverSite
                start={start}
                initialLocale={locale}
                messages={{ en: siteMessages(en), uk: siteMessages(uk) }}
                projects={projects}
                skills={skills}
                profile={profile}
            />
        </div>
    );
}
