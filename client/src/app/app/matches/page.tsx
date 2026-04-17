'use client';
import { useState, useEffect } from 'react';
import axios from 'axios';
import { useAuthStore } from '@/store/auth';
import { API_URL } from '@/lib/config';
import Link from 'next/link';

export default function MatchesPage() {
    const token = useAuthStore((state) => state.token);
    const currentUser = useAuthStore((state) => state.user);
    const [matches, setMatches] = useState<any[]>([]);

    useEffect(() => {
        fetchMatches();
    }, []);

    const fetchMatches = async () => {
        try {
            const res = await axios.get(`${API_URL}/matches`, {
                headers: { Authorization: `Bearer ${token}` }
            });
            setMatches(res.data);
        } catch (e) {
            console.error(e);
        }
    };

    return (
        <div className="max-w-2xl mx-auto space-y-6">
            <h2 className="text-2xl font-bold">Your Matches</h2>
            <div className="grid gap-4">
                {matches.map(match => {
                    // Determine partner
                    const partner = match.userA.id === currentUser?.id ? match.userB : match.userA;

                    return (
                        <Link key={match.id} href={`/app/chat/${match.id}`} className="block">
                            <div className="p-4 border rounded-lg flex items-center gap-4 hover:bg-accent transition-colors bg-card">
                                <div className="w-12 h-12 bg-muted rounded-full overflow-hidden">
                                    {partner.photo ? <img src={partner.photo} alt={partner.username} /> : <div className="w-full h-full bg-gray-300" />}
                                </div>
                                <div>
                                    <p className="font-semibold">{partner.username}</p>
                                    <p className="text-xs text-muted-foreground">Matched on {new Date(match.createdAt).toLocaleDateString()}</p>
                                </div>
                            </div>
                        </Link>
                    );
                })}
                {matches.length === 0 && (
                    <div className="text-center py-20 space-y-6 animate-pulse">
                        <div className="text-6xl">✨ 🦄 🚀</div>
                        <h3 className="text-2xl font-extrabold bg-clip-text text-transparent bg-gradient-to-r from-purple-400 to-pink-600">
                            The Universe is still cooking!
                        </h3>
                        <p className="text-xl text-gray-500 max-w-md mx-auto">
                            No matches *yet*? That just means you are too legendary for the ordinary.
                            <br /><br />
                            <span className="font-bold text-foreground">Go start a fire on the Discovery page! 🔥</span>
                        </p>
                        <Link href="/app">
                            <button className="bg-primary text-primary-foreground px-8 py-3 rounded-full font-bold shadow-lg hover:scale-105 transition-transform mt-4">
                                🚀 Go Crush 'Em Needs
                            </button>
                        </Link>
                    </div>
                )}
            </div>
        </div>
    );
}
