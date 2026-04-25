'use client';

import React, { useEffect, useRef, useState } from 'react';
import { motion, useInView, useMotionValue, useSpring, useTransform } from 'framer-motion';
import { ArrowUpRight, CheckCircle2, FolderKanban, Award, type LucideIcon } from 'lucide-react';
import { playTick, playClick } from '@/utils/audio';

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

function CountUp({ to }: { to: number }) {
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true, margin: '0px 0px -10% 0px' });
  const mv = useMotionValue(0);
  const spring = useSpring(mv, { stiffness: 90, damping: 20 });
  const rounded = useTransform(spring, (v) => Math.round(v).toString());
  const [text, setText] = useState('0');

  useEffect(() => {
    if (inView) mv.set(to);
  }, [inView, to, mv]);

  useEffect(() => rounded.on('change', setText), [rounded]);

  return <span ref={ref}>{text}</span>;
}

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
          transition={{ duration: 0.4, delay: 0.05 * i, ease: [0.22, 1, 0.36, 1] }}
          whileHover={{ y: -2 }}
          onMouseEnter={() => playTick()}
          className="group relative flex flex-col gap-4 overflow-hidden rounded-[24px] border border-border bg-card/40 p-6 shadow-sm backdrop-blur-sm transition-all duration-300 hover:border-primary/30 hover:shadow-xl hover:shadow-primary/5"
        >
          {/* ── Dynamic Glow ── */}
          <div
            aria-hidden
            className={`pointer-events-none absolute -right-8 -top-8 h-32 w-32 rounded-full opacity-0 blur-3xl transition-opacity duration-500 group-hover:opacity-20 ${stat.iconBg.replace('bg-', 'bg-')}`}
          />

          <div
            className={`flex h-10 w-10 items-center justify-center rounded-xl ${stat.iconBg}`}
          >
            <stat.Icon
              className={`h-5 w-5 ${stat.iconColor}`}
              strokeWidth={2.25}
            />
          </div>

          <div>
            <p className="text-2xl font-bold tabular-nums text-foreground">
              <CountUp to={stat.value} />
            </p>
            <p className="mt-0.5 text-xs text-muted-foreground">{stat.label}</p>
          </div>

          <button 
            onClick={() => playClick()}
            className="group/btn mt-auto flex items-center gap-1.5 text-[11px] font-bold uppercase tracking-wider text-muted-foreground/60 transition-colors hover:text-primary"
          >
            Explore Analytics
            <ArrowUpRight
              size={14}
              className="transition-transform duration-300 group-hover/btn:translate-x-0.5 group-hover/btn:-translate-y-0.5"
            />
          </button>
        </motion.div>
      ))}
    </div>
  );
}
