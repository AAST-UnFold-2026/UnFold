'use client';

import { useEffect, useRef } from 'react';
import { motion } from 'framer-motion';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Badge } from '@/components/ui/badge';
import { TrendingDown, TrendingUp, Minus } from '@/lib/icons';
import { cn } from '@/lib/utils';
import type { LeaderboardEntry } from '@/interfaces/leaderboard';

type Props = {
  entries: LeaderboardEntry[];
  meId?: string;
};

const initials = (e: LeaderboardEntry) =>
  `${e.firstName[0] ?? ''}${e.lastName[0] ?? ''}`.toUpperCase();

function DeltaCell({ delta }: { delta?: number }) {
  if (delta === undefined) return <span className="text-muted-foreground/40">—</span>;
  if (delta === 0) {
    return (
      <span className="inline-flex items-center gap-1 text-muted-foreground/60">
        <Minus size={12} strokeWidth={2.5} />
        <span className="text-xs font-semibold tabular-nums">0</span>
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
      <span className="text-xs font-semibold tabular-nums">{Math.abs(delta)}</span>
    </span>
  );
}

export default function LeaderboardTable({ entries, meId }: Props) {
  const meRowRef = useRef<HTMLTableRowElement | null>(null);

  useEffect(() => {
    if (!meId || !meRowRef.current) return;
    const t = setTimeout(() => {
      meRowRef.current?.scrollIntoView({ behavior: 'smooth', block: 'center' });
    }, 600);
    return () => clearTimeout(t);
  }, [meId]);

  if (entries.length === 0) return null;

  return (
    <motion.div
      initial={{ opacity: 0, y: 16 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6, delay: 0.2, ease: [0.16, 1, 0.3, 1] }}
      className="overflow-hidden rounded-2xl border border-border bg-card/50 shadow-sm backdrop-blur-md"
    >
      <table className="w-full">
        <thead>
          <tr className="border-b border-border bg-background/40">
            <th className="w-16 px-4 py-3 text-left text-[10px] font-black uppercase tracking-[0.4em] text-muted-foreground/60">
              Rank
            </th>
            <th className="px-4 py-3 text-left text-[10px] font-black uppercase tracking-[0.4em] text-muted-foreground/60">
              Student
            </th>
            <th className="hidden px-4 py-3 text-left text-[10px] font-black uppercase tracking-[0.4em] text-muted-foreground/60 md:table-cell">
              Tier
            </th>
            <th className="px-4 py-3 text-right text-[10px] font-black uppercase tracking-[0.4em] text-muted-foreground/60">
              Tasks
            </th>
            <th className="hidden w-20 px-4 py-3 text-right text-[10px] font-black uppercase tracking-[0.4em] text-muted-foreground/60 sm:table-cell">
              Δ Wk
            </th>
          </tr>
        </thead>
        <tbody>
          {entries.map((entry) => {
            const isMe = entry.id === meId;
            return (
              <tr
                key={entry.id}
                ref={isMe ? meRowRef : null}
                data-me={isMe || undefined}
                className={cn(
                  'group h-14 border-b border-border/60 transition-colors duration-fast last:border-b-0',
                  isMe
                    ? 'bg-primary/[0.06] border-l-2 border-l-primary'
                    : 'hover:bg-muted/30',
                )}
              >
                <td className="px-4 py-3">
                  <span
                    className={cn(
                      'font-display text-base font-black tabular-nums',
                      isMe ? 'text-primary' : 'text-foreground/80',
                    )}
                  >
                    {entry.rank}
                  </span>
                </td>
                <td className="px-4 py-3">
                  <div className="flex items-center gap-3">
                    <Avatar size="sm">
                      <AvatarImage
                        src={entry.avatarUrl}
                        alt={`${entry.firstName} ${entry.lastName}`}
                      />
                      <AvatarFallback className="bg-primary/10 text-primary text-[10px] font-bold">
                        {initials(entry)}
                      </AvatarFallback>
                    </Avatar>
                    <div className="min-w-0">
                      <p className="truncate text-sm font-semibold text-foreground">
                        {entry.firstName} {entry.lastName}
                        {isMe && (
                          <span className="ml-2 text-[10px] font-black uppercase tracking-[0.3em] text-primary">
                            You
                          </span>
                        )}
                      </p>
                      {entry.title && (
                        <p className="truncate text-[11px] text-muted-foreground">
                          {entry.title}
                        </p>
                      )}
                    </div>
                  </div>
                </td>
                <td className="hidden px-4 py-3 md:table-cell">
                  <Badge variant="accent">{entry.tierName}</Badge>
                </td>
                <td className="px-4 py-3 text-right">
                  <span className="text-sm font-semibold tabular-nums text-foreground">
                    {entry.completedTasks}
                  </span>
                </td>
                <td className="hidden px-4 py-3 text-right sm:table-cell">
                  <DeltaCell delta={entry.delta} />
                </td>
              </tr>
            );
          })}
        </tbody>
      </table>
    </motion.div>
  );
}
