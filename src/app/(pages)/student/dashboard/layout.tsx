import React from 'react';
import DashboardTopNav from './_components/DashboardTopNav';
import DashboardSidebar from './_components/DashboardSidebar';

export default function StudentDashboardLayout({
  children,
}: {
  children: React.ReactNode;
}) {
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
        {/* Load Sora + JetBrains Mono from Google Fonts */}
        {/* eslint-disable-next-line @next/next/no-page-custom-font */}
        <link
          rel="stylesheet"
          href="https://fonts.googleapis.com/css2?family=Sora:wght@400;500;600;700;800&family=JetBrains+Mono:wght@400;500;600;700&display=swap"
        />

        {/* Dashboard Top Nav */}
        <DashboardTopNav />

        {/* Body: Sidebar + Content */}
        <div className="flex flex-1 overflow-hidden">
          <DashboardSidebar />
          <main className="flex-1 overflow-y-auto p-6">{children}</main>
        </div>
      </div>
    </>
  );
}
