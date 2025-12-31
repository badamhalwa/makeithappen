'use client';
import { useState, useEffect } from 'react';
import axios from 'axios';
import { useAuthStore } from '@/store/auth';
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
            const res = await axios.get('http://localhost:3001/matches', {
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
                    <p className="text-center text-muted-foreground">No matches yet. Go crush some people!</p>
                )}
            </div>
        </div>
    );
}
