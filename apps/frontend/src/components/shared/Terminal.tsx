'use client';

import { useState, useEffect, useRef } from 'react';
import { useRouter } from 'next/navigation';
import { useGetProjects } from '@/features/projects/hooks/useProjects';
import { useAskAI, useGetProfileData } from '@/features/hero/hooks/useHero';
import Link from 'next/link';
import { useGetSkills } from '@/features/skills/hooks/useSkills';
import { TerminalSquare } from 'lucide-react';
import { useLocale, useTranslations } from 'next-intl';
import { ApiError } from '@/lib/api-client';
import { profileText, projectDescription } from '@/i18n/localized';

const INTRO_ID = 1;

interface TerminalLine {
    id: number;
    text: React.ReactNode;
    type: 'input' | 'output' | 'error' | 'system';
}

export default function Terminal() {
    const t = useTranslations('terminal');
    const tCategory = useTranslations('skills.categories');
    const locale = useLocale();
    const [isOpen, setIsOpen] = useState(false);
    const [isRendered, setIsRendered] = useState(false); // Для плавного зникнення з DOM
    const [input, setInput] = useState('');
    const [history, setHistory] = useState<TerminalLine[]>([
        // Its text is translated when rendered, so it follows a language change.
        { id: INTRO_ID, text: null, type: 'system' },
    ]);

    const endOfTerminalRef = useRef<HTMLDivElement>(null);
    const inputRef = useRef<HTMLInputElement>(null);
    const router = useRouter();

    const { data: projects, isError: projectsError } = useGetProjects();
    const { data: profile, isError: profileError } = useGetProfileData();
    const { data: skills, isError: skillsError } = useGetSkills();
    const { mutateAsync: askAI, isError: aiError, isPending: aiPending } = useAskAI();

    // Синхронізація логічного стану з DOM-рендером (для анімацій)
    useEffect(() => {
        if (isOpen) {
            setIsRendered(true);
        } else {
            const timer = setTimeout(() => setIsRendered(false), 500); // 500ms - час нашої CSS анімації
            return () => clearTimeout(timer);
        }
    }, [isOpen]);

    // Слухач для клавіші " ` "
    useEffect(() => {
        const handleToggle = (e: KeyboardEvent) => {
            if (e.key === '`') {
                e.preventDefault();
                setIsOpen((prev) => !prev);
            }
        };
        window.addEventListener('keydown', handleToggle);
        return () => window.removeEventListener('keydown', handleToggle);
    }, []);

    // Автофокус та автоскрол
    useEffect(() => {
        if (isOpen) {
            setTimeout(() => inputRef.current?.focus(), 100); // Невелика затримка для завершення анімації
        }
        endOfTerminalRef.current?.scrollIntoView({ behavior: 'smooth' });
    }, [isOpen, history]);

    const renderSkillsByCategory = (title: string, category: string) => {
        const filteredSkills = skills?.filter((s) => s.category === category);

        if (!filteredSkills || filteredSkills.length === 0) return null;

        return (
            <div className="mb-2">
                <span className="text-slate-400 font-bold drop-shadow-sm">{title}:</span>
                <div className="pl-4 flex flex-col gap-1 border-l border-slate-700/50 ml-1 mt-1">
                    {filteredSkills.map((skill) => (
                        <div key={skill.id} className="group">
                            <span className="text-green-400 group-hover:text-green-300 transition-colors">
                                {skill.name}
                            </span>{' '}
                            <span className="text-slate-500/70 text-xs">/ {t('since', { year: String(skill.year) })}</span>
                        </div>
                    ))}
                </div>
            </div>
        );
    };

    const handleCommand = async (cmd: string) => {
        const question = `<${t('question')}>`;
        const trimmedCmd = cmd.trim().toLowerCase();

        if (trimmedCmd === 'clear') {
            setHistory([]);
            return;
        }

        const inputId = Date.now();
        setHistory((prev) => [...prev, { id: inputId, text: `@portfolio:~$ ${cmd}`, type: 'input' }]);

        if (trimmedCmd === '') return;

        if (trimmedCmd.startsWith('ask ')) {
            const userQuestion = cmd.slice(4).trim();

            if (!userQuestion) {
                setHistory((prev) => [
                    ...prev,
                    { id: Date.now() + 1, text: t('askUsage', { question }), type: 'error' },
                ]);
                return;
            }

            const loadingId = Date.now() + 1;
            setHistory((prev) => [...prev, { id: loadingId, text: t('thinking'), type: 'system' }]);

            try {
                const response = await askAI(userQuestion);

                setHistory((prev) =>
                    prev.map((line) => (line.id === loadingId ? { ...line, text: response, type: 'output' } : line)),
                );
            } catch (error) {
                const aiErrorText = t(error instanceof ApiError && error.status === 429 ? 'rateLimit' : 'aiError');
                setHistory((prev) =>
                    prev.map((line) =>
                        line.id === loadingId ? { ...line, text: aiErrorText, type: 'error' } : line,
                    ),
                );
            }
            return;
        }

        const profileInfo = profile && profileText(profile, locale);
        let output: React.ReactNode = '';
        let type: TerminalLine['type'] = 'output';

        switch (trimmedCmd) {
            case 'help':
                output = (
                    <div className="flex flex-col gap-1">
                        <div>
                            <span className="text-green-400 font-medium">whoami</span> - {t('helpWhoami')}
                        </div>
                        <div>
                            <span className="text-green-400 font-medium">ask {question}</span> -{' '}
                            {t('helpAsk')}
                        </div>
                        <div>
                            <span className="text-green-400 font-medium">skills</span> - {t('helpSkills')}
                        </div>
                        <div>
                            <span className="text-green-400 font-medium">ls projects</span> - {t('helpProjects')}
                        </div>
                        <div>
                            <span className="text-green-400 font-medium">clear</span> - {t('helpClear')}
                        </div>
                        <div>
                            <span className="text-green-400 font-medium">sudo</span> - {t('helpSudo')}
                        </div>
                    </div>
                );
                break;
            case 'whoami':
                output = profileInfo ? (
                    <span className="text-gray-300">
                        <span className="text-green-400 font-bold drop-shadow-[0_0_8px_rgba(0,255,0,0.3)]">
                            {profileInfo.fullName}
                        </span>{' '}
                        — {profileInfo.bio}
                    </span>
                ) : (
                    <span className="text-yellow-500 animate-pulse">{t('loadingProfile')}</span>
                );
                break;
            case 'skills':
                output = skillsError ? (
                    <span className="text-red-500">{t('skillsError')}</span>
                ) : (
                    <div className="flex flex-col gap-2 mt-1">
                        {renderSkillsByCategory(tCategory('frontend'), 'frontend')}
                        {renderSkillsByCategory(tCategory('backend'), 'backend')}
                        {renderSkillsByCategory(tCategory('db'), 'db')}
                        {renderSkillsByCategory(tCategory('tools'), 'tools')}
                    </div>
                );
                break;
            case 'ls projects':
                output = projectsError ? (
                    <span className="text-red-500">{t('projectsError')}</span>
                ) : (
                    <div className="flex flex-col gap-3 mt-1">
                        {projects?.map((project) => (
                            <div
                                key={project.id}
                                className="border-b border-slate-800/60 pb-2 hover:bg-white/[0.02] p-2 rounded transition-colors -ml-2">
                                <Link
                                    href={project.githubUrl || '#'}
                                    target="_blank"
                                    className="text-green-400 hover:text-green-300 hover:underline transition-all drop-shadow-sm">
                                    {project.name}
                                </Link>

                                <div className="text-slate-400 mt-1 text-xs line-clamp-2">
                                    {projectDescription(project, locale) || t('noDescription')}
                                </div>
                            </div>
                        ))}
                    </div>
                );

                break;
            case 'sudo':
            case 'sudo su':
                output = t('sudo');
                type = 'error';
                break;
            case 'admin':
                output = t('admin');
                type = 'system';
                setTimeout(() => {
                    window.dispatchEvent(new CustomEvent('trigger-admin-easter-egg'));
                    setIsOpen(false);
                }, 800);
                break;
            case 'ask': // Випадок, коли написали "ask" без питання
                output = t('askHint', { question });
                break;
            default:
                output = t('notFound', { command: trimmedCmd });
                type = 'error';
        }

        if (output) {
            setHistory((prev) => [...prev, { id: Date.now() + 2, text: output, type }]);
        }
    };

    const onSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        if (input) {
            handleCommand(input);
            setInput('');
        }
    };

    return (
        <>
            {/* Плаваюча кнопка виклику (анімовано зникає, коли термінал відкритий) */}
            <button
                data-magnetic="true"
                onClick={() => setIsOpen(true)}
                aria-label={t('open')}
                className={`fixed bottom-6 right-6 z-40 p-3.5 bg-black/60 backdrop-blur-xl border border-green-500/40 text-green-400 rounded-xl shadow-[0_0_20px_rgba(0,255,0,0.15)] hover:bg-green-500/20 hover:border-green-400 hover:text-green-300 transition-all duration-500 ease-[cubic-bezier(0.23,1,0.32,1)] group
                    ${isOpen ? 'opacity-0 scale-50 translate-y-8 pointer-events-none' : 'opacity-100 scale-100 translate-y-0'}
                `}>
                <TerminalSquare size={20} className="drop-shadow-[0_0_5px_rgba(0,255,0,0.5)]" />

                <span className="absolute right-full top-1/2 -translate-y-1/2 mr-4 px-3 py-1.5 bg-[#0a0a0a]/90 backdrop-blur-md border border-green-500/20 text-green-400 text-xs rounded-lg opacity-0 group-hover:opacity-100 transition-all duration-300 whitespace-nowrap pointer-events-none font-mono shadow-xl translate-x-2 group-hover:translate-x-0">
                    {t.rich('tooltip', {
                        key: (chunks) => (
                            <kbd className="bg-white/10 px-1.5 py-0.5 rounded text-white drop-shadow-md">{chunks}</kbd>
                        ),
                    })}
                </span>

                <span className="absolute -top-1 -right-1 flex h-3.5 w-3.5">
                    <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-green-400 opacity-60"></span>
                    <span className="relative inline-flex rounded-full h-3.5 w-3.5 bg-green-500 border-2 border-black"></span>
                </span>
            </button>

            {/* Само вікно терміналу */}
            {isRendered && (
                <div
                    className={`fixed bottom-0 left-0 right-0 z-50 p-2 sm:p-4 transition-all duration-500 ease-[cubic-bezier(0.23,1,0.32,1)] origin-bottom
                        ${isOpen ? 'translate-y-0 opacity-100 scale-100' : 'translate-y-16 opacity-0 scale-95 pointer-events-none'}
                    `}>
                    <div
                        className="w-full max-w-4xl mx-auto h-[22rem] bg-[#050505]/75 backdrop-blur-2xl border border-white/10 border-t-green-500/30 rounded-2xl shadow-[0_-10px_50px_rgba(0,0,0,0.6)] flex flex-col overflow-hidden font-mono text-sm ring-1 ring-white/5"
                        onClick={() => inputRef.current?.focus()}>
                        {/* Шапка термінала */}
                        <div className="h-10 bg-gradient-to-r from-white/[0.04] to-transparent border-b border-white/10 flex items-center px-4 justify-between select-none">
                            <div className="flex gap-2.5">
                                <div
                                    className="w-3.5 h-3.5 rounded-full bg-red-500/80 border border-red-500/50 cursor-pointer hover:bg-red-400 transition-colors shadow-[0_0_8px_rgba(239,68,68,0.4)]"
                                    onClick={() => setIsOpen(false)}></div>
                                <div className="w-3.5 h-3.5 rounded-full bg-yellow-500/80 border border-yellow-500/50 shadow-[0_0_8px_rgba(234,179,8,0.4)]"></div>
                                <div className="w-3.5 h-3.5 rounded-full bg-green-500/80 border border-green-500/50 shadow-[0_0_8px_rgba(34,197,94,0.4)]"></div>
                            </div>
                            <span className="text-gray-400/80 text-xs font-medium tracking-wider">Terminal - bash</span>
                            <div className="w-14"></div>
                        </div>

                        {/* Робоча область */}
                        <div className="flex-1 overflow-y-auto p-5 space-y-2.5 scrollbar-thin scrollbar-thumb-white/10 scrollbar-track-transparent hover:scrollbar-thumb-white/20 transition-colors selection:bg-green-500/30">
                            {history.map((line) => (
                                <div
                                    key={line.id}
                                    className={`
                                        ${line.type === 'input' ? 'text-gray-300' : ''}
                                        ${line.type === 'output' ? 'text-[#61AFEF] drop-shadow-sm' : ''}
                                        ${line.type === 'system' ? 'text-green-500 drop-shadow-[0_0_5px_rgba(0,255,0,0.3)]' : ''}
                                        ${line.type === 'error' ? 'text-red-500 drop-shadow-[0_0_5px_rgba(255,0,0,0.3)]' : ''}
                                    `}>
                                    {line.id === INTRO_ID ? t('intro') : line.text}
                                </div>
                            ))}

                            {/* Рядок вводу */}
                            <form onSubmit={onSubmit} className="flex items-center gap-2.5 text-gray-300 mt-3 relative">
                                <span className="text-green-500 shrink-0 font-bold drop-shadow-[0_0_5px_rgba(0,255,0,0.3)]">
                                    @portfolio:~$
                                </span>
                                <input
                                    ref={inputRef}
                                    type="text"
                                    value={input}
                                    onChange={(e) => setInput(e.target.value)}
                                    className="flex-1 bg-transparent border-none outline-none text-gray-200 placeholder-gray-600/50 focus:ring-0 p-0 selection:bg-green-500/30"
                                    autoComplete="off"
                                    spellCheck="false"
                                />
                                {/* Блик для курсора в порожньому інпуті */}
                                {!input && isOpen && (
                                    <span className="absolute left-[7.5rem] w-2 h-4 bg-gray-400/50 animate-pulse pointer-events-none"></span>
                                )}
                            </form>
                            <div ref={endOfTerminalRef} className="h-2" />
                        </div>
                    </div>
                </div>
            )}
        </>
    );
}
