'use client';
import React, { useEffect, useState } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { toast } from 'sonner';
import { Shield } from 'lucide-react';

export default function AdminResetPasswordPage() {
  const router = useRouter();
  const [token, setToken] = useState('');
  const [password, setPassword] = useState('');
  const [confirm, setConfirm] = useState('');
  const [loading, setLoading] = useState(false);
  const [done, setDone] = useState(false);

  useEffect(() => {
    const t = new URLSearchParams(window.location.search).get('token') || '';
    setToken(t);
  }, []);

  const submit = async (e) => {
    e.preventDefault();
    if (password.length < 8) return toast.error('Password must be at least 8 characters.');
    if (password !== confirm) return toast.error('Passwords do not match.');
    setLoading(true);
    try {
      const res = await fetch('/api/auth/admin/reset-password', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ token, password }),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || 'Reset failed');
      toast.success(data.message);
      setDone(true);
      setTimeout(() => router.push('/admin/login'), 1500);
    } catch (err) {
      toast.error(err.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-[#0A3B24] px-4">
      <div className="w-full max-w-md bg-white rounded-[24px] shadow-2xl p-8">
        <div className="flex items-center gap-2 mb-6">
          <Shield className="w-6 h-6 text-[#0F5132]" />
          <h1 className="text-2xl font-extrabold text-gray-900">Set a new password</h1>
        </div>
        {done ? (
          <p className="text-gray-600 text-sm">Password updated. Redirecting to admin login…</p>
        ) : !token ? (
          <p className="text-red-600 text-sm">Missing reset token. Please use the link from your email.</p>
        ) : (
          <form onSubmit={submit} className="space-y-4">
            <input type="password" required value={password} onChange={(e) => setPassword(e.target.value)}
              placeholder="New password (min 8 characters)"
              className="w-full px-4 py-3 rounded-xl bg-gray-50 border border-gray-200 text-sm focus:outline-none focus:border-[#0F5132]" />
            <input type="password" required value={confirm} onChange={(e) => setConfirm(e.target.value)}
              placeholder="Confirm new password"
              className="w-full px-4 py-3 rounded-xl bg-gray-50 border border-gray-200 text-sm focus:outline-none focus:border-[#0F5132]" />
            <button type="submit" disabled={loading}
              className="w-full py-3 rounded-xl font-bold text-white text-sm bg-[#0F5132] hover:bg-[#0A3B24] disabled:opacity-70">
              {loading ? 'Saving…' : 'Reset password'}
            </button>
          </form>
        )}
        <div className="mt-6 text-center text-sm">
          <Link href="/admin/login" className="text-[#0F5132] font-bold">Back to admin login</Link>
        </div>
      </div>
    </div>
  );
}
