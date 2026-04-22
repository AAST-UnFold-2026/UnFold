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
    <div className="w-full bg-card border border-border rounded-2xl p-6 shadow-sm flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
      <div className="flex-1 min-w-0">
        <h2 className="text-2xl font-bold text-foreground mb-1">
          Welcome Back, {userName} 👋
        </h2>
        <p className="text-sm text-muted-foreground leading-relaxed max-w-lg">
          You&apos;ve completed {progress}% of your sprint goals this week. Keep pushing — you&apos;re
          ranked as <span className="font-semibold text-primary">{rankName}</span> with{' '}
          <span className="font-semibold">{completedTasks}</span> tasks done.
        </p>
      </div>

      <div className="flex flex-wrap items-center gap-2">
        <span className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-semibold bg-warning/10 text-warning border border-warning/20">
          🏆 {rankName}
        </span>
        <span className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-semibold bg-primary/10 text-primary border border-primary/20">
          ✅ {completedTasks} Tasks Done
        </span>
      </div>

      <div className="hidden xl:flex items-center justify-center w-[140px] h-[80px] rounded-xl bg-primary/10 relative overflow-hidden shrink-0">
        <span className="text-[42px] font-black text-primary/20 leading-none select-none">W</span>
        <div className="absolute bottom-1 right-2">
          <svg width="36" height="48" viewBox="0 0 36 48" fill="none">
            <circle cx="18" cy="10" r="7" fill="currentColor" opacity="0.7" className="text-primary" />
            <rect x="12" y="18" width="12" height="16" rx="4" fill="currentColor" opacity="0.5" className="text-primary" />
            <rect x="10" y="34" width="5" height="10" rx="2" fill="currentColor" opacity="0.4" className="text-primary" />
            <rect x="21" y="34" width="5" height="10" rx="2" fill="currentColor" opacity="0.4" className="text-primary" />
          </svg>
        </div>
      </div>
    </div>
  );
}
