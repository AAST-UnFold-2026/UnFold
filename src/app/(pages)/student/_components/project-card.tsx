'use client';

import React from 'react';
import { motion } from 'framer-motion';
import {
  CheckCircle2,
  Hammer,
  ClipboardList,
  PauseCircle,
  ExternalLink,
  Github,
  Pin,
  PinOff,
  Trash2,
  type LucideIcon,
} from '@/lib/icons';
import { cn } from '@/lib/utils';
import type { DashboardProject } from '@/services/dashboard.services';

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
    color: 'var(--warning)',
    badgeClass: 'bg-warning/10 text-warning',
    iconClass: 'bg-warning/10 text-warning',
    Icon: ClipboardList,
    label: 'Planning',
  },
  'on-hold': {
    color: 'var(--destructive)',
    badgeClass: 'bg-destructive/10 text-destructive',
    iconClass: 'bg-destructive/10 text-destructive',
    Icon: PauseCircle,
    label: 'Paused',
  },
};

function configFor(status: string) {
  return STATUS_CONFIG[(status as StatusKey)] ?? STATUS_CONFIG.planning;
}

type Props = {
  project: DashboardProject;
  isPinned?: boolean;
  index?: number;
  onTogglePin?: (id: string) => void;
  onDelete?: (id: string) => void;
  showActions?: boolean;
};

export default function ProjectCard({
  project,
  isPinned = false,
  index = 0,
  onTogglePin,
  onDelete,
  showActions = true,
}: Props) {
  const cfg = configFor(project.status);
  const PinIcon = isPinned ? PinOff : Pin;

  return (
    <motion.div
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{
        duration: 0.4,
        delay: 0.06 * index,
        ease: [0.22, 1, 0.36, 1],
      }}
      whileHover={{ y: -2 }}
      className={cn(
        'group relative overflow-hidden rounded-2xl border bg-card/40 p-6 shadow-sm backdrop-blur-md transition-all duration-300 hover:border-primary/30 hover:shadow-floating',
        isPinned ? 'border-primary/30' : 'border-border',
      )}
    >
      <div
        aria-hidden
        className="pointer-events-none absolute -right-8 -top-8 h-24 w-24 rounded-full opacity-0 blur-2xl transition-opacity duration-500 group-hover:opacity-100"
        style={{ backgroundColor: `color-mix(in srgb, ${cfg.color} 18%, transparent)` }}
      />

      {showActions && (onTogglePin || onDelete) && (
        <div className="absolute right-3 top-3 z-10 flex items-center gap-1 opacity-0 transition-opacity duration-fast group-hover:opacity-100 focus-within:opacity-100">
          {onTogglePin && (
            <button
              type="button"
              onClick={(e) => {
                e.preventDefault();
                e.stopPropagation();
                onTogglePin(project._id);
              }}
              aria-label={isPinned ? 'Unpin project' : 'Pin project'}
              aria-pressed={isPinned}
              className={cn(
                'flex h-7 w-7 items-center justify-center rounded-lg border bg-background/80 backdrop-blur-md transition-colors duration-fast outline-none focus-visible:ring-2 focus-visible:ring-primary/50',
                isPinned
                  ? 'border-primary/40 text-primary hover:bg-primary/10'
                  : 'border-border text-muted-foreground hover:text-foreground hover:bg-muted',
              )}
            >
              <PinIcon size={13} strokeWidth={2.25} />
            </button>
          )}
          {onDelete && (
            <button
              type="button"
              onClick={(e) => {
                e.preventDefault();
                e.stopPropagation();
                onDelete(project._id);
              }}
              aria-label="Delete project"
              className="flex h-7 w-7 items-center justify-center rounded-lg border border-border bg-background/80 text-muted-foreground backdrop-blur-md transition-colors duration-fast hover:border-destructive/40 hover:bg-destructive/10 hover:text-destructive outline-none focus-visible:ring-2 focus-visible:ring-destructive/50"
            >
              <Trash2 size={13} strokeWidth={2.25} />
            </button>
          )}
        </div>
      )}

      {isPinned && (
        <span
          aria-hidden
          className="absolute left-3 top-3 z-10 flex h-5 w-5 items-center justify-center rounded-md bg-primary/15 text-primary"
          title="Pinned"
        >
          <Pin size={11} strokeWidth={2.5} />
        </span>
      )}

      <div className="relative pt-2">
        <div className="mb-3 flex items-center justify-between">
          <div className={`flex h-10 w-10 items-center justify-center rounded-xl ${cfg.iconClass}`}>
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
              className="h-full rounded-full"
              initial={{ width: 0 }}
              animate={{ width: `${project.progress}%` }}
              transition={{
                duration: 1,
                delay: 0.2 + 0.06 * index,
                ease: [0.34, 1.56, 0.64, 1],
              }}
              style={{ backgroundColor: cfg.color }}
            />
          </div>
          <span className="shrink-0 text-xs font-bold tabular-nums text-foreground/80">
            {project.progress}%
          </span>
        </div>

        {(project.repoUrl || project.deploymentUrl) && (
          <div className="mt-4 flex items-center gap-2 border-t border-border/60 pt-3">
            {project.repoUrl && (
              <a
                href={project.repoUrl}
                target="_blank"
                rel="noopener noreferrer"
                onClick={(e) => e.stopPropagation()}
                className="inline-flex items-center gap-1.5 text-[10px] font-black uppercase tracking-[0.2em] text-muted-foreground/70 transition-colors hover:text-foreground"
              >
                <Github size={11} strokeWidth={2.25} />
                Repo
              </a>
            )}
            {project.deploymentUrl && (
              <a
                href={project.deploymentUrl}
                target="_blank"
                rel="noopener noreferrer"
                onClick={(e) => e.stopPropagation()}
                className="inline-flex items-center gap-1.5 text-[10px] font-black uppercase tracking-[0.2em] text-muted-foreground/70 transition-colors hover:text-primary"
              >
                <ExternalLink size={11} strokeWidth={2.25} />
                Live
              </a>
            )}
          </div>
        )}
      </div>
    </motion.div>
  );
}
