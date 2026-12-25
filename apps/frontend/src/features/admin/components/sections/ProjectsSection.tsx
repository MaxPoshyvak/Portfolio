'use client';

import { useState } from 'react';
import Image from 'next/image';
import { motion, Variants } from 'framer-motion';
import { Pencil, RefreshCw, Star } from 'lucide-react';
import SectionHeading from '../ui/SectionHeading';
import Modal from '../ui/Modal';
import Toggle from '../ui/Toggle';
import { TextField, TextArea, NumberField, CheckboxField } from '../ui/Field';
import { useGetProjectsAdmin } from '@/features/admin/hooks/useAdmin';
import { useEditProject, useSyncProjects, useSyncProject } from '../../hooks/useAdmin';
import { useToast } from '../ui/Toast';
import { Project } from '@my-app/database';
import { UpdateProjectDTO } from '@my-app/types';

type ProjectForm = {
    name: string;
    customDesc: string;
    descUk: string;
    language: string;
    stars: number;
    frontendPct: number;
    backendPct: number;
    pctAuto: boolean;
    backendRepo: string;
    complexity: number;
    featured: boolean;
    turnOn: boolean;
    coverImage: string;
    tags: string;
};

const toForm = (p: Project): ProjectForm => ({
    name: p.name ?? '',
    customDesc: p.customDesc ?? '',
    descUk: p.descUk ?? '',
    language: p.language ?? '',
    stars: p.stars ?? 0,
    frontendPct: p.frontendPct ?? 0,
    backendPct: p.backendPct ?? 0,
    pctAuto: p.pctAuto ?? true,
    backendRepo: p.backendRepo ?? '',
    complexity: p.complexity ?? 0,
    featured: p.featured ?? false,
    turnOn: p.turnOn ?? true,
    coverImage: p.coverImage ?? '',
    tags: (p.tags ?? []).join(', '),
});

const gridVariants: Variants = {
    hidden: {},
    show: { transition: { staggerChildren: 0.06 } },
};

const cardVariant: Variants = {
    hidden: { opacity: 0, y: 18 },
    show: { opacity: 1, y: 0, transition: { duration: 0.35, ease: 'easeOut' } },
};

function ProjectGridCard({
    project,
    onEdit,
    onToggle,
}: {
    project: Project;
    onEdit: (p: Project) => void;
    onToggle: (p: Project) => void;
}) {
    const isImage = !!project.coverImage;
    const [toggling, setToggling] = useState(false);
    const isOn = project.turnOn ?? true;

    const handleToggle = async () => {
        setToggling(true);
        try {
            await onToggle(project);
        } finally {
            setToggling(false);
        }
    };

    return (
        <motion.div
            variants={cardVariant}
            className="group relative flex flex-col overflow-hidden rounded-3xl border border-slate-200/50 bg-white/60 shadow-xl backdrop-blur-xl transition-all duration-300 hover:-translate-y-1 hover:shadow-2xl dark:border-slate-800/50 dark:bg-slate-900/60">
            <div className="relative h-36 w-full overflow-hidden bg-gradient-to-tr from-indigo-500 via-purple-500 to-pink-500">
                {isImage ? (
                    <Image
                        src={project.coverImage as string}
                        alt={project.name}
                        width={400}
                        height={144}
                        className="h-full w-full object-cover"
                    />
                ) : (
                    <div className="absolute inset-0 flex items-center justify-center opacity-30">
                        <span className="text-5xl font-black text-white">{'</>'}</span>
                    </div>
                )}
                {project.featured && (
                    <span className="absolute left-3 top-3 rounded-full bg-white/90 px-3 py-1 text-xs font-semibold text-indigo-600 backdrop-blur-sm dark:bg-slate-900/90 dark:text-indigo-300">
                        ⭐ Featured
                    </span>
                )}
                {project.language && (
                    <span className="absolute right-3 top-3 inline-flex items-center gap-1.5 rounded-full bg-slate-900/40 px-3 py-1 text-xs font-medium text-white backdrop-blur-sm">
                        {project.language}
                    </span>
                )}
                {!isOn && (
                    <span className="absolute bottom-3 left-3 rounded-full bg-slate-900/70 px-3 py-1 text-xs font-semibold text-amber-300 backdrop-blur-sm">
                        Hidden
                    </span>
                )}
            </div>

            <div className="flex flex-1 flex-col p-6">
                <div className="flex items-start justify-between gap-3">
                    <h3 className="text-lg font-bold tracking-tight text-slate-900 dark:text-white">{project.name}</h3>
                    <span className="inline-flex shrink-0 items-center gap-1 text-sm font-semibold text-slate-500 dark:text-slate-400">
                        <Star className="h-4 w-4" /> {project.stars}
                    </span>
                </div>
                <p className="mt-2 flex-1 text-sm leading-relaxed text-slate-600 line-clamp-2 dark:text-slate-400">
                    {project.customDesc ?? project.description ?? 'No description provided.'}
                </p>

                {project.tags && project.tags.length > 0 && (
                    <div className="mt-4 flex flex-wrap gap-2">
                        {project.tags.map((tag) => (
                            <span
                                key={tag}
                                className="rounded-md bg-slate-100 px-2.5 py-1 text-xs font-medium text-slate-600 dark:bg-slate-800 dark:text-slate-300">
                                {tag}
                            </span>
                        ))}
                    </div>
                )}

                <div className="mt-5 flex items-center justify-between gap-3">
                    <div className="flex items-center gap-2.5">
                        <Toggle
                            checked={isOn}
                            onChange={handleToggle}
                            disabled={toggling}
                            label={`${project.name} visibility`}
                        />
                        <span
                            className={`text-xs font-semibold ${
                                isOn ? 'text-emerald-500' : 'text-slate-400 dark:text-slate-500'
                            }`}>
                            {isOn ? 'Enabled' : 'Disabled'}
                        </span>
                    </div>
                    <button
                        onClick={() => onEdit(project)}
                        className="inline-flex items-center gap-2 rounded-xl bg-slate-900 px-4 py-2 text-sm font-semibold text-white transition-colors hover:bg-slate-800 dark:bg-white dark:text-slate-900 dark:hover:bg-slate-100">
                        <Pencil className="h-4 w-4" />
                        Edit
                    </button>
                </div>
            </div>
        </motion.div>
    );
}

export default function ProjectsSection() {
    const { data: projects, isLoading } = useGetProjectsAdmin();
    const editProject = useEditProject();
    const sync = useSyncProjects();
    const syncProject = useSyncProject();
    const { notify } = useToast();

    const [editing, setEditing] = useState<Project | null>(null);
    const [form, setForm] = useState<ProjectForm | null>(null);
    const [confirmSync, setConfirmSync] = useState(false);

    const openEditor = (project: Project) => {
        setEditing(project);
        setForm(toForm(project));
    };

    const handleToggle = async (project: Project) => {
        try {
            await editProject.mutateAsync({
                id: project.id,
                data: { turnOn: !(project.turnOn ?? true) },
            });
            notify(`Project ${(project.turnOn ?? true) ? 'disabled' : 'enabled'}`, 'success');
        } catch (err) {
            notify(err instanceof Error ? err.message : 'Failed to update project', 'error');
        }
    };

    const handleSync = async () => {
        try {
            const res = await sync.mutateAsync();
            if ('data' in res && res.data) {
                const { created, updated, skipped } = res.data;
                notify(`Synced — ${created} created`);
            }
        } catch (err) {
            notify(err instanceof Error ? err.message : 'Sync failed', 'error');
        }
    };

    const handleConfirmSync = async () => {
        if (!editing?.githubId) return;
        try {
            const res = await syncProject.mutateAsync({ githubId: editing.githubId });
            if ('data' in res && res.data) {
                setEditing(res.data);
                setForm(toForm(res.data));
            }
            notify('Project synced from GitHub', 'success');
            setConfirmSync(false);
        } catch (err) {
            notify(err instanceof Error ? err.message : 'Sync failed', 'error');
        }
    };

    const handleSave = async () => {
        if (!editing || !form) return;
        const dto: UpdateProjectDTO = {
            name: form.name,
            customDesc: form.customDesc || null,
            descUk: form.descUk || null,
            language: form.language || null,
            stars: Number(form.stars),
            frontendPct: Number(form.frontendPct),
            backendPct: Number(form.backendPct),
            pctAuto: form.pctAuto,
            backendRepo: form.backendRepo.trim() || null,
            complexity: Number(form.complexity),
            featured: form.featured,
            turnOn: form.turnOn,
            coverImage: form.coverImage || null,
            tags: form.tags
                .split(',')
                .map((t) => t.trim())
                .filter(Boolean),
        };
        try {
            await editProject.mutateAsync({ id: editing.id, data: dto });
            notify('Project updated', 'success');
            setEditing(null);
            setForm(null);
        } catch (err) {
            notify(err instanceof Error ? err.message : 'Failed to update project', 'error');
        }
    };

    return (
        <div>
            <SectionHeading
                title="Projects"
                badge="Content"
                subtitle="Sync repositories from GitHub and fine-tune how each one appears on the site."
            />

            <div className="mb-6 flex justify-end">
                <button
                    data-magnetic="true"
                    onClick={handleSync}
                    disabled={sync.isPending}
                    className="inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-indigo-500 to-purple-600 px-4 py-2.5 text-sm font-semibold text-white shadow-md shadow-indigo-500/20 transition-all hover:shadow-lg disabled:opacity-60">
                    <RefreshCw className={`h-4 w-4 ${sync.isPending ? 'animate-spin' : ''}`} />
                    {sync.isPending ? 'Syncing…' : 'Sync new GitHub projects'}
                </button>
            </div>

            {isLoading ? (
                <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 xl:grid-cols-3">
                    {Array.from({ length: 6 }).map((_, i) => (
                        <div key={i} className="h-72 animate-pulse rounded-3xl bg-slate-200/60 dark:bg-slate-800/60" />
                    ))}
                </div>
            ) : (
                <motion.div
                    variants={gridVariants}
                    initial="hidden"
                    animate="show"
                    className="grid grid-cols-1 gap-6 sm:grid-cols-2 xl:grid-cols-3">
                    {projects?.map((project) => (
                        <ProjectGridCard
                            key={project.id}
                            project={project}
                            onEdit={openEditor}
                            onToggle={handleToggle}
                        />
                    ))}
                    {projects?.length === 0 && (
                        <p className="col-span-full text-sm text-slate-500 dark:text-slate-400">
                            No projects yet — hit “Sync from GitHub” to import them.
                        </p>
                    )}
                </motion.div>
            )}

            <Modal open={!!editing} onClose={() => setEditing(null)} title="Edit project">
                {form && (
                    <div className="space-y-4">
                        {editing?.githubId != null && (
                            <div className="rounded-2xl border border-indigo-200 bg-indigo-50 p-4 dark:border-indigo-500/30 dark:bg-indigo-500/10">
                                <div className="flex items-center justify-between gap-3">
                                    <div>
                                        <p className="text-sm font-semibold text-slate-900 dark:text-white">
                                            GitHub sync
                                        </p>
                                        <p className="mt-0.5 text-xs text-slate-500 dark:text-slate-400">
                                            Refresh description, language, stars, link &amp; code percentages from the
                                            live repository.
                                        </p>
                                    </div>
                                    <button
                                        data-magnetic="true"
                                        type="button"
                                        onClick={() => setConfirmSync(true)}
                                        className="inline-flex shrink-0 items-center gap-2 rounded-xl bg-gradient-to-r from-indigo-500 to-purple-600 px-3.5 py-2 text-sm font-semibold text-white shadow-md shadow-indigo-500/20 transition-all hover:shadow-lg">
                                        <RefreshCw className="h-4 w-4" />
                                        Sync from GitHub
                                    </button>
                                </div>
                            </div>
                        )}

                        <TextField
                            data-magnetic="true"
                            label="Name"
                            value={form.name}
                            onChange={(e) => setForm({ ...form, name: e.target.value })}
                        />
                        <TextArea
                            data-magnetic="true"
                            label="Custom description"
                            rows={3}
                            value={form.customDesc}
                            onChange={(e) => setForm({ ...form, customDesc: e.target.value })}
                        />
                        <TextArea
                            data-magnetic="true"
                            label="Ukrainian description"
                            rows={3}
                            value={form.descUk}
                            onChange={(e) => setForm({ ...form, descUk: e.target.value })}
                        />
                        <div className="grid grid-cols-2 gap-4">
                            <TextField
                                data-magnetic="true"
                                label="Language"
                                value={form.language}
                                onChange={(e) => setForm({ ...form, language: e.target.value })}
                            />
                            <NumberField
                                data-magnetic="true"
                                label="Stars"
                                value={form.stars}
                                onChange={(e) => setForm({ ...form, stars: Number(e.target.value) })}
                            />
                        </div>
                        <div className="grid grid-cols-3 gap-4">
                            <NumberField
                                data-magnetic="true"
                                label="Frontend %"
                                value={form.frontendPct}
                                disabled={form.pctAuto}
                                onChange={(e) => setForm({ ...form, frontendPct: Number(e.target.value) })}
                            />
                            <NumberField
                                data-magnetic="true"
                                label="Backend %"
                                value={form.backendPct}
                                disabled={form.pctAuto}
                                onChange={(e) => setForm({ ...form, backendPct: Number(e.target.value) })}
                            />
                            <NumberField
                                data-magnetic="true"
                                label="Complexity"
                                value={form.complexity}
                                onChange={(e) => setForm({ ...form, complexity: Number(e.target.value) })}
                            />
                        </div>
                        <CheckboxField
                            data-magnetic="true"
                            label="Calculate percentages from GitHub"
                            checked={form.pctAuto}
                            onChange={(checked) => setForm({ ...form, pctAuto: checked })}
                        />
                        <TextField
                            data-magnetic="true"
                            label="Separate backend repository (owner/name)"
                            value={form.backendRepo}
                            onChange={(e) => setForm({ ...form, backendRepo: e.target.value })}
                        />
                        <TextField
                            data-magnetic="true"
                            label="Cover image URL"
                            value={form.coverImage}
                            onChange={(e) => setForm({ ...form, coverImage: e.target.value })}
                        />
                        <TextField
                            data-magnetic="true"
                            label="Tags (comma separated)"
                            value={form.tags}
                            onChange={(e) => setForm({ ...form, tags: e.target.value })}
                        />
                        <CheckboxField
                            data-magnetic="true"
                            label="Featured on homepage"
                            checked={form.featured}
                            onChange={(checked) => setForm({ ...form, featured: checked })}
                        />
                        <CheckboxField
                            data-magnetic="true"
                            label="Visible on site"
                            checked={form.turnOn}
                            onChange={(checked) => setForm({ ...form, turnOn: checked })}
                        />
                        <div className="flex justify-end gap-2 pt-2">
                            <button
                                data-magnetic="true"
                                onClick={() => setEditing(null)}
                                className="rounded-xl border border-slate-300 px-4 py-2 text-sm font-medium text-slate-700 dark:border-slate-700 dark:text-slate-200">
                                Cancel
                            </button>
                            <button
                                data-magnetic="true"
                                onClick={handleSave}
                                disabled={editProject.isPending}
                                className="rounded-xl bg-gradient-to-r from-indigo-500 to-purple-600 px-4 py-2 text-sm font-semibold text-white shadow-md shadow-indigo-500/20 transition-all hover:shadow-lg disabled:opacity-60">
                                {editProject.isPending ? 'Saving…' : 'Save'}
                            </button>
                        </div>
                    </div>
                )}
            </Modal>

            <Modal open={confirmSync} onClose={() => setConfirmSync(false)} title="Sync from GitHub?">
                <p className="text-sm leading-relaxed text-slate-600 dark:text-slate-400">
                    This will overwrite the project&apos;s GitHub-derived fields (description, language, stars,
                    links and automatic percentages) with the live data from the connected repository. Custom edits
                    such as the name, description override, tags, cover image and visibility will be kept. Continue?
                </p>
                <div className="mt-6 flex justify-end gap-2">
                    <button
                        data-magnetic="true"
                        onClick={() => setConfirmSync(false)}
                        className="rounded-xl border border-slate-300 px-4 py-2 text-sm font-medium text-slate-700 dark:border-slate-700 dark:text-slate-200">
                        Cancel
                    </button>
                    <button
                        data-magnetic="true"
                        onClick={handleConfirmSync}
                        disabled={syncProject.isPending}
                        className="inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-indigo-500 to-purple-600 px-4 py-2 text-sm font-semibold text-white shadow-md shadow-indigo-500/20 transition-all hover:shadow-lg disabled:opacity-60">
                        <RefreshCw className={`h-4 w-4 ${syncProject.isPending ? 'animate-spin' : ''}`} />
                        {syncProject.isPending ? 'Syncing…' : 'Confirm sync'}
                    </button>
                </div>
            </Modal>
        </div>
    );
}
