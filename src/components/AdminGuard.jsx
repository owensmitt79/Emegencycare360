'use client';
import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';

export default function AdminGuard({ children }) {
  const router = useRouter();
  const [ready, setReady] = useState(false);

  useEffect(() => {
    let active = true;
    (async () => {
      try {
        const raw = localStorage.getItem('adminAuth');
        const parsed = raw ? JSON.parse(raw) : null;
        if (!parsed?.token || parsed?.record?.role !== 'admin') throw new Error('no admin session');
        const res = await fetch('/api/auth/me', {
          headers: { Authorization: `Bearer ${parsed.token}` },
        });
        if (!res.ok) throw new Error('invalid session');
        const data = await res.json();
        if (data?.record?.role !== 'admin') throw new Error('not admin');
        if (active) setReady(true);
      } catch (e) {
        localStorage.removeItem('adminAuth');
        router.replace('/admin/login');
      }
    })();
    return () => { active = false; };
  }, [router]);

  if (!ready) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gray-50 text-gray-500 text-sm">
        Checking admin session…
      </div>
    );
  }
  return children;
}
