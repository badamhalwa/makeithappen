'use client';
import { useState, useEffect, useRef } from 'react';
import axios from 'axios';
import { useAuthStore } from '@/store/auth';
import { Send } from 'lucide-react';
import { API_URL } from '@/lib/config';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import { io, Socket } from 'socket.io-client';
import { useParams } from 'next/navigation';

export default function ChatPage() {
    const { id: matchId } = useParams();
    const token = useAuthStore((state) => state.token);
    const currentUser = useAuthStore((state) => state.user);

    const [socket, setSocket] = useState<Socket | null>(null);
    const [messages, setMessages] = useState<any[]>([]);
    const [text, setText] = useState('');
    const messagesEndRef = useRef<HTMLDivElement>(null);

    useEffect(() => {
        // History
        fetchHistory();

        // Socket
        const newSocket = io(API_URL, {
            transports: ['websocket'], // force websocket
        });
        setSocket(newSocket);

        newSocket.on('connect', () => {
            newSocket.emit('joinRoom', matchId);
        });

        newSocket.on('newMessage', (msg) => {
            setMessages((prev) => [...prev, msg]);
            scrollToBottom();
        });

        return () => {
            newSocket.disconnect();
        };
    }, [matchId]);

    const fetchHistory = async () => {
        try {
            const res = await axios.get(`${API_URL}/chat/${matchId}`, {
                headers: { Authorization: `Bearer ${token}` }
            });
            setMessages(res.data);
            scrollToBottom();
        } catch (e) { console.error(e); }
    };

    const scrollToBottom = () => {
        messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
    };

    const handleSend = () => {
        if (!text.trim() || !socket) return;

        // Optimistic UI could be added here
        socket.emit('sendMessage', {
            matchId,
            senderId: currentUser.id,
            text,
        });
        setText('');
    };

    return (
        <div className="max-w-2xl mx-auto flex flex-col h-[calc(100vh-100px)] border rounded-lg bg-card">
            <div className="flex-1 overflow-y-auto p-4 space-y-4">
                {messages.map((msg) => {
                    const isMe = msg.senderId === currentUser?.id;
                    return (
                        <div key={msg.id} className={`flex ${isMe ? 'justify-end' : 'justify-start'}`}>
                            <div className={`p-3 rounded-lg max-w-xs break-words ${isMe ? 'bg-primary text-primary-foreground' : 'bg-muted'}`}>
                                {msg.text}
                            </div>
                        </div>
                    );
                })}
                <div ref={messagesEndRef} />
            </div>
            <div className="p-4 border-t flex gap-2 bg-background">
                <Input
                    value={text}
                    onChange={(e) => setText(e.target.value)}
                    onKeyDown={(e) => e.key === 'Enter' && handleSend()}
                    placeholder="Type a message..."
                />
                <Button onClick={handleSend}>Send</Button>
            </div>
        </div>
    );
}
