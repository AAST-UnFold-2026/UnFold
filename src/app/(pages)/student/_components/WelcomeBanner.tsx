'use client';

import React from 'react';

type Props = {
  userName?: string;
  rankName?: string;
  completedTasks?: number;
  progress?: number;
};

export default function WelcomeBanner({
  userName = 'Student',
  rankName = 'Newcomer',
  completedTasks = 0,
  progress = 0,
}: Props) {
  return (
    <div className="w-full bg-white border border-[#e5e7eb] rounded-2xl p-6 shadow-sm flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
      {/* Left — Text */}
      <div className="flex-1 min-w-0">
        <h2
          className="text-2xl font-bold text-[#111827] mb-1"
          style={{ fontFamily: 'Sora, sans-serif' }}
        >
          Welcome Back, {userName} 👋
        </h2>
        <p className="text-sm text-[#6b7280] leading-relaxed max-w-lg">
          You&apos;ve completed {progress}% of your sprint goals this week. Keep pushing — you&apos;re
          ranked as <span className="font-semibold text-[#7c3aed]">{rankName}</span> with{' '}
          <span className="font-semibold">{completedTasks}</span> tasks done.
        </p>
      </div>

      {/* Center — Badges */}
      <div className="flex flex-wrap items-center gap-2">
        <span className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-semibold bg-[#fef3c7] text-[#92400e] border border-[#fcd34d]/40">
          🏆 {rankName}
        </span>
        <span className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-semibold bg-[#dbeafe] text-[#1e40af] border border-[#93c5fd]/40">
          ✅ {completedTasks} Tasks Done
        </span>
      </div>

      {/* Right — Welcome Illustration */}
      <div className="hidden xl:flex items-center justify-center w-[140px] h-[80px] rounded-xl bg-[#ede9fe] relative overflow-hidden flex-shrink-0">
        <span
          className="text-[42px] font-black text-[#c4b5fd]/60 leading-none select-none"
          style={{ fontFamily: 'Sora, sans-serif' }}
        >
          W
        </span>
        <div className="absolute bottom-1 right-2">
          <svg width="36" height="48" viewBox="0 0 36 48" fill="none">
            <circle cx="18" cy="10" r="7" fill="#7c3aed" opacity="0.7" />
            <rect x="12" y="18" width="12" height="16" rx="4" fill="#7c3aed" opacity="0.5" />
            <rect x="10" y="34" width="5" height="10" rx="2" fill="#7c3aed" opacity="0.4" />
            <rect x="21" y="34" width="5" height="10" rx="2" fill="#7c3aed" opacity="0.4" />
          </svg>
        </div>
      </div>
    </div>
  );
}
