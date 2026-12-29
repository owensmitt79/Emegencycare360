'use client';
import dynamic from 'next/dynamic';
const Page = dynamic(() => import('@/views/AdminResetPasswordPage.jsx'), { ssr: false });
export default Page;
