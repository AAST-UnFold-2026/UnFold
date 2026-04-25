'use client';

import React from 'react';
import { motion } from 'framer-motion';
import { ArrowUpRight, CheckCircle2, FolderKanban, Award, type LucideIcon } from 'lucide-react';
import { playTick, playClick } from '@/utils/audio';
import Odometer from '@/components/common/odometer';

type Props = {
  completedTasks?: number;
  totalProjects?: number;
  certCount?: number;
};

type Stat = {
  key: string;
  value: number;
  label: string;
  Icon: LucideIcon;
  iconColor: string;
  iconBg: string;
};

export default function StatCards({
  completedTasks = 0,
  totalProjects = 0,
  certCount = 0,
}: Props) {
  const stats: Stat[] = [
    {
      key: 'tasks',
      value: completedTasks,
      label: 'Tasks Completed',
      Icon: CheckCircle2,
      iconColor: 'text-primary',
      iconBg: 'bg-primary/10',
    },
    {
      key: 'projects',
      value: totalProjects,
      label: 'Total Projects',
      Icon: FolderKanban,
      iconColor: 'text-success',
      iconBg: 'bg-success/10',
    },
    {
      key: 'certs',
      value: certCount,
      label: 'Certifications',
      Icon: Award,
      iconColor: 'text-warning',
      iconBg: 'bg-warning/10',
    },
  ];

  return (
    <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
      {stats.map((stat, i) => (
        <motion.div
          key={stat.key}
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.05 * i, ease: [0.16, 1, 0.3, 1] }}
          whileHover={{ y: -2 }}
          onMouseEnter={() => playTick()}
          className="group relative flex flex-col gap-5 overflow-hidden rounded-2xl border border-border bg-card p-6 shadow-elevated transition-all duration-normal hover:border-primary/40 hover:shadow-floating"
        >
          {/* ── Dynamic Glow ── */}
          <div
            aria-hidden
            className={`pointer-events-none absolute -right-8 -top-8 h-32 w-32 rounded-full opacity-0 blur-3xl transition-opacity duration-normal group-hover:opacity-10 ${stat.iconBg}`}
          />

          <div
            className={`flex h-10 w-10 items-center justify-center rounded-xl ${stat.iconBg} border border-border/50`}
          >
            <stat.Icon
              className={`h-5 w-5 ${stat.iconColor}`}
              strokeWidth={2.25}
            />
          </div>

          <div>
            <p className="font-display text-3xl font-black tabular-nums text-foreground">
              <Odometer value={stat.value} />
            </p>
            <p className="mt-1 text-[10px] font-black uppercase tracking-[0.4em] text-muted-foreground/60">{stat.label}</p>
          </div>

          <button 
            onClick={() => { playClick(); }}
            className="group/btn mt-auto flex items-center gap-1.5 text-[10px] font-black uppercase tracking-[0.4em] text-muted-foreground/40 transition-colors hover:text-primary"
          >
            Explore Analytics
            <ArrowUpRight
              size={14}
              className="transition-transform duration-normal group-hover/btn:translate-x-0.5 group-hover/btn:-translate-y-0.5"
            />
          </button>
        </motion.div>
      ))}
    </div>

  );
}
