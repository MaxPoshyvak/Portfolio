import type { Project } from '@my-app/database';
import { useLocale } from 'next-intl';
import type { CSSProperties } from 'react';
import { projectDescription } from '@/i18n/localized';
import { cover } from '../lib';
import ProjectLinks from './ProjectLinks';

const PAPERS = [
    ['#efe7d6', '#ddd2bb'],
    ['#d2b083', '#bd9767'],
    ['#b9c9d2', '#9fb3bf'],
    ['#f3f1ea', '#dddbd2'],
    ['#dcb3a3', '#c79887'],
    ['#c3ccb4', '#a9b498'],
    ['#e9d9ae', '#d4c08d'],
    ['#cfc8d6', '#b5adbf'],
];
const FLAP = 'M0 0H300L162 110Q150 119 138 110Z';
const POCKET = 'M0 198 138 97Q150 88 162 97L300 198Z';
/** Letters of the longest word that still fit beside the stamp. */
const NAME_FIT = 9;

/** A project on the water. The engine moves it and opens it with the class "open". */
export default function Envelope({ project, index }: { project: Project; index: number }) {
    const locale = useLocale();
    const [light, dark] = PAPERS[index % PAPERS.length];
    const letterId = `letter-${project.id}`;
    const name = project.name.replaceAll('_', ' ');
    const longestWord = Math.max(...name.split(/[\s-]/).map((word) => word.length));

    return (
        <article
            className="env"
            style={{ '--a': light, '--b': dark, '--fit': Math.min(1, NAME_FIT / longestWord) } as CSSProperties}>
            <div className="shade" />
            <div className="back" />
            <div className="flap">
                <svg viewBox="0 0 300 118" aria-hidden="true">
                    <path className="out" d={FLAP} />
                    <path className="ins" d={FLAP} />
                </svg>
            </div>
            <div className="win">
                <div className="letter" id={letterId}>
                    {project.coverImage ? (
                        <img data-src={cover(project.coverImage, 720)} decoding="async" alt="" />
                    ) : (
                        <div className="blank">{name[0]}</div>
                    )}
                    <p>{projectDescription(project, locale)}</p>
                    <ProjectLinks project={project} />
                </div>
            </div>
            <svg className="pocket" viewBox="0 0 300 198" aria-hidden="true">
                <path fill={dark} d="M0 0 152 112 0 198ZM300 0 148 112 300 198Z" />
                <path fill="rgb(20 20 10/.16)" d={POCKET} transform="translate(0 -2.5)" />
                <path fill={light} d={POCKET} />
            </svg>
            <div className="stamp">
                {project.coverImage ? (
                    <img data-src={cover(project.coverImage, 320)} crossOrigin="anonymous" decoding="async" alt="" />
                ) : (
                    <div className="blank">{name[0]}</div>
                )}
            </div>
            <svg className="mark" viewBox="0 0 90 44" aria-hidden="true">
                <g fill="none" stroke="#1d2b33" strokeWidth="1.5">
                    <circle cx="21" cy="22" r="17" />
                    <circle cx="21" cy="22" r="11" />
                    <path d="M42 10q6-5 12 0t12 0 12 0 12 0M42 18q6-5 12 0t12 0 12 0 12 0M42 26q6-5 12 0t12 0 12 0 12 0M42 34q6-5 12 0t12 0 12 0 12 0" />
                </g>
            </svg>
            <button type="button" className="who" aria-expanded="false" aria-controls={letterId}>
                {name}
            </button>
            <div className="dusk" />
        </article>
    );
}
