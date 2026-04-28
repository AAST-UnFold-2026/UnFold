'use client';

import Link from 'next/link';
import { motion } from 'framer-motion';
import Odometer from '@/components/common/odometer';
import { ArrowUpRight, Trophy, TrendingUp, TrendingDown, Minus } from '@/lib/icons';
import { cn } from '@/lib/utils';
import type { LeaderboardMe } from '@/interfaces/leaderboard';

type Props = {
  me: LeaderboardMe | null;
};

function DeltaPill({ delta }: { delta?: number }) {
  if (delta === undefined) return null;
  if (delta === 0) {
    return (
      <span className="inline-flex items-center gap-1 text-muted-foreground/70">
        <Minus size={12} strokeWidth={2.5} />
        <span className="text-xs font-semibold tabular-nums">no change</span>
      </span>
    );
  }
  const up = delta > 0;
  return (
    <span
      className={cn(
        'inline-flex items-center gap-1',
        up ? 'text-success' : 'text-destructive',
      )}
    >
      {up ? (
        <TrendingUp size={12} strokeWidth={2.5} />
      ) : (
        <TrendingDown size={12} strokeWidth={2.5} />
      )}
      <span className="text-xs font-semibold tabular-nums">
        {Math.abs(delta)} this week
      </span>
    </span>
  );
}

export default function RankContextCard({ me }: Props) {
  if (!me) {
    return (
      <motion.div
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
        className="flex flex-col gap-3 rounded-2xl border border-dashed border-border bg-card/40 p-6 shadow-sm backdrop-blur-md"
      >
        <div className="flex items-center gap-2">
          <Trophy size={16} className="text-muted-foreground/60" strokeWidth={2.25} />
          <span className="text-[10px] font-black uppercase tracking-[0.4em] text-muted-foreground/60">
            Leaderboard
          </span>
        </div>
        <p className="text-sm text-muted-foreground">
          Complete your first task to enter the rankings.
        </p>
      </motion.div>
    );
  }

  return (
    <motion.div
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
      className="group relative flex flex-col gap-4 overflow-hidden rounded-2xl border border-border bg-card p-6 shadow-elevated transition-all duration-normal hover:border-primary/40 hover:shadow-floating"
    >
      <div
        aria-hidden
        className="pointer-events-none absolute -right-10 -top-10 h-40 w-40 rounded-full bg-primary/10 opacity-0 blur-3xl transition-opacity duration-normal group-hover:opacity-60"
      />

      <div className="flex items-center justify-between">
        <div className="flex items-center gap-2">
          <Trophy size={16} className="text-primary" strokeWidth={2.25} />
          <span className="text-[10px] font-black uppercase tracking-[0.4em] text-muted-foreground/60">
            Your Rank
          </span>
        </div>
        <DeltaPill delta={me.delta} />
      </div>

      <div>
        <p className="font-display text-3xl font-black tracking-[-0.03em] tabular-nums text-foreground sm:text-4xl">
          #<Odometer value={me.rank} /> <span className="text-muted-foreground/40">/</span>{' '}
          <span className="text-2xl text-muted-foreground/70 sm:text-3xl">
            {me.total.toLocaleString()}
          </span>
        </p>
        <p className="mt-1 text-sm font-semibold text-primary tabular-nums">
          Top {me.percentile}%
        </p>
      </div>

      <Link
        href="/student/leaderboard"
        className="mt-auto inline-flex items-center gap-1.5 self-start text-[10px] font-black uppercase tracking-[0.4em] text-muted-foreground/60 transition-colors hover:text-primary"
      >
        View leaderboard
        <ArrowUpRight
          size={14}
          className="transition-transform duration-normal group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
        />
      </Link>
    </motion.div>
  );
}
