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
      transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
      className="relative w-full overflow-hidden rounded-[24px] border border-border bg-card/50 p-6 shadow-sm backdrop-blur-md"
    >
      {/* ── Animated Background Layers ── */}
      <div className="absolute inset-0 pointer-events-none">
        {/* Primary Mesh */}
        <div 
          className="absolute inset-0 opacity-[0.2] dark:opacity-[0.15] transition-opacity duration-1000"
          style={{
            background: `
              radial-gradient(at 0% 0%, var(--primary) 0, transparent 50%),
              radial-gradient(at 100% 0%, #8b5cf6 0, transparent 50%),
              radial-gradient(at 100% 100%, #ec4899 0, transparent 50%),
              radial-gradient(at 0% 100%, #3b82f6 0, transparent 50%)
            `,
            filter: 'blur(80px)',
          }}
        />
        {/* Subtle Grid overlay */}
        <div className="absolute inset-0 bg-[linear-gradient(to_right,#8080800a_1px,transparent_1px),linear-gradient(to_bottom,#8080800a_1px,transparent_1px)] bg-[size:14px_24px]" />
      </div>

      <div className="relative flex flex-col items-start justify-between gap-5 md:flex-row md:items-center">
        <div className="min-w-0 flex-1">
          <div className="mb-1 flex items-center gap-2">
            <Sparkles className="h-4 w-4 text-primary" strokeWidth={2.25} />
            <span className="text-xs font-medium uppercase tracking-wider text-muted-foreground">
              Dashboard
            </span>
          </div>
          <h2 className="mb-2 text-3xl font-bold tracking-tight text-foreground sm:text-4xl">
            Welcome back, {userName}
          </h2>
          <p className="max-w-xl text-[15px] font-medium leading-relaxed text-muted-foreground/90">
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

        <div className="hidden shrink-0 lg:block">
          <div className="relative flex h-[100px] w-[180px] items-center justify-center overflow-hidden rounded-2xl border border-primary/10 bg-primary/5 backdrop-blur-sm">
            <svg
              aria-hidden
              className="absolute inset-0 h-full w-full opacity-30"
              viewBox="0 0 160 96"
              fill="none"
              preserveAspectRatio="none"
            >
              <defs>
                <linearGradient id="wb-grad" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stopColor="var(--primary)" stopOpacity="0.4" />
                  <stop offset="100%" stopColor="var(--primary)" stopOpacity="0" />
                </linearGradient>
              </defs>
              <path
                d="M0 80 Q20 60 40 70 T80 40 T120 50 T160 20 L160 96 L0 96 Z"
                fill="url(#wb-grad)"
              />
              <path
                d="M0 80 Q20 60 40 70 T80 40 T120 50 T160 20"
                stroke="var(--primary)"
                strokeOpacity="0.6"
                strokeWidth="2"
                fill="none"
              />
            </svg>
            <div className="relative flex flex-col items-center">
              <span className="text-[32px] font-bold tracking-tighter text-primary tabular-nums">
                {progress}%
              </span>
              <span className="text-[10px] font-bold uppercase tracking-[0.15em] text-primary/60">
                Weekly Sprint
              </span>
            </div>
          </div>
        </div>
      </div>
    </motion.div>
  );
}
