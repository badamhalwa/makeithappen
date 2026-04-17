'use client';
import { useState, useEffect } from 'react';
import axios from 'axios';
import { useAuthStore } from '@/store/auth';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import { API_URL } from '@/lib/config';
import { toast } from 'sonner';

export default function ProfilePage() {
    const token = useAuthStore((state) => state.token);
    const currentUser = useAuthStore((state) => state.user);
    const setAuth = useAuthStore((state) => state.setAuth);

    const [bio, setBio] = useState('');
    const [photo, setPhoto] = useState('');
    const [privacy, setPrivacy] = useState('DISCOVERABLE');

    useEffect(() => {
        if (currentUser) {
            setBio(currentUser.bio || '');
            setPhoto(currentUser.photo || '');
            setPrivacy(currentUser.privacy || 'DISCOVERABLE');
        }
    }, [currentUser]);

    const handleSave = async () => {
        try {
            const res = await axios.patch(`${API_URL}/user/me`, {
                bio,
                photo,
                privacy,
            }, {
                headers: { Authorization: `Bearer ${token}` }
            });
            // Update store
            setAuth(token!, { ...currentUser, ...res.data });
            toast.success('Profile updated');
        } catch (e) {
            toast.error('Failed to update');
        }
    };

    const handleLogout = () => {
        useAuthStore.getState().logout();
        window.location.href = '/auth/login';
    };

    return (
        <div className="max-w-md mx-auto space-y-6">
            <h2 className="text-2xl font-bold">Edit Profile</h2>
            <div className="space-y-4">
                <div>
                    <label className="text-sm font-medium">Bio</label>
                    <Input value={bio} onChange={(e) => setBio(e.target.value)} placeholder="Tell us about yourself" />
                </div>
                <div>
                    <label className="text-sm font-medium">Photo URL</label>
                    <Input value={photo} onChange={(e) => setPhoto(e.target.value)} placeholder="https://..." />
                </div>
                <div>
                    <label className="text-sm font-medium">Privacy</label>
                    <select
                        className="flex h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-sm"
                        value={privacy}
                        onChange={(e) => setPrivacy(e.target.value)}
                    >
                        <option value="DISCOVERABLE">Discoverable</option>
                        <option value="HIDDEN">Hidden</option>
                    </select>
                </div>
                <Button onClick={handleSave} className="w-full">Save Changes</Button>

                <div className="border-t pt-4">
                    <Button variant="destructive" onClick={handleLogout} className="w-full bg-red-600 hover:bg-red-700 text-white">
                        Logout
                    </Button>
                </div>
            </div>
        </div>
    );
}
