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
    color: 'var(--success)',
    badgeClass: 'bg-success/10 text-success',
    iconClass: 'bg-success/10 text-success',
    Icon: CheckCircle2,
    label: 'Completed',
  },
  'in-progress': {
    color: 'var(--primary)',
    badgeClass: 'bg-primary/10 text-primary',
    iconClass: 'bg-primary/10 text-primary',
    Icon: Hammer,
    label: 'In progress',
  },
  planning: {
    color: 'var(--warning)',
    badgeClass: 'bg-warning/10 text-warning',
    iconClass: 'bg-warning/10 text-warning',
    Icon: ClipboardList,
    label: 'Planning',
  },
  'on-hold': {
    color: 'var(--error)',
    badgeClass: 'bg-error/10 text-error',
    iconClass: 'bg-error/10 text-error',
    Icon: PauseCircle,
    label: 'On hold',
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
              className="group relative overflow-hidden rounded-2xl border border-border bg-card p-5 shadow-sm transition-shadow duration-300 hover:shadow-md"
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

                <h4 className="mb-0.5 truncate text-sm font-bold text-foreground">
                  {project.title}
                </h4>
                <p className="mb-3 truncate text-xs text-muted-foreground">
                  {project.topTechnology || project.tags?.[0] || project.status}
                </p>

                <div className="flex items-center gap-2">
                  <div className="h-1.5 w-full overflow-hidden rounded-full bg-muted">
                    <motion.div
                      className="h-full rounded-full"
                      initial={{ width: 0 }}
                      animate={{ width: `${project.progress}%` }}
                      transition={{
                        duration: 0.8,
                        delay: 0.15 + 0.06 * i,
                        ease: 'easeOut',
                      }}
                      style={{ backgroundColor: cfg.color }}
                    />
                  </div>
                  <span className="shrink-0 text-[11px] font-semibold tabular-nums text-muted-foreground">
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
