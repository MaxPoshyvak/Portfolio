'use client';

import { useState } from 'react';
import AdminCard from '../ui/AdminCard';
import Modal from '../ui/Modal';
import { TextField, TextArea, NumberField, CheckboxField } from '../ui/Field';
import { useGetProjects } from '@/features/projects/hooks/useProjects';
import { useEditProject, useSyncProjects } from '../../hooks/useAdmin';
import { useToast } from '../ui/Toast';
import { Project } from '@my-app/database';
import { UpdateProjectDTO } from '@my-app/types';

type ProjectForm = {
    name: string;
    customDesc: string;
    language: string;
    stars: number;
    frontendPct: number;
    backendPct: number;
    complexity: number;
    featured: boolean;
    coverImage: string;
    tags: string;
};

function toForm(p: Project): ProjectForm {
    return {
        name: p.name ?? '',
        customDesc: p.customDesc ?? '',
        language: p.language ?? '',
        stars: p.stars ?? 0,
        frontendPct: p.frontendPct ?? 0,
        backendPct: p.backendPct ?? 0,
        complexity: p.complexity ?? 0,
        featured: p.featured ?? false,
        coverImage: p.coverImage ?? '',
        tags: (p.tags ?? []).join(', '),
    };
}

export default function ProjectsSection() {
    const { data: projects, isLoading } = useGetProjects();
    const editProject = useEditProject();
    const sync = useSyncProjects();
    const { notify } = useToast();

    const [editing, setEditing] = useState<Project | null>(null);
    const [form, setForm] = useState<ProjectForm | null>(null);

    const openEditor = (project: Project) => {
        setEditing(project);
        setForm(toForm(project));
    };

    const handleSync = async () => {
        try {
            const res = await sync.mutateAsync();
            if ('data' in res && res.data) {
                const { created, updated, skipped } = res.data;
                notify(`Synced — ${created} created, ${updated} updated, ${skipped} skipped`, 'success');
            }
        } catch (err) {
            notify(err instanceof Error ? err.message : 'Sync failed', 'error');
        }
    };

    const handleSave = async () => {
        if (!editing || !form) return;
        const dto: UpdateProjectDTO = {
            name: form.name,
            customDesc: form.customDesc || null,
            language: form.language || null,
            stars: Number(form.stars),
            frontendPct: Number(form.frontendPct),
            backendPct: Number(form.backendPct),
            complexity: Number(form.complexity),
            featured: form.featured,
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

    if (isLoading) {
        return (
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                {Array.from({ length: 4 }).map((_, i) => (
                    <div key={i} className="h-28 animate-pulse rounded-2xl bg-slate-200 dark:bg-slate-800" />
                ))}
            </div>
        );
    }

    return (
        <>
            <AdminCard
                title="Projects"
                description="Sync repositories and tweak how each one appears on the site."
                action={
                    <button
                        onClick={handleSync}
                        disabled={sync.isPending}
                        className="rounded-xl bg-indigo-600 px-4 py-2 text-sm font-semibold text-white shadow-md shadow-indigo-500/20 transition-colors hover:bg-indigo-500 disabled:opacity-60">
                        {sync.isPending ? 'Syncing…' : 'Sync'}
                    </button>
                }>
                <div className="space-y-3">
                    {projects?.map((project) => (
                        <div
                            key={project.id}
                            className="flex items-center justify-between gap-4 rounded-xl border border-slate-200 p-4 dark:border-slate-800">
                            <div className="min-w-0">
                                <div className="flex items-center gap-2">
                                    <p className="truncate font-semibold text-slate-900 dark:text-white">
                                        {project.name}
                                    </p>
                                    {project.featured && (
                                        <span className="rounded-full bg-amber-100 px-2 py-0.5 text-xs font-semibold text-amber-700 dark:bg-amber-500/15 dark:text-amber-300">
                                            ⭐ Featured
                                        </span>
                                    )}
                                </div>
                                <p className="mt-0.5 truncate text-xs text-slate-500 dark:text-slate-400">
                                    {project.language ?? '—'} · ★ {project.stars ?? 0}
                                </p>
                            </div>
                            <button
                                onClick={() => openEditor(project)}
                                className="shrink-0 rounded-lg border border-slate-300 px-3 py-1.5 text-sm font-medium text-slate-700 transition-colors hover:bg-slate-100 dark:border-slate-700 dark:text-slate-200 dark:hover:bg-slate-800">
                                Edit
                            </button>
                        </div>
                    ))}
                    {projects?.length === 0 && (
                        <p className="text-sm text-slate-500 dark:text-slate-400">
                            No projects yet — hit “Sync” to import from GitHub.
                        </p>
                    )}
                </div>
            </AdminCard>

            <Modal open={!!editing} onClose={() => setEditing(null)} title="Edit project">
                {form && (
                    <div className="space-y-4">
                        <TextField
                            label="Name"
                            value={form.name}
                            onChange={(e) => setForm({ ...form, name: e.target.value })}
                        />
                        <TextArea
                            label="Custom description"
                            rows={3}
                            value={form.customDesc}
                            onChange={(e) => setForm({ ...form, customDesc: e.target.value })}
                        />
                        <div className="grid grid-cols-2 gap-4">
                            <TextField
                                label="Language"
                                value={form.language}
                                onChange={(e) => setForm({ ...form, language: e.target.value })}
                            />
                            <NumberField
                                label="Stars"
                                value={form.stars}
                                onChange={(e) => setForm({ ...form, stars: Number(e.target.value) })}
                            />
                        </div>
                        <div className="grid grid-cols-3 gap-4">
                            <NumberField
                                label="Frontend %"
                                value={form.frontendPct}
                                onChange={(e) => setForm({ ...form, frontendPct: Number(e.target.value) })}
                            />
                            <NumberField
                                label="Backend %"
                                value={form.backendPct}
                                onChange={(e) => setForm({ ...form, backendPct: Number(e.target.value) })}
                            />
                            <NumberField
                                label="Complexity"
                                value={form.complexity}
                                onChange={(e) => setForm({ ...form, complexity: Number(e.target.value) })}
                            />
                        </div>
                        <TextField
                            label="Cover image URL"
                            value={form.coverImage}
                            onChange={(e) => setForm({ ...form, coverImage: e.target.value })}
                        />
                        <TextField
                            label="Tags (comma separated)"
                            value={form.tags}
                            onChange={(e) => setForm({ ...form, tags: e.target.value })}
                        />
                        <CheckboxField
                            label="Featured on homepage"
                            checked={form.featured}
                            onChange={(checked) => setForm({ ...form, featured: checked })}
                        />
                        <div className="flex justify-end gap-2 pt-2">
                            <button
                                onClick={() => setEditing(null)}
                                className="rounded-xl border border-slate-300 px-4 py-2 text-sm font-medium text-slate-700 dark:border-slate-700 dark:text-slate-200">
                                Cancel
                            </button>
                            <button
                                onClick={handleSave}
                                disabled={editProject.isPending}
                                className="rounded-xl bg-indigo-600 px-4 py-2 text-sm font-semibold text-white shadow-md shadow-indigo-500/20 transition-colors hover:bg-indigo-500 disabled:opacity-60">
                                {editProject.isPending ? 'Saving…' : 'Save'}
                            </button>
                        </div>
                    </div>
                )}
            </Modal>
        </>
    );
}
