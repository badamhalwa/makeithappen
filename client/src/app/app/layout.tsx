'use client';
import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import { useAuthStore } from '@/store/auth';

export default function AppLayout({ children }: { children: React.ReactNode }) {
    const [isMounted, setIsMounted] = useState(false);
    const router = useRouter();
    const token = useAuthStore((state) => state.token);

    useEffect(() => {
        setIsMounted(true);
    }, []);

    useEffect(() => {
        if (isMounted && !token) {
            router.push('/auth/login');
        }
    }, [isMounted, token, router]);

    if (!isMounted) return null; // Avoid hydration mismatch or premature redirect
    if (!token) return null;

    return (
        <div className="min-h-screen flex flex-col">
            <header className="border-b p-4 flex justify-between items-center bg-card">
                <h1 className="text-xl font-bold">Make It Happen</h1>
                <nav className="flex gap-4">
                    <a href="/app" className="hover:text-primary">Discover</a>
                    <a href="/app/matches" className="hover:text-primary">Matches</a>
                    <a href="/app/profile" className="hover:text-primary">Profile</a>
                </nav>
            </header>
            <main className="flex-1 p-4 bg-background">
                {children}
            </main>
        </div>
    );
}
