"use client";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { useRouter } from "next/navigation";
import { useAuthStore } from "@/store/auth";
import axios from "axios";
import { API_URL } from '@/lib/config';

export default function Home() {
  const router = useRouter();
  const setAuth = useAuthStore((state) => state.setAuth);

  const handleDevLogin = async () => {
    try {
      const res = await axios.post(`${API_URL}/auth/login`, {
        email: 'alice@example.com',
        password: 'password123'
      });
      const token = res.data.access_token;
      const userRes = await axios.get(`${API_URL}/user/me`, {
        headers: { Authorization: `Bearer ${token}` }
      });
      setAuth(token, userRes.data);
      router.push('/app');
    } catch (err: any) {
      console.error("Dev login failed", err);
      const msg = err.response?.data?.message || err.message || "Unknown error";
      alert(`Dev login failed: ${msg}`);
    }
  };

  return (
    <div className="flex min-h-screen flex-col">
      <header className="px-4 lg:px-6 h-14 flex items-center border-b">
        <Link className="flex items-center justify-center font-bold text-xl" href="#">
          Make It Happen
        </Link>
        <nav className="ml-auto flex gap-4 sm:gap-6">
          <Link className="text-sm font-medium hover:underline underline-offset-4 flex items-center" href="/auth/login">
            Login
          </Link>
          <Link className="text-sm font-medium hover:underline underline-offset-4 flex items-center" href="/auth/register">
            Register
          </Link>
        </nav>
      </header>
      <main className="flex-1">
        <section className="w-full py-12 md:py-24 lg:py-32 xl:py-48 flex items-center justify-center bg-muted/50">
          <div className="container px-4 md:px-6">
            <div className="flex flex-col items-center space-y-4 text-center">
              <div className="space-y-2">
                <h1 className="text-3xl font-bold tracking-tighter sm:text-4xl md:text-5xl lg:text-6xl/none">
                  Find Your Mutual Crush <span className="text-primary">❤️</span>
                </h1>
                <p className="mx-auto max-w-[700px] text-gray-500 md:text-xl dark:text-gray-400">
                  Connect anonymously. Match only when the feeling is mutual. Chat instantly.
                </p>
              </div>
              <div className="space-x-4">
                <Button size="lg" onClick={handleDevLogin} className="bg-green-600 hover:bg-green-700">
                  ⚡ Quick Login as Alice
                </Button>
                <Link href="/auth/register">
                  <Button variant="outline" size="lg">Get Started</Button>
                </Link>
              </div>
            </div>
          </div>
        </section>
      </main>
      <footer className="flex flex-col gap-2 sm:flex-row py-6 w-full shrink-0 items-center px-4 md:px-6 border-t">
        <p className="text-xs text-gray-500 dark:text-gray-400">© 2024 Make It Happen. All rights reserved.</p>
        <nav className="sm:ml-auto flex gap-4 sm:gap-6">
          <Link className="text-xs hover:underline underline-offset-4" href="#">
            Terms of Service
          </Link>
          <Link className="text-xs hover:underline underline-offset-4" href="#">
            Privacy
          </Link>
        </nav>
      </footer>
    </div>
  );
}
