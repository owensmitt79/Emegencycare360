'use client';
import React, { useState } from 'react';
import Link from 'next/link';
import { toast } from 'sonner';
import { Shield } from 'lucide-react';

export default function AdminForgotPasswordPage() {
  const [email, setEmail] = useState('');
  const [loading, setLoading] = useState(false);
  const [sent, setSent] = useState(false);

  const submit = async (e) => {
    e.preventDefault();
    setLoading(true);
    try {
      const res = await fetch('/api/auth/admin/forgot-password', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email }),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || 'Request failed');
      setSent(true);
      toast.success(data.message);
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
          <h1 className="text-2xl font-extrabold text-gray-900">Reset admin password</h1>
        </div>
        {sent ? (
          <p className="text-gray-600 text-sm">Check the admin email inbox for a reset link. The link expires in 1 hour.</p>
        ) : (
          <form onSubmit={submit} className="space-y-4">
            <p className="text-sm text-gray-500">Enter the admin account email and we will send a reset link.</p>
            <input type="email" required value={email} onChange={(e) => setEmail(e.target.value)}
              placeholder="admin@example.com"
              className="w-full px-4 py-3 rounded-xl bg-gray-50 border border-gray-200 text-sm focus:outline-none focus:border-[#0F5132]" />
            <button type="submit" disabled={loading}
              className="w-full py-3 rounded-xl font-bold text-white text-sm bg-[#0F5132] hover:bg-[#0A3B24] disabled:opacity-70">
              {loading ? 'Sending…' : 'Send reset link'}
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
