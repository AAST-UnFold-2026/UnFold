'use client';

import React, { useState, useEffect } from 'react';
import DashboardTopNav from './_components/DashboardTopNav';
import DashboardSidebar from './_components/DashboardSidebar';
import { getDashboardData, type DashboardData } from '@/services/dashboard.services';
import { useSession } from 'next-auth/react';

export default function StudentDashboardLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const [data, setData] = useState<DashboardData | null>(null);
  const { data: session } = useSession();

  useEffect(() => {
    getDashboardData().then(setData).catch(() => {});
  }, []);

  const apiUserName = data ? `${data.profile.firstName} ${data.profile.lastName}`.trim() : '';
  const userName = (apiUserName && apiUserName !== 'Student') ? apiUserName : (session?.user?.name || 'Student');
  const avatarUrl = data?.profile.avatarUrl
    ? data.profile.avatarUrl.startsWith('http')
      ? data.profile.avatarUrl
      : `${process.env.NEXT_PUBLIC_BASE_URL?.replace('/api', '') || 'http://localhost:5001'}${data.profile.avatarUrl}`
    : undefined;

  return (
    <>
      <div
        className="min-h-screen flex flex-col"
        style={{
          background: '#f5f5f5',
          fontFamily: 'Sora, sans-serif',
          color: '#111827',
        }}
      >
        <style>{`
          #global-navbar, #global-footer {
            display: none !important;
          }
        `}</style>
        {/* Load Sora + JetBrains Mono from Google Fonts */}
        {/* eslint-disable-next-line @next/next/no-page-custom-font */}
        <link
          rel="stylesheet"
          href="https://fonts.googleapis.com/css2?family=Sora:wght@400;500;600;700;800&family=JetBrains+Mono:wght@400;500;600;700&display=swap"
        />

        {/* Dashboard Top Nav */}
        <DashboardTopNav userName={userName} avatarUrl={avatarUrl} />

        {/* Body: Sidebar + Content */}
        <div className="flex flex-1 overflow-hidden">
          <DashboardSidebar />
          <main className="flex-1 overflow-y-auto p-6">{children}</main>
        </div>
      </div>
    </>
  );
}
