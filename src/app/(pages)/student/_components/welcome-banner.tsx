'use client';

import React from 'react';
import { motion } from 'framer-motion';
import { Trophy, CheckCircle2, Sparkles } from 'lucide-react';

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
    <motion.div
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
      className="relative w-full overflow-hidden rounded-2xl border border-border bg-card p-6 shadow-sm"
    >
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 opacity-[0.55]"
        style={{
          background:
            'radial-gradient(800px 220px at 0% 0%, color-mix(in srgb, var(--primary) 14%, transparent), transparent 60%), radial-gradient(600px 200px at 100% 100%, color-mix(in srgb, var(--primary) 10%, transparent), transparent 65%)',
        }}
      />

      <div className="relative flex flex-col items-start justify-between gap-5 md:flex-row md:items-center">
        <div className="min-w-0 flex-1">
          <div className="mb-1 flex items-center gap-2">
            <Sparkles className="h-4 w-4 text-primary" strokeWidth={2.25} />
            <span className="text-xs font-medium uppercase tracking-wider text-muted-foreground">
              Dashboard
            </span>
          </div>
          <h2 className="mb-1.5 text-2xl font-bold leading-tight text-foreground">
            Welcome back, {userName}
          </h2>
          <p className="max-w-lg text-sm leading-relaxed text-muted-foreground">
            You&apos;ve completed{' '}
            <span className="font-semibold text-foreground">{progress}%</span>{' '}
            of your sprint goals this week. Keep pushing — you&apos;re ranked as{' '}
            <span className="font-semibold text-primary">{rankName}</span> with{' '}
            <span className="font-semibold text-foreground">{completedTasks}</span>{' '}
            tasks done.
          </p>

          <div className="mt-4 flex flex-wrap items-center gap-2">
            <motion.span
              whileHover={{ y: -1 }}
              transition={{ type: 'spring', stiffness: 380, damping: 22 }}
              className="inline-flex items-center gap-1.5 rounded-full border border-warning/20 bg-warning/10 px-3 py-1.5 text-xs font-semibold text-warning"
            >
              <Trophy className="h-3.5 w-3.5" strokeWidth={2.25} />
              {rankName}
            </motion.span>
            <motion.span
              whileHover={{ y: -1 }}
              transition={{ type: 'spring', stiffness: 380, damping: 22 }}
              className="inline-flex items-center gap-1.5 rounded-full border border-primary/20 bg-primary/10 px-3 py-1.5 text-xs font-semibold text-primary"
            >
              <CheckCircle2 className="h-3.5 w-3.5" strokeWidth={2.25} />
              {completedTasks} Tasks Done
            </motion.span>
          </div>
        </div>

        <div className="hidden shrink-0 xl:block">
          <div className="relative flex h-[96px] w-[160px] items-center justify-center overflow-hidden rounded-xl border border-primary/15 bg-primary/[0.06]">
            <svg
              aria-hidden
              className="absolute inset-0 h-full w-full"
              viewBox="0 0 160 96"
              fill="none"
            >
              <defs>
                <linearGradient id="wb-grad" x1="0" y1="0" x2="1" y2="1">
                  <stop offset="0%" stopColor="var(--primary)" stopOpacity="0.35" />
                  <stop offset="100%" stopColor="var(--primary)" stopOpacity="0" />
                </linearGradient>
              </defs>
              <path
                d="M0 70 L24 60 L48 66 L72 38 L96 50 L120 28 L144 42 L160 30 L160 96 L0 96 Z"
                fill="url(#wb-grad)"
              />
              <path
                d="M0 70 L24 60 L48 66 L72 38 L96 50 L120 28 L144 42 L160 30"
                stroke="var(--primary)"
                strokeOpacity="0.55"
                strokeWidth="1.5"
                fill="none"
              />
            </svg>
            <div className="relative flex flex-col items-center">
              <span className="text-[28px] font-bold leading-none text-primary">
                {progress}%
              </span>
              <span className="mt-1 text-[10px] font-medium uppercase tracking-wider text-muted-foreground">
                this week
              </span>
            </div>
          </div>
        </div>
      </div>
    </motion.div>
  );
}
