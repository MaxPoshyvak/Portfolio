'use client';

import { useEffect, useState } from 'react';
import AdminCard from '../ui/AdminCard';
import { TextField, TextArea } from '../ui/Field';
import { useGetProfileData } from '@/features/hero/hooks/useHero';
import { useUpdateProfile } from '../../hooks/useAdmin';
import { useToast } from '../ui/Toast';
import { UpdateProfileDTO } from '@my-app/types';

export default function ProfileSection() {
    const { data: profile, isLoading } = useGetProfileData();
    const updateProfile = useUpdateProfile();
    const { notify } = useToast();

    const [fullName, setFullName] = useState('');
    const [bio, setBio] = useState('');
    const [photoUrl, setPhotoUrl] = useState('');

    useEffect(() => {
        if (profile) {
            setFullName(profile.fullName ?? '');
            setBio(profile.bio ?? '');
            setPhotoUrl(profile.photoUrl ?? '');
        }
    }, [profile]);

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        const dto: UpdateProfileDTO = { fullName, bio, photoUrl: photoUrl || undefined };
        try {
            await updateProfile.mutateAsync(dto);
            notify('Profile updated successfully', 'success');
        } catch (err) {
            notify(err instanceof Error ? err.message : 'Failed to update profile', 'error');
        }
    };

    if (isLoading) {
        return <div className="h-40 animate-pulse rounded-2xl bg-slate-200 dark:bg-slate-800" />;
    }

    return (
        <AdminCard title="Profile" description="Edit the headline information shown on your landing page.">
            <form onSubmit={handleSubmit} className="space-y-5">
                <TextField
                    label="Full name"
                    value={fullName}
                    onChange={(e) => setFullName(e.target.value)}
                    placeholder="John Doe"
                />
                <TextArea
                    label="Bio"
                    rows={4}
                    value={bio}
                    onChange={(e) => setBio(e.target.value)}
                    placeholder="A short introduction…"
                />
                <TextField
                    label="Photo URL"
                    value={photoUrl}
                    onChange={(e) => setPhotoUrl(e.target.value)}
                    placeholder="https://…"
                />

                {photoUrl && (
                    // eslint-disable-next-line @next/next/no-img-element
                    <img
                        src={photoUrl}
                        alt="Profile preview"
                        className="h-24 w-24 rounded-full object-cover ring-2 ring-indigo-500/40"
                    />
                )}

                <div className="flex justify-end">
                    <button
                        type="submit"
                        disabled={updateProfile.isPending}
                        className="rounded-xl bg-indigo-600 px-5 py-2.5 text-sm font-semibold text-white shadow-md shadow-indigo-500/20 transition-colors hover:bg-indigo-500 disabled:opacity-60">
                        {updateProfile.isPending ? 'Saving…' : 'Save changes'}
                    </button>
                </div>
            </form>
        </AdminCard>
    );
}
