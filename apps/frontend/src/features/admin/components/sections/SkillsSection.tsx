'use client';

import { useState } from 'react';
import AdminCard from '../ui/AdminCard';
import Modal from '../ui/Modal';
import { TextField, NumberField, SelectField } from '../ui/Field';
import { useGetSkills, useCreateSkill, useUpdateSkill, useDeleteSkill } from '@/features/skills/hooks/useSkills';
import { SKILL_CATEGORIES, CATEGORY_META } from '@/features/skills/components/categories';
import { useToast } from '../ui/Toast';
import { Skill } from '@my-app/database';
import { CreateSkillDTO, UpdateSkillDTO } from '@my-app/types';

type SkillForm = {
    name: string;
    level: number;
    year: number;
    category: string;
    icon: string;
    order: number;
};

const emptyForm: SkillForm = {
    name: '',
    level: 1,
    year: new Date().getFullYear(),
    category: 'frontend',
    icon: '',
    order: 0,
};

export default function SkillsSection() {
    const { data: skills, isLoading } = useGetSkills();
    const createSkill = useCreateSkill();
    const updateSkill = useUpdateSkill();
    const deleteSkill = useDeleteSkill();
    const { notify } = useToast();

    const [editing, setEditing] = useState<Skill | null>(null);
    const [form, setForm] = useState<SkillForm>(emptyForm);
    const [isOpen, setIsOpen] = useState(false);

    const openCreate = () => {
        setEditing(null);
        setForm(emptyForm);
        setIsOpen(true);
    };

    const openEdit = (skill: Skill) => {
        setEditing(skill);
        setForm({
            name: skill.name,
            level: skill.level,
            year: skill.year,
            category: skill.category,
            icon: skill.icon ?? '',
            order: skill.order,
        });
        setIsOpen(true);
    };

    const handleSave = async () => {
        const payload = {
            name: form.name,
            level: Number(form.level),
            year: Number(form.year),
            category: form.category,
            icon: form.icon || null,
            order: Number(form.order),
        };

        try {
            if (editing) {
                const dto: UpdateSkillDTO = payload;
                await updateSkill.mutateAsync({ id: editing.id, dto });
                notify('Skill updated', 'success');
            } else {
                const dto: CreateSkillDTO = payload;
                await createSkill.mutateAsync(dto);
                notify('Skill added', 'success');
            }
            setIsOpen(false);
        } catch (err) {
            notify(err instanceof Error ? err.message : 'Failed to save skill', 'error');
        }
    };

    const handleDelete = async (skill: Skill) => {
        if (!window.confirm(`Delete “${skill.name}”?`)) return;
        try {
            await deleteSkill.mutateAsync(skill.id);
            notify('Skill deleted', 'success');
        } catch (err) {
            notify(err instanceof Error ? err.message : 'Failed to delete skill', 'error');
        }
    };

    if (isLoading) {
        return (
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
                {Array.from({ length: 6 }).map((_, i) => (
                    <div key={i} className="h-24 animate-pulse rounded-2xl bg-slate-200 dark:bg-slate-800" />
                ))}
            </div>
        );
    }

    return (
        <>
            <AdminCard
                title="Skills"
                description="Add, edit or remove the technologies shown on the Skills page."
                action={
                    <button
                        onClick={openCreate}
                        className="rounded-xl bg-indigo-600 px-4 py-2 text-sm font-semibold text-white shadow-md shadow-indigo-500/20 transition-colors hover:bg-indigo-500">
                        + Add skill
                    </button>
                }>
                <div className="space-y-3">
                    {skills?.map((skill) => {
                        const meta = CATEGORY_META[skill.category as keyof typeof CATEGORY_META];
                        return (
                            <div
                                key={skill.id}
                                className="flex items-center justify-between gap-4 rounded-xl border border-slate-200 p-4 dark:border-slate-800">
                                <div className="flex min-w-0 items-center gap-3">
                                    <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-tr from-indigo-500 to-purple-500 text-sm font-black text-white">
                                        {skill.icon || skill.name.charAt(0).toUpperCase()}
                                    </span>
                                    <div className="min-w-0">
                                        <p className="truncate font-semibold text-slate-900 dark:text-white">
                                            {skill.name}
                                        </p>
                                        <p className="mt-0.5 text-xs text-slate-500 dark:text-slate-400">
                                            {meta?.label ?? skill.category} · Lvl {skill.level}
                                            {skill.year ? ` · since ${skill.year}` : ''}
                                        </p>
                                    </div>
                                </div>
                                <div className="flex shrink-0 gap-2">
                                    <button
                                        onClick={() => openEdit(skill)}
                                        className="rounded-lg border border-slate-300 px-3 py-1.5 text-sm font-medium text-slate-700 transition-colors hover:bg-slate-100 dark:border-slate-700 dark:text-slate-200 dark:hover:bg-slate-800">
                                        Edit
                                    </button>
                                    <button
                                        onClick={() => handleDelete(skill)}
                                        className="rounded-lg border border-rose-300 px-3 py-1.5 text-sm font-medium text-rose-600 transition-colors hover:bg-rose-50 dark:border-rose-500/40 dark:text-rose-400 dark:hover:bg-rose-500/10">
                                        Delete
                                    </button>
                                </div>
                            </div>
                        );
                    })}
                    {skills?.length === 0 && (
                        <p className="text-sm text-slate-500 dark:text-slate-400">No skills yet.</p>
                    )}
                </div>
            </AdminCard>

            <Modal open={isOpen} onClose={() => setIsOpen(false)} title={editing ? 'Edit skill' : 'Add skill'}>
                <div className="space-y-4">
                    <TextField
                        label="Name"
                        value={form.name}
                        onChange={(e) => setForm({ ...form, name: e.target.value })}
                    />
                    <div className="grid grid-cols-2 gap-4">
                        <SelectField
                            label="Category"
                            value={form.category}
                            onChange={(e) => setForm({ ...form, category: e.target.value })}>
                            {SKILL_CATEGORIES.map((c) => (
                                <option key={c} value={c}>
                                    {CATEGORY_META[c].label}
                                </option>
                            ))}
                        </SelectField>
                        <SelectField
                            label="Level (1–4)"
                            value={String(form.level)}
                            onChange={(e) => setForm({ ...form, level: Number(e.target.value) })}>
                            {[1, 2, 3, 4].map((l) => (
                                <option key={l} value={l}>
                                    {l}
                                </option>
                            ))}
                        </SelectField>
                    </div>
                    <div className="grid grid-cols-2 gap-4">
                        <NumberField
                            label="Year"
                            value={form.year}
                            onChange={(e) => setForm({ ...form, year: Number(e.target.value) })}
                        />
                        <NumberField
                            label="Order"
                            value={form.order}
                            onChange={(e) => setForm({ ...form, order: Number(e.target.value) })}
                        />
                    </div>
                    <TextField
                        label="Icon (emoji or image URL)"
                        value={form.icon}
                        onChange={(e) => setForm({ ...form, icon: e.target.value })}
                    />
                    <div className="flex justify-end gap-2 pt-2">
                        <button
                            onClick={() => setIsOpen(false)}
                            className="rounded-xl border border-slate-300 px-4 py-2 text-sm font-medium text-slate-700 dark:border-slate-700 dark:text-slate-200">
                            Cancel
                        </button>
                        <button
                            onClick={handleSave}
                            disabled={createSkill.isPending || updateSkill.isPending}
                            className="rounded-xl bg-indigo-600 px-4 py-2 text-sm font-semibold text-white shadow-md shadow-indigo-500/20 transition-colors hover:bg-indigo-500 disabled:opacity-60">
                            {editing ? 'Save' : 'Add'}
                        </button>
                    </div>
                </div>
            </Modal>
        </>
    );
}
