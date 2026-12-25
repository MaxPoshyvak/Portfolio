'use client';

import { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { Save } from 'lucide-react';
import SectionHeading from '../ui/SectionHeading';
import { TextField, TextArea } from '../ui/Field';
import { useGetProfileData } from '@/features/hero/hooks/useHero';
import { useUpdateProfile } from '../../hooks/useAdmin';
import { useToast } from '../ui/Toast';
import { UpdateProfileDTO } from '@my-app/types';
import Image from 'next/image';

export default function ProfileSection() {
    const { data: profile, isLoading } = useGetProfileData();
    const updateProfile = useUpdateProfile();
    const { notify } = useToast();

    const [fullName, setFullName] = useState('');
    const [fullNameUk, setFullNameUk] = useState('');
    const [bio, setBio] = useState('');
    const [bioUk, setBioUk] = useState('');
    const [photoUrl, setPhotoUrl] = useState('');

    useEffect(() => {
        if (profile) {
            setFullName(profile.fullName ?? '');
            setFullNameUk(profile.fullNameUk ?? '');
            setBio(profile.bio ?? '');
            setBioUk(profile.bioUk ?? '');
            setPhotoUrl(profile.photoUrl ?? '');
        }
    }, [profile]);

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        const dto: UpdateProfileDTO = {
            fullName,
            fullNameUk: fullNameUk || null,
            bio,
            bioUk: bioUk || null,
            photoUrl: photoUrl || null,
        };
        try {
            await updateProfile.mutateAsync(dto);
            notify('Profile updated successfully', 'success');
        } catch (err) {
            notify(err instanceof Error ? err.message : 'Failed to update profile', 'error');
        }
    };

    if (isLoading) {
        return <div className="h-40 animate-pulse rounded-3xl bg-slate-200/60 dark:bg-slate-800/60" />;
    }

    return (
        <div>
            <SectionHeading
                title="Profile"
                badge="Content"
                subtitle="Edit the headline information shown on your landing page."
            />

            <motion.div
                initial={{ opacity: 0, y: 18 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.4, ease: 'easeOut' }}
                className="rounded-3xl border border-slate-200/50 bg-white/60 p-6 shadow-xl backdrop-blur-xl dark:border-slate-800/50 dark:bg-slate-900/60 sm:p-8">
                <form onSubmit={handleSubmit} className="space-y-5">
                    <TextField
                        data-magnetic="true"
                        label="Full name"
                        value={fullName}
                        onChange={(e) => setFullName(e.target.value)}
                        placeholder="John Doe"
                    />
                    <TextField
                        data-magnetic="true"
                        label="Full name in Ukrainian"
                        value={fullNameUk}
                        onChange={(e) => setFullNameUk(e.target.value)}
                    />
                    <TextArea
                        data-magnetic="true"
                        label="Bio"
                        rows={4}
                        value={bio}
                        onChange={(e) => setBio(e.target.value)}
                        placeholder="A short introduction…"
                    />
                    <TextArea
                        data-magnetic="true"
                        label="Bio in Ukrainian"
                        rows={4}
                        value={bioUk}
                        onChange={(e) => setBioUk(e.target.value)}
                    />
                    <TextField
                        data-magnetic="true"
                        label="Photo URL"
                        value={photoUrl}
                        onChange={(e) => setPhotoUrl(e.target.value)}
                        placeholder="https://…"
                    />

                    {photoUrl && (
                        // eslint-disable-next-line @next/next/no-img-element
                        <Image
                            width={96}
                            height={96}
                            src={photoUrl}
                            alt="Profile preview"
                            className="h-24 w-24 rounded-full object-cover ring-2 ring-indigo-500/40"
                        />
                    )}

                    <div className="flex justify-end">
                        <button
                            data-magnetic="true"
                            type="submit"
                            disabled={updateProfile.isPending}
                            className="inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-indigo-500 to-purple-600 px-5 py-2.5 text-sm font-semibold text-white shadow-md shadow-indigo-500/20 transition-all hover:shadow-lg disabled:opacity-60">
                            <Save className="h-4 w-4" />
                            {updateProfile.isPending ? 'Saving…' : 'Save changes'}
                        </button>
                    </div>
                </form>
            </motion.div>
        </div>
    );
}
