'use client';
import dynamic from 'next/dynamic';
import AdminGuard from '@/components/AdminGuard.jsx';

const Page = dynamic(() => import('@/views/PlatformSettingsPage.jsx'), { ssr: false });

export default function AdminPage() {
  return <AdminGuard><Page /></AdminGuard>;
}
