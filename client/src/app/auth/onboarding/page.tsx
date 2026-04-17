'use client';
import { useState, useRef, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import Image from 'next/image';
import axios from 'axios';
import { useAuthStore } from '@/store/auth';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Camera, Check, Loader2, X } from 'lucide-react';
import imageCompression from 'browser-image-compression';
import { toast } from 'sonner';
import { API_URL } from '@/lib/config';

export default function OnboardingPage() {
    const router = useRouter();
    const token = useAuthStore((state) => state.token);
    const currentUser = useAuthStore((state) => state.user);
    const setAuth = useAuthStore((state) => state.setAuth);

    const [username, setUsername] = useState('');
    const [isUsernameAvailable, setIsUsernameAvailable] = useState<boolean | null>(null);
    const [isCheckingUsername, setIsCheckingUsername] = useState(false);

    const [photoFile, setPhotoFile] = useState<File | null>(null);
    const [photoPreview, setPhotoPreview] = useState<string>('');
    const [isUploading, setIsUploading] = useState(false);

    const fileInputRef = useRef<HTMLInputElement>(null);

    // Initial state from current user
    useEffect(() => {
        if (currentUser?.username) {
            setUsername(currentUser.username);
            // Assume existing username is valid/available if it's their own
            setIsUsernameAvailable(true);
        }
        if (currentUser?.photo) {
            setPhotoPreview(currentUser.photo);
        }
    }, [currentUser]);

    // Username Availability Check (Debounced)
    useEffect(() => {
        const checkUsername = async () => {
            if (username.length < 3) {
                setIsUsernameAvailable(null);
                return;
            }
            if (username === currentUser?.username) {
                setIsUsernameAvailable(true);
                return;
            }

            setIsCheckingUsername(true);
            try {
                const res = await axios.get(`${API_URL}/user/check-username?username=${username}`, {
                    headers: { Authorization: `Bearer ${token}` }
                });
                setIsUsernameAvailable(res.data.available);
            } catch (error) {
                console.error("Check failed", error);
            } finally {
                setIsCheckingUsername(false);
            }
        };

        const timeoutId = setTimeout(checkUsername, 500);
        return () => clearTimeout(timeoutId);
    }, [username, token, currentUser]);

    const handlePhotoSelect = async (e: React.ChangeEvent<HTMLInputElement>) => {
        if (e.target.files && e.target.files[0]) {
            const file = e.target.files[0];

            // Preview immediately
            const objectUrl = URL.createObjectURL(file);
            setPhotoPreview(objectUrl);

            // Compress
            try {
                const options = {
                    maxSizeMB: 1,
                    maxWidthOrHeight: 1024,
                    useWebWorker: true
                };
                const compressedFile = await imageCompression(file, options);
                setPhotoFile(compressedFile);
            } catch (error) {
                console.error("Compression failed", error);
                toast.error("Failed to compress image");
            }
        }
    };

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        if (!isUsernameAvailable) {
            toast.error("Please choose a valid username");
            return;
        }

        setIsUploading(true);
        try {
            let photoUrl = currentUser?.photo || '';

            // 1. Upload Photo if changed
            if (photoFile) {
                const formData = new FormData();
                formData.append('file', photoFile);

                const uploadRes = await axios.post(`${API_URL}/upload/photo`, formData, {
                    headers: {
                        'Content-Type': 'multipart/form-data',
                        Authorization: `Bearer ${token}`
                    }
                });
                photoUrl = API_URL + uploadRes.data.url;
            } else if (!photoPreview) {
                toast.error("Please upload a profile photo");
                setIsUploading(false);
                return;
            }

            // 2. Update Profile
            const updateRes = await axios.patch(`${API_URL}/user/me`, {
                username,
                photo: photoUrl
            }, {
                headers: { Authorization: `Bearer ${token}` }
            });

            // 3. Update Store & Redirect
            setAuth(token!, { ...currentUser, ...updateRes.data });
            toast.success("Welcome aboard!");
            router.push('/app');

        } catch (error: any) {
            console.error("Setup failed", error);
            toast.error(error.response?.data?.message || "Setup failed");
        } finally {
            setIsUploading(false);
        }
    };

    return (
        <div className="min-h-screen flex flex-col items-center justify-center bg-background p-4">
            <div className="w-full max-w-md space-y-8 bg-card p-8 rounded-xl shadow-lg border">
                <div className="text-center space-y-2">
                    <h1 className="text-3xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-primary to-secondary">
                        Make It Yours
                    </h1>
                    <p className="text-muted-foreground">Add a photo and unique username so people can find you.</p>
                </div>

                <form onSubmit={handleSubmit} className="space-y-8">
                    {/* Photo Upload - Instagram Style */}
                    <div className="flex flex-col items-center space-y-4">
                        <div
                            className="relative w-32 h-32 rounded-full cursor-pointer group ring-4 ring-offset-2 ring-muted hover:ring-primary transition-all overflow-hidden bg-muted flex items-center justify-center"
                            onClick={() => fileInputRef.current?.click()}
                        >
                            {photoPreview ? (
                                <img
                                    src={photoPreview}
                                    alt="Preview"
                                    className="w-full h-full object-cover"
                                />
                            ) : (
                                <Camera className="w-12 h-12 text-muted-foreground group-hover:scale-110 transition-transform" />
                            )}

                            {/* Overlay on hover */}
                            <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 flex items-center justify-center transition-opacity">
                                <span className="text-white font-medium text-xs">Change Photo</span>
                            </div>
                        </div>
                        <input
                            type="file"
                            ref={fileInputRef}
                            onChange={handlePhotoSelect}
                            accept="image/*"
                            className="hidden"
                        />
                        <button
                            type="button"
                            onClick={() => fileInputRef.current?.click()}
                            className="text-sm text-primary font-medium hover:underline"
                        >
                            Upload Profile Photo
                        </button>
                    </div>

                    {/* Username Input */}
                    <div className="space-y-2">
                        <label className="text-sm font-medium">Username</label>
                        <div className="relative">
                            <Input
                                value={username}
                                onChange={(e) => {
                                    const val = e.target.value.toLowerCase().replace(/[^a-z0-9_]/g, '');
                                    setUsername(val);
                                }}
                                maxLength={20}
                                placeholder="unique_username"
                                className={`pr-10 ${isUsernameAvailable === false ? 'border-destructive ring-destructive' : ''}`}
                            />
                            <div className="absolute right-3 top-2.5">
                                {isCheckingUsername ? (
                                    <Loader2 className="w-5 h-5 animate-spin text-muted-foreground" />
                                ) : isUsernameAvailable === true ? (
                                    <Check className="w-5 h-5 text-success" />
                                ) : isUsernameAvailable === false ? (
                                    <X className="w-5 h-5 text-destructive" />
                                ) : null}
                            </div>
                        </div>
                        {isUsernameAvailable === false && (
                            <p className="text-xs text-destructive">Username is already taken</p>
                        )}
                        <p className="text-xs text-muted-foreground">Only letters, numbers, and underscores.</p>
                    </div>

                    <Button
                        type="submit"
                        className="w-full h-12 text-lg font-bold shadow-md hover:scale-[1.02] transition-transform"
                        disabled={isUploading || !username || isUsernameAvailable === false || (!photoPreview && !currentUser?.photo)}
                    >
                        {isUploading ? (
                            <><Loader2 className="mr-2 h-5 w-5 animate-spin" /> Saving...</>
                        ) : (
                            "✨ All Set"
                        )}
                    </Button>
                </form>
            </div>
        </div>
    );
}
