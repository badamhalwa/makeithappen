'use client';
import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { API_URL } from '@/lib/config';
import axios from 'axios';
import { useAuthStore } from '@/store/auth';

export default function RegisterPage() {
    const router = useRouter();
    const setAuth = useAuthStore((state) => state.setAuth);
    const [email, setEmail] = useState('');
    const [username, setUsername] = useState('');
    const [instagramUsername, setInstagramUsername] = useState('');
    const [password, setPassword] = useState('');
    const [error, setError] = useState('');

    const handleRegister = async (e: React.FormEvent) => {
        e.preventDefault();
        try {
            const res = await axios.post(`${API_URL}/auth/register`, {
                email,
                username,
                password,
                instagramUsername: instagramUsername || undefined
            });
            const token = res.data.access_token;

            const userRes = await axios.get(`${API_URL}/user/me`, {
                headers: { Authorization: `Bearer ${token}` }
            });

            setAuth(token, userRes.data);
            router.push('/app');
        } catch (err: any) {
            console.error("Registration Error:", err);
            const msg = err.response?.data?.message
                ? (Array.isArray(err.response.data.message) ? err.response.data.message.join(', ') : err.response.data.message)
                : err.message || 'Registration failed';
            setError(msg);
        }
    };

    return (
        <div className="flex items-center justify-center min-h-screen bg-background">
            <div className="p-8 space-y-4 border rounded-lg shadow-lg w-96 bg-card">
                <h1 className="text-2xl font-bold text-center">Register</h1>
                <form onSubmit={handleRegister} className="space-y-4">
                    <Input placeholder="Email" value={email} onChange={(e) => setEmail(e.target.value)} required />
                    <Input placeholder="Username" value={username} onChange={(e) => setUsername(e.target.value)} required />
                    <Input
                        placeholder="Instagram Username (Optional)"
                        value={instagramUsername}
                        onChange={(e) => setInstagramUsername(e.target.value.replace('@', '').toLowerCase())}
                    />
                    <Input type="password" placeholder="Password" value={password} onChange={(e) => setPassword(e.target.value)} required />
                    {error && <p className="text-red-500 text-sm">{error}</p>}
                    <Button type="submit" className="w-full">Sign Up</Button>
                </form>
                <p className="text-center text-sm text-muted-foreground">
                    Already have an account? <a href="/auth/login" className="underline text-primary">Login</a>
                </p>
            </div>
        </div>
    );
}
