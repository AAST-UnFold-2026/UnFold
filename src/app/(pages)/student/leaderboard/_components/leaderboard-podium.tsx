'use client';

import { motion } from 'framer-motion';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Badge } from '@/components/ui/badge';
import { Card } from '@/components/ui/card';
import { Crown, Medal } from '@/lib/icons';
import { cn } from '@/lib/utils';
import type { LeaderboardEntry } from '@/interfaces/leaderboard';

type Props = {
  entries: LeaderboardEntry[];
};

const initials = (e: LeaderboardEntry) =>
  `${e.firstName[0] ?? ''}${e.lastName[0] ?? ''}`.toUpperCase();

const PODIUM_ORDER: { rank: 1 | 2 | 3; column: number }[] = [
  { rank: 2, column: 1 },
  { rank: 1, column: 2 },
  { rank: 3, column: 3 },
];

export default function LeaderboardPodium({ entries }: Props) {
  const top3 = entries.slice(0, 3);
  if (top3.length === 0) return null;

  return (
    <div className="grid grid-cols-1 gap-4 md:grid-cols-3 md:items-end md:gap-6">
      {PODIUM_ORDER.map(({ rank }, i) => {
        const entry = top3[rank - 1];
        if (!entry) return null;
        const isFirst = rank === 1;

        return (
          <motion.div
            key={entry.id}
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{
              duration: 0.6,
              delay: i * 0.08,
              ease: [0.16, 1, 0.3, 1],
            }}
            className={cn(
              'order-1',
              isFirst && 'md:order-2',
              rank === 2 && 'md:order-1',
              rank === 3 && 'md:order-3',
            )}
          >
            <Card
              variant={isFirst ? 'glow' : 'interactive'}
              className={cn(
                'relative items-center gap-4 overflow-hidden p-6 text-center',
                isFirst ? 'md:py-8' : 'md:py-6',
              )}
            >
              {isFirst && (
                <div
                  aria-hidden
                  className="pointer-events-none absolute -top-12 left-1/2 h-40 w-40 -translate-x-1/2 rounded-full bg-accent/30 opacity-50 blur-3xl"
                />
              )}

              <div className="relative flex flex-col items-center gap-3">
                <div className="relative">
                  <Avatar
                    size="lg"
                    className={cn(
                      'ring-2 ring-offset-2 ring-offset-card',
                      isFirst
                        ? 'size-20 ring-accent'
                        : 'size-16 ring-border',
                    )}
                  >
                    <AvatarImage src={entry.avatarUrl} alt={`${entry.firstName} ${entry.lastName}`} />
                    <AvatarFallback className="bg-primary/10 text-primary font-bold">
                      {initials(entry)}
                    </AvatarFallback>
                  </Avatar>
                  {isFirst && (
                    <Crown
                      size={20}
                      className="absolute -top-3 left-1/2 -translate-x-1/2 text-accent"
                      strokeWidth={2.5}
                    />
                  )}
                  {!isFirst && (
                    <div className="absolute -bottom-2 -right-2 flex h-7 w-7 items-center justify-center rounded-full border border-border bg-card shadow-elevated">
                      <Medal size={14} className="text-muted-foreground" strokeWidth={2.5} />
                    </div>
                  )}
                </div>

                <span
                  className={cn(
                    'font-display font-black tracking-[-0.04em] tabular-nums',
                    isFirst ? 'text-6xl text-accent' : 'text-4xl text-foreground/80',
                  )}
                >
                  #{rank}
                </span>

                <div className="flex flex-col items-center gap-1">
                  <p className="text-base font-bold tracking-tight text-foreground">
                    {entry.firstName} {entry.lastName}
                  </p>
                  {entry.title && (
                    <p className="text-xs font-medium text-muted-foreground">
                      {entry.title}
                    </p>
                  )}
                </div>

                <div className="mt-1 flex items-center gap-2">
                  <Badge variant="accent">{entry.tierName}</Badge>
                  <span className="text-[10px] font-black uppercase tracking-[0.2em] text-muted-foreground/60 tabular-nums">
                    {entry.completedTasks} tasks
                  </span>
                </div>
              </div>
            </Card>
          </motion.div>
        );
      })}
    </div>
  );
}
