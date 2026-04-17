'use client';
import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { API_URL } from '@/lib/config';
import axios from 'axios';
import { useAuthStore } from '@/store/auth';

export default function LoginPage() {
    const router = useRouter();
    const setAuth = useAuthStore((state) => state.setAuth);
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [error, setError] = useState('');

    const handleLogin = async (e: React.FormEvent) => {
        e.preventDefault();
        try {
            const res = await axios.post(`${API_URL}/auth/login`, { email, password });
            // Stub: Use token to fetch user or just store stub user if backend doesn't return user obj in login
            // Backend returns { access_token }. We need to fetch user profile.

            const token = res.data.access_token;

            // Fetch user
            const userRes = await axios.get(`${API_URL}/user/me`, {
                headers: { Authorization: `Bearer ${token}` }
            });

            setAuth(token, userRes.data);
            router.push('/app');
        } catch (err: any) {
            setError('Invalid credentials');
        }
    };

    return (
        <div className="flex items-center justify-center min-h-screen bg-background">
            <div className="p-8 space-y-4 border rounded-lg shadow-lg w-96 bg-card">
                <h1 className="text-2xl font-bold text-center">Login</h1>
                <form onSubmit={handleLogin} className="space-y-4">
                    <Input placeholder="Email" value={email} onChange={(e) => setEmail(e.target.value)} required />
                    <Input type="password" placeholder="Password" value={password} onChange={(e) => setPassword(e.target.value)} required />
                    {error && <p className="text-red-500 text-sm">{error}</p>}
                    <Button type="submit" className="w-full">Sign In</Button>
                </form>
                <p className="text-center text-sm text-muted-foreground">
                    Don't have an account? <a href="/auth/register" className="underline text-primary">Register</a>
                </p>
            </div>
        </div>
    );
}
