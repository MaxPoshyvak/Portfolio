'use client';

import { useState } from 'react';
import { motion, Variants } from 'framer-motion';
import { Pencil, Trash2, Plus } from 'lucide-react';
import SectionHeading from '../ui/SectionHeading';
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

const gridVariants: Variants = {
    hidden: {},
    show: { transition: { staggerChildren: 0.06 } },
};

const cardVariant: Variants = {
    hidden: { opacity: 0, y: 18 },
    show: { opacity: 1, y: 0, transition: { duration: 0.35, ease: 'easeOut' } },
};

function SkillGridCard({
    skill,
    onEdit,
    onDelete,
}: {
    skill: Skill;
    onEdit: (s: Skill) => void;
    onDelete: (s: Skill) => void;
}) {
    const category = CATEGORY_META[skill.category as keyof typeof CATEGORY_META] ?? {
        label: skill.category,
        gradient: 'from-slate-500 to-slate-400',
        badge: 'bg-slate-100 text-slate-700 dark:bg-slate-500/15 dark:text-slate-300',
    };
    const isImageIcon = !!skill.icon && /^https?:\/\//.test(skill.icon);

    return (
        <motion.div
            variants={cardVariant}
            className="group relative flex flex-col overflow-hidden rounded-3xl border border-slate-200/50 bg-white/60 shadow-xl backdrop-blur-xl transition-all duration-300 hover:-translate-y-1 hover:shadow-2xl dark:border-slate-800/50 dark:bg-slate-900/60">
            <div
                className={`absolute inset-x-0 top-0 h-1 bg-gradient-to-r ${category.gradient} opacity-80`}
                aria-hidden
            />

            <div className="flex flex-1 flex-col p-6">
                <div className="flex items-start justify-between gap-3">
                    <div className="flex items-center gap-3">
                        <div
                            className={`flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-gradient-to-tr ${category.gradient} text-xl font-black text-white shadow-md`}>
                            {isImageIcon ? (
                                // eslint-disable-next-line @next/next/no-img-element
                                <img
                                    src={skill.icon as string}
                                    alt={skill.name}
                                    className="h-7 w-7 rounded-md object-cover"
                                />
                            ) : (
                                <span className="leading-none">{skill.icon || skill.name.charAt(0).toUpperCase()}</span>
                            )}
                        </div>
                        <div>
                            <h3 className="text-lg font-bold tracking-tight text-slate-900 dark:text-white">
                                {skill.name}
                            </h3>
                            <span
                                className={`mt-1 inline-block rounded-md px-2 py-0.5 text-xs font-semibold ${category.badge}`}>
                                {category.label}
                            </span>
                        </div>
                    </div>
                    {skill.year > 0 && (
                        <span className="shrink-0 text-xs font-medium text-slate-400 dark:text-slate-500">
                            since {skill.year}
                        </span>
                    )}
                </div>

                <div className="mt-6">
                    <div className="mb-1.5 flex items-center justify-between">
                        <span className="text-xs font-medium text-slate-500 dark:text-slate-400">Proficiency</span>
                        <span className="text-xs font-semibold text-slate-700 dark:text-slate-200">
                            {skill.level}/4
                        </span>
                    </div>
                    <div className="flex gap-1.5">
                        {Array.from({ length: 4 }).map((_, i) => (
                            <div key={i} className="h-1.5 flex-1 rounded-full bg-slate-200 dark:bg-slate-800">
                                <div
                                    className={`h-full rounded-full bg-gradient-to-r ${i < skill.level ? category.gradient : ''}`}
                                    style={{ width: i < skill.level ? '100%' : '0%' }}
                                />
                            </div>
                        ))}
                    </div>
                </div>

                <div className="mt-5 flex items-center gap-2">
                    <button
                        data-magnetic="true"
                        onClick={() => onEdit(skill)}
                        className="inline-flex items-center gap-1.5 rounded-xl bg-slate-900 px-3 py-2 text-sm font-semibold text-white transition-colors hover:bg-slate-800 dark:bg-white dark:text-slate-900 dark:hover:bg-slate-100">
                        <Pencil className="h-4 w-4" />
                        Edit
                    </button>
                    <button
                        data-magnetic="true"
                        onClick={() => onDelete(skill)}
                        className="inline-flex items-center gap-1.5 rounded-xl border border-rose-300 px-3 py-2 text-sm font-semibold text-rose-600 transition-colors hover:bg-rose-50 dark:border-rose-500/40 dark:text-rose-400 dark:hover:bg-rose-500/10">
                        <Trash2 className="h-4 w-4" />
                        Delete
                    </button>
                </div>
            </div>
        </motion.div>
    );
}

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
                await updateSkill.mutateAsync({ id: editing.id, dto: payload as UpdateSkillDTO });
                notify('Skill updated', 'success');
            } else {
                await createSkill.mutateAsync(payload as CreateSkillDTO);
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

    return (
        <div>
            <SectionHeading
                title="Skills"
                badge="Content"
                subtitle="Add, edit or remove the technologies shown on the Skills page."
            />

            <div className="mb-6 flex justify-end">
                <button
                    onClick={openCreate}
                    className="inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-indigo-500 to-purple-600 px-4 py-2.5 text-sm font-semibold text-white shadow-md shadow-indigo-500/20 transition-all hover:shadow-lg">
                    <Plus className="h-4 w-4" />
                    Add skill
                </button>
            </div>

            {isLoading ? (
                <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
                    {Array.from({ length: 8 }).map((_, i) => (
                        <div key={i} className="h-56 animate-pulse rounded-3xl bg-slate-200/60 dark:bg-slate-800/60" />
                    ))}
                </div>
            ) : (
                <motion.div
                    variants={gridVariants}
                    initial="hidden"
                    animate="show"
                    className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
                    {skills?.map((skill) => (
                        <SkillGridCard key={skill.id} skill={skill} onEdit={openEdit} onDelete={handleDelete} />
                    ))}
                    {skills?.length === 0 && (
                        <p className="col-span-full text-sm text-slate-500 dark:text-slate-400">No skills yet.</p>
                    )}
                </motion.div>
            )}

            <Modal open={isOpen} onClose={() => setIsOpen(false)} title={editing ? 'Edit skill' : 'Add skill'}>
                <div className="space-y-4">
                    <TextField
                        data-magnetic="true"
                        label="Name"
                        value={form.name}
                        onChange={(e) => setForm({ ...form, name: e.target.value })}
                    />
                    <div className="grid grid-cols-2 gap-4">
                        <SelectField
                            data-magnetic="true"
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
                            data-magnetic="true"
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
                            data-magnetic="true"
                            label="Year"
                            value={form.year}
                            onChange={(e) => setForm({ ...form, year: Number(e.target.value) })}
                        />
                        <NumberField
                            data-magnetic="true"
                            label="Order"
                            value={form.order}
                            onChange={(e) => setForm({ ...form, order: Number(e.target.value) })}
                        />
                    </div>
                    <TextField
                        data-magnetic="true"
                        label="Icon (emoji or image URL)"
                        value={form.icon}
                        onChange={(e) => setForm({ ...form, icon: e.target.value })}
                    />
                    <div className="flex justify-end gap-2 pt-2">
                        <button
                            data-magnetic="true"
                            onClick={() => setIsOpen(false)}
                            className="rounded-xl border border-slate-300 px-4 py-2 text-sm font-medium text-slate-700 dark:border-slate-700 dark:text-slate-200">
                            Cancel
                        </button>
                        <button
                            data-magnetic="true"
                            onClick={handleSave}
                            disabled={createSkill.isPending || updateSkill.isPending}
                            className="rounded-xl bg-gradient-to-r from-indigo-500 to-purple-600 px-4 py-2 text-sm font-semibold text-white shadow-md shadow-indigo-500/20 transition-all hover:shadow-lg disabled:opacity-60">
                            {editing ? 'Save' : 'Add'}
                        </button>
                    </div>
                </div>
            </Modal>
        </div>
    );
}
