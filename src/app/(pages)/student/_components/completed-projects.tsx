'use client';

import React from 'react';
import { motion } from 'framer-motion';
import {
  CheckCircle2,
  Hammer,
  ClipboardList,
  PauseCircle,
  ChevronDown,
  FolderOpen,
  type LucideIcon,
} from 'lucide-react';
import type { DashboardProject } from '@/services/dashboard.services';

type Props = {
  projects?: DashboardProject[];
};

type StatusKey = 'completed' | 'in-progress' | 'planning' | 'on-hold';

const STATUS_CONFIG: Record<
  StatusKey,
  { color: string; badgeClass: string; iconClass: string; Icon: LucideIcon; label: string }
> = {
  completed: {
    color: '#10b981',
    badgeClass: 'bg-emerald-500/10 text-emerald-500',
    iconClass: 'bg-emerald-500/10 text-emerald-500',
    Icon: CheckCircle2,
    label: 'Deployed',
  },
  'in-progress': {
    color: 'var(--primary)',
    badgeClass: 'bg-primary/10 text-primary',
    iconClass: 'bg-primary/10 text-primary',
    Icon: Hammer,
    label: 'Building',
  },
  planning: {
    color: '#f59e0b',
    badgeClass: 'bg-amber-500/10 text-amber-500',
    iconClass: 'bg-amber-500/10 text-amber-500',
    Icon: ClipboardList,
    label: 'Planning',
  },
  'on-hold': {
    color: '#ef4444',
    badgeClass: 'bg-red-500/10 text-red-500',
    iconClass: 'bg-red-500/10 text-red-500',
    Icon: PauseCircle,
    label: 'Paused',
  },
};

function configFor(status: string) {
  return STATUS_CONFIG[(status as StatusKey)] ?? STATUS_CONFIG.planning;
}

export default function CompletedProjects({ projects = [] }: Props) {
  const completed = projects.filter((p) => p.status === 'completed');
  const display = (completed.length > 0 ? completed : projects).slice(0, 3);

  if (display.length === 0) {
    return (
      <div>
        <div className="mb-4 flex items-center justify-between">
          <h3 className="text-base font-semibold text-foreground">Projects</h3>
        </div>
        <div className="rounded-2xl border border-dashed border-border bg-card p-10 text-center shadow-sm">
          <div className="mx-auto mb-3 flex h-12 w-12 items-center justify-center rounded-2xl bg-muted">
            <FolderOpen
              className="h-6 w-6 text-muted-foreground"
              strokeWidth={1.75}
            />
          </div>
          <p className="text-sm font-medium text-foreground">No projects yet</p>
          <p className="mt-1 text-xs text-muted-foreground">
            Create your first project to see it here.
          </p>
        </div>
      </div>
    );
  }

  return (
    <div>
      <div className="mb-4 flex items-center justify-between">
        <h3 className="text-base font-semibold text-foreground">
          {completed.length > 0 ? 'Completed Projects' : 'Recent Projects'}
        </h3>
        <button className="inline-flex items-center gap-1 rounded-full bg-muted px-3 py-1 text-xs font-medium text-muted-foreground transition-colors hover:bg-muted/70">
          All Time
          <ChevronDown className="h-3 w-3" strokeWidth={2.5} />
        </button>
      </div>

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
        {display.map((project, i) => {
          const cfg = configFor(project.status);
          return (
            <motion.div
              key={project._id}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{
                duration: 0.4,
                delay: 0.06 * i,
                ease: [0.22, 1, 0.36, 1],
              }}
              whileHover={{ y: -2 }}
              className="group relative overflow-hidden rounded-[24px] border border-border bg-card/40 p-6 shadow-sm backdrop-blur-md transition-all duration-300 hover:border-primary/20 hover:shadow-xl"
            >
              <div
                aria-hidden
                className="pointer-events-none absolute -right-8 -top-8 h-24 w-24 rounded-full opacity-0 blur-2xl transition-opacity duration-500 group-hover:opacity-100"
                style={{ backgroundColor: `color-mix(in srgb, ${cfg.color} 18%, transparent)` }}
              />

              <div className="relative">
                <div className="mb-3 flex items-center justify-between">
                  <div
                    className={`flex h-10 w-10 items-center justify-center rounded-xl ${cfg.iconClass}`}
                  >
                    <cfg.Icon className="h-5 w-5" strokeWidth={2.25} />
                  </div>
                  <span
                    className={`rounded-full px-2.5 py-1 text-[10px] font-semibold ${cfg.badgeClass}`}
                  >
                    {cfg.label}
                  </span>
                </div>

                <h4 className="mb-0.5 truncate text-[15px] font-bold tracking-tight text-foreground">
                  {project.title}
                </h4>
                <p className="mb-4 truncate text-[11px] font-bold uppercase tracking-wider text-muted-foreground/60">
                  {project.topTechnology || project.tags?.[0] || project.status}
                </p>

                <div className="flex items-center gap-3">
                  <div className="h-1.5 w-full overflow-hidden rounded-full bg-muted/40">
                    <motion.div
                      className="h-full rounded-full shadow-[0_0_8px_-1px_rgba(0,0,0,0.1)]"
                      initial={{ width: 0 }}
                      animate={{ width: `${project.progress}%` }}
                      transition={{
                        duration: 1,
                        delay: 0.2 + 0.06 * i,
                        ease: [0.34, 1.56, 0.64, 1],
                      }}
                      style={{ backgroundColor: cfg.color }}
                    />
                  </div>
                  <span className="shrink-0 text-xs font-bold tabular-nums text-foreground/80">
                    {project.progress}%
                  </span>
                </div>
              </div>
            </motion.div>
          );
        })}
      </div>
    </div>
  );
}
