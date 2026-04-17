'use client';
import { useState, useEffect } from 'react';
import axios from 'axios';
import { useAuthStore } from '@/store/auth';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import { API_URL } from '@/lib/config';
import { toast } from 'sonner';

export default function DiscoverPage() {
    const token = useAuthStore((state) => state.token);
    const [query, setQuery] = useState('');
    const [users, setUsers] = useState<any[]>([]);

    useEffect(() => {
        if (query.length > 2) {
            const timeoutId = setTimeout(() => {
                searchUsers();
            }, 500);
            return () => clearTimeout(timeoutId);
        } else {
            setUsers([]);
        }
    }, [query]);

    const searchUsers = async () => {
        try {
            const res = await axios.get(`${API_URL}/user/search?q=${query}`, {
                headers: { Authorization: `Bearer ${token}` }
            });
            setUsers(res.data);
        } catch (e) {
            console.error(e);
        }
    };

    const handleCrush = async (userId: string) => {
        try {
            const res = await axios.post(`${API_URL}/crush/${userId}`, {}, {
                headers: { Authorization: `Bearer ${token}` }
            });
            if (res.data.status === 'MATCH') {
                toast.success("It's a Match!");
            } else if (res.data.status === 'EXISTING_CRUSH') {
                toast.info("Already crushed.");
            } else {
                toast.success("Crush added!");
            }
        } catch (e) {
            toast.error("Failed to add crush.");
        }
    };

    return (
        <div className="max-w-2xl mx-auto space-y-6">
            <h2 className="text-2xl font-bold">Discover</h2>
            <Input
                placeholder="Search by username..."
                value={query}
                onChange={(e) => setQuery(e.target.value)}
            />

            <div className="grid gap-4">
                {users.map(user => (
                    <div key={user.id} className="p-4 border rounded-lg flex justify-between items-center bg-card shadow-sm">
                        <div className="flex items-center gap-3">
                            <div className="w-10 h-10 bg-muted rounded-full overflow-hidden">
                                {user.photo ? <img src={user.photo} alt={user.username} /> : <div className="w-full h-full bg-gray-300" />}
                            </div>
                            <div>
                                <p className="font-semibold">{user.username}</p>
                                <p className="text-sm text-muted-foreground">{user.bio || 'No bio'}</p>
                            </div>
                        </div>
                        <Button onClick={() => handleCrush(user.id)} size="sm">
                            Crush
                        </Button>
                    </div>
                ))}
                {query.length > 2 && users.length === 0 && (
                    <p className="text-center text-muted-foreground">No users found.</p>
                )}
            </div>
        </div>
    );
}
