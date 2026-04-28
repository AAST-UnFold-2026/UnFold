'use client';

import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Button } from '@/components/ui/button';
import { ArrowRight } from '@/lib/icons';
import type { LeaderboardMe } from '@/interfaces/leaderboard';

type Props = {
  me: LeaderboardMe;
};

export default function LeaderboardYouAnchor({ me }: Props) {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const meRow = document.querySelector('[data-me="true"]');
    if (!meRow) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        setVisible(!entry.isIntersecting);
      },
      { rootMargin: '-80px 0px -80px 0px', threshold: 0 },
    );

    observer.observe(meRow);
    return () => observer.disconnect();
  }, []);

  const jump = () => {
    const meRow = document.querySelector('[data-me="true"]');
    meRow?.scrollIntoView({ behavior: 'smooth', block: 'center' });
  };

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          initial={{ y: 80, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          exit={{ y: 80, opacity: 0 }}
          transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
          className="fixed bottom-6 left-1/2 z-40 -translate-x-1/2"
        >
          <div className="flex items-center gap-4 rounded-full border border-border bg-background/85 px-5 py-2.5 shadow-floating backdrop-blur-xl">
            <span className="text-[10px] font-black uppercase tracking-[0.3em] text-muted-foreground/60">
              You
            </span>
            <span className="text-sm font-semibold text-foreground tabular-nums">
              Rank #{me.rank}
            </span>
            <span className="h-3 w-px bg-border" aria-hidden />
            <span className="text-sm font-semibold text-primary tabular-nums">
              Top {me.percentile}%
            </span>
            <Button size="xs" onClick={jump} className="ml-1">
              Jump
              <ArrowRight size={12} />
            </Button>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
