'use client';

import type { Profile, Project, Skill } from '@my-app/database';
import { type Messages, NextIntlClientProvider, useLocale, useTranslations } from 'next-intl';
import { useCallback, useEffect, useLayoutEffect, useMemo, useRef, useState } from 'react';
import { flushSync } from 'react-dom';
import Terminal from '@/components/shared/Terminal';
import { useGetProjects } from '@/features/projects/hooks/useProjects';
import { useGetSkills } from '@/features/skills/hooks/useSkills';
import { type Locale, LOCALE_COOKIE } from '@/i18n/config';
import { profileText, projectDescription } from '@/i18n/localized';
import { socialLinks } from '@/lib/data';
import { createRiver } from '../engine';
import { cover, featuredProjects, groupSkills, sortProjects } from '../lib';
import BottleNote from './BottleNote';
import Envelope from './Envelope';
import { PaperBoat, WavyLine } from './icons';
import LanguageSwitch from './LanguageSwitch';
import LetterForm from './LetterForm';
import ProjectLinks from './ProjectLinks';
import '../river.css';

/** Sections with an address of their own. The others live under "/". */
export type RiverStart = 'top' | 'all' | 'skills' | 'contact';

const PATHS: Partial<Record<string, string>> = { all: '/projects', skills: '/skills', contact: '/contact' };
const NAV = [
    { id: 'all', key: 'projects' },
    { id: 'skills', key: 'skills' },
    { id: 'contact', key: 'contact' },
] as const;

export type SiteMessages = Pick<Messages, 'meta' | 'header' | 'river' | 'skills' | 'terminal'>;

interface RiverSiteProps {
    start: RiverStart;
    initialLocale: Locale;
    /** Both languages, so switching needs no request and keeps the place on the page. */
    messages: Record<Locale, SiteMessages>;
    /** Null when the API did not answer the server: then the browser asks again. */
    projects: Project[] | null;
    skills: Skill[] | null;
    profile: Profile | null;
}

export default function RiverSite({ initialLocale, messages, ...props }: RiverSiteProps) {
    const [locale, setLocale] = useState(initialLocale);

    const applyLocale = useCallback(
        (next: Locale) => {
            flushSync(() => setLocale(next));
            document.documentElement.lang = next;
            document.title = messages[next].meta.title;
            document.cookie = `${LOCALE_COOKIE}=${next}; path=/; max-age=${60 * 60 * 24 * 365}; samesite=lax`;
        },
        [messages],
    );

    return (
        <NextIntlClientProvider locale={locale} messages={messages[locale]} timeZone="Europe/Prague">
            <River {...props} applyLocale={applyLocale} />
            <Terminal />
        </NextIntlClientProvider>
    );
}

type RiverProps = Omit<RiverSiteProps, 'initialLocale' | 'messages'> & { applyLocale: (next: Locale) => void };

function River({ start, projects: serverProjects, skills: serverSkills, profile, applyLocale }: RiverProps) {
    const t = useTranslations('river');
    const locale = useLocale();
    const { data: projectList, isError } = useGetProjects(serverProjects ?? undefined);
    const { data: skillList } = useGetSkills(serverSkills ?? undefined);
    const projects = useMemo(() => sortProjects(projectList ?? []), [projectList]);
    const featured = useMemo(() => featuredProjects(projects), [projects]);
    const skills = useMemo(() => groupSkills(skillList ?? []), [skillList]);

    const rootRef = useRef<HTMLDivElement>(null);
    const riverRef = useRef<ReturnType<typeof createRiver> | null>(null);
    const [noteOpen, setNoteOpen] = useState(false);
    const closeNote = useCallback(() => setNoteOpen(false), []);

    const fullName = profile ? profileText(profile, locale).fullName : t('fullName');
    const [firstName, ...lastName] = fullName.split(' ');
    const texts = {
        name: [firstName, lastName.join(' ')].filter(Boolean),
        fold: t('fold'),
        categories: {
            frontend: t('categories.frontend'),
            backend: t('categories.backend'),
            db: t('categories.db'),
            tools: t('categories.tools'),
        } as Record<string, string>,
        unfold: (name: string, group: string) => t('unfold', { name, group }),
    };
    const textsRef = useRef(texts);
    useLayoutEffect(() => {
        textsRef.current = texts;
    });

    useEffect(() => {
        if (!rootRef.current) return;
        const river = createRiver(rootRef.current, {
            start,
            skills,
            text: () => textsRef.current,
            onNote: setNoteOpen,
            onSection: (id) => {
                const path = PATHS[id] ?? '/';
                if (path !== window.location.pathname) window.history.replaceState(null, '', path);
            },
        });
        riverRef.current = river;
        return () => {
            river.destroy();
            riverRef.current = null;
        };
    }, [start, projects, skills]);

    useEffect(() => riverRef.current?.setNote(noteOpen), [noteOpen]);

    const switchLanguage = (next: Locale) => {
        const river = riverRef.current;
        if (!river) return applyLocale(next);
        // The words change while the wave covers the screen.
        river.sweep(() => {
            applyLocale(next);
            river.relabel();
        });
    };

    return (
        <div className="river" ref={rootRef}>
            <header>
                <a href="/" data-to="top" aria-label={t('toTop', { name: fullName })}>
                    {firstName} <span>{lastName.join(' ')}</span>
                </a>
                <nav aria-label={t('sections')}>
                    {NAV.map(({ id, key }) => (
                        <a key={id} href={PATHS[id]} data-to={id}>
                            {t(`nav.${key}`)}
                            <WavyLine />
                        </a>
                    ))}
                    <LanguageSwitch onSwitch={switchLanguage} />
                </nav>
            </header>

            <main>
                <section data-id="top" data-t="0" data-obj="name" style={{ height: '135vh' }}>
                    <div className="stage hero">
                        <h1>{t('title', { name: fullName })}</h1>
                        <div className="sea">
                            <p className="rise">{t('intro')}</p>
                            <p className="hint rise deep">{t('hint')}</p>
                        </div>
                    </div>
                </section>

                {featured.map((project, i) => (
                    <section
                        key={project.id}
                        data-id="project"
                        data-t={(0.06 + (0.2 * i) / Math.max(1, featured.length - 1)).toFixed(3)}
                        data-obj={project.id}
                        data-cover={project.coverImage ? cover(project.coverImage, 1600) : undefined}
                        style={{ height: '125vh' }}>
                        <div className="stage proj">
                            <a
                                className="pane"
                                href={project.projectUrl || project.githubUrl}
                                target="_blank"
                                rel="noreferrer"
                                aria-label={t('visitNamed', { name: project.name })}
                            />
                            <div className="sea">
                                <h2 className="rise">{project.name}</h2>
                                <div className="rise">
                                    <p>{projectDescription(project, locale)}</p>
                                    <ProjectLinks project={project} />
                                </div>
                            </div>
                        </div>
                    </section>
                ))}

                <section data-id="all" data-t=".36" style={{ height: '245vh' }}>
                    <div className="stage all">
                        <h2 className="rise">{t('allWorks')}</h2>
                        {isError && <p className="lost">{t('loadError')}</p>}
                        <div className="field">
                            {projects.map((project, i) => (
                                <Envelope key={project.id} project={project} index={i} />
                            ))}
                        </div>
                    </div>
                </section>

                <section data-id="skills" data-t=".47" style={{ height: '290vh' }}>
                    <div className="stage skills">
                        <div className="sky">
                            <h2 className="rise">{t('skillsTitle')}</h2>
                            <p className="rise">{t('skillsHint')}</p>
                        </div>
                        {/* The lanterns are painted by the engine: this is the same list as text. */}
                        <ul className="spoken">
                            {skills.map((group) => (
                                <li key={group.key}>
                                    {t(`categories.${group.key}`)}: {group.names.join(', ')}
                                </li>
                            ))}
                        </ul>
                    </div>
                </section>

                <section
                    data-id="about"
                    data-t=".84"
                    data-obj="me"
                    data-cover="/river/me.webp"
                    style={{ height: '150vh' }}>
                    <div className="stage about">
                        <div className="sky rise">
                            <h2>{t('aboutTitle')}</h2>
                            <p>{t('aboutText')}</p>
                        </div>
                        <button
                            type="button"
                            className="bottle"
                            aria-haspopup="dialog"
                            aria-expanded={noteOpen}
                            onClick={() => setNoteOpen((open) => !open)}>
                            <span>{t('askAI')}</span>
                        </button>
                    </div>
                </section>

                <section data-id="contact" data-t="1" data-obj="paper" style={{ height: '135vh' }}>
                    <div className="stage contact">
                        <div className="sky rise">
                            <h2>{t('contactTitle')}</h2>
                            <div className="mail">
                                <a href={socialLinks.email}>{socialLinks.email.replace('mailto:', '')}</a>
                                <a href={socialLinks.github} target="_blank" rel="noreferrer">
                                    GitHub
                                </a>
                                <a href={socialLinks.linkedin} target="_blank" rel="noreferrer">
                                    LinkedIn
                                </a>
                            </div>
                        </div>
                        <LetterForm
                            onSent={() => riverRef.current?.foldLetter()}
                            onAgain={() => riverRef.current?.newLetter()}
                        />
                    </div>
                </section>
            </main>

            <div className="afloat">
                <button type="button" className="boat" aria-label={t('boat')}>
                    <PaperBoat />
                </button>
                <div className="mailboat" aria-hidden="true">
                    <PaperBoat />
                </div>
            </div>
            <div className="tip" aria-hidden="true">
                {t('visit')}
            </div>
            <BottleNote open={noteOpen} onClose={closeNote} />
        </div>
    );
}
