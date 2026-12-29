'use client';
import dynamic from 'next/dynamic';
const Page = dynamic(() => import('@/views/AdminForgotPasswordPage.jsx'), { ssr: false });
export default Page;
