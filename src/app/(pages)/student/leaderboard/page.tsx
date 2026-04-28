'use client';

import { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { ProtectedRoute } from '@/components/layout/protected-route';
import { Sparkles, Trophy } from '@/lib/icons';
import { getLeaderboard } from '@/services/leaderboard.services';
import type { LeaderboardResponse } from '@/interfaces/leaderboard';
import LeaderboardPodium from './_components/leaderboard-podium';
import LeaderboardTable from './_components/leaderboard-table';
import LeaderboardYouAnchor from './_components/leaderboard-you-anchor';

function LeaderboardSkeleton() {
  return (
    <div className="mx-auto max-w-[1100px] space-y-10 px-4 py-8 md:px-6 lg:px-10 lg:py-12">
      <div className="h-24 animate-pulse rounded-2xl border border-border bg-card/40" />
      <div className="grid grid-cols-1 gap-4 md:grid-cols-3 md:items-end md:gap-6">
        {[0, 1, 2].map((i) => (
          <div
            key={i}
            className="h-64 animate-pulse rounded-xl border border-border bg-card/40"
          />
        ))}
      </div>
      <div className="h-[600px] animate-pulse rounded-2xl border border-border bg-card/40" />
    </div>
  );
}

export default function LeaderboardPage() {
  const [data, setData] = useState<LeaderboardResponse | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    getLeaderboard(50)
      .then(setData)
      .catch(() => {})
      .finally(() => setLoading(false));
  }, []);

  if (loading || !data) {
    return (
      <ProtectedRoute requiredRoles={['student']}>
        <LeaderboardSkeleton />
      </ProtectedRoute>
    );
  }

  const tableEntries = data.entries.slice(3);
  const meId = data.entries.find((e) => e.id === 'me')?.id;

  return (
    <ProtectedRoute requiredRoles={['student']}>
      <div className="mx-auto max-w-[1100px] space-y-10 px-4 py-8 md:px-6 lg:px-10 lg:py-12">
        <motion.header
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
          className="flex flex-col items-start gap-4 md:flex-row md:items-end md:justify-between"
        >
          <div className="min-w-0">
            <div className="mb-2 flex items-center gap-2">
              <Sparkles className="h-4 w-4 text-primary" strokeWidth={2.25} />
              <span className="text-[10px] font-black uppercase tracking-[0.4em] text-muted-foreground/60">
                Global Standing
              </span>
            </div>
            <h1 className="font-display text-4xl font-black tracking-[-0.03em] text-foreground sm:text-5xl">
              Leaderboard
            </h1>
            <p className="mt-2 max-w-xl text-sm text-muted-foreground">
              Top performers ranked by tier and completed tasks. Climb the ladder
              by shipping real work.
            </p>
          </div>

          {data.me && (
            <div className="flex items-center gap-3 rounded-2xl border border-border bg-card/60 px-5 py-3 shadow-sm backdrop-blur-md">
              <Trophy size={18} className="text-primary" strokeWidth={2.25} />
              <div className="flex flex-col">
                <span className="text-[10px] font-black uppercase tracking-[0.3em] text-muted-foreground/60">
                  Your position
                </span>
                <span className="text-sm font-bold text-foreground tabular-nums">
                  #{data.me.rank} of {data.me.total.toLocaleString()} · Top {data.me.percentile}%
                </span>
              </div>
            </div>
          )}
        </motion.header>

        <LeaderboardPodium entries={data.entries} />

        <LeaderboardTable entries={tableEntries} meId={meId} />

        {data.me && meId && <LeaderboardYouAnchor me={data.me} />}
      </div>
    </ProtectedRoute>
  );
}
