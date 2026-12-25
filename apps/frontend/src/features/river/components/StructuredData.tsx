import type { Skill } from '@my-app/database';
import { siteUrl, socialLinks } from '@/lib/data';

/** Tells search engines who the site is about: https://schema.org/ProfilePage */
export default function StructuredData({ skills }: { skills: Skill[] }) {
    const data = {
        '@context': 'https://schema.org',
        '@type': 'ProfilePage',
        url: siteUrl,
        inLanguage: ['en', 'uk'],
        mainEntity: {
            '@type': 'Person',
            name: 'Max Poshyvak',
            alternateName: ['Maksym Poshyvak', 'Макс Пошивак'],
            jobTitle: 'Full-Stack Developer',
            url: siteUrl,
            image: `${siteUrl}/river/me.jpg`,
            address: { '@type': 'PostalAddress', addressLocality: 'Prague', addressCountry: 'CZ' },
            sameAs: [socialLinks.github, socialLinks.linkedin],
            knowsAbout: skills.map((skill) => skill.name),
        },
    };

    return (
        <script
            type="application/ld+json"
            // "<" is escaped so that a skill name cannot close the tag
            dangerouslySetInnerHTML={{ __html: JSON.stringify(data).replaceAll('<', '\\u003c') }}
        />
    );
}
