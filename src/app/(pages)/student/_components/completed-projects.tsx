'use client';

import React, { useMemo } from 'react';
import Link from 'next/link';
import { ArrowUpRight, FolderOpen } from '@/lib/icons';
import { usePinnedProjects } from '@/lib/hooks/use-pinned-projects';
import type { DashboardProject } from '@/services/dashboard.services';
import ProjectCard from './project-card';

type Props = {
  projects?: DashboardProject[];
};

const DASHBOARD_LIMIT = 3;

function rankProject(p: DashboardProject) {
  if (p.createdAt) return -new Date(p.createdAt).getTime();
  return 0;
}

export default function CompletedProjects({ projects = [] }: Props) {
  const { isPinned, toggle } = usePinnedProjects();

  const display = useMemo(() => {
    if (projects.length === 0) return [];

    const completed = projects.filter((p) => p.status === 'completed');
    const pool = completed.length > 0 ? completed : projects;

    const pinned = pool
      .filter((p) => isPinned(p._id))
      .sort((a, b) => rankProject(a) - rankProject(b));

    const remaining = pool
      .filter((p) => !isPinned(p._id))
      .sort((a, b) => rankProject(a) - rankProject(b));

    return [...pinned, ...remaining].slice(0, DASHBOARD_LIMIT);
  }, [projects, isPinned]);

  const sectionTitle = useMemo(() => {
    const completed = projects.filter((p) => p.status === 'completed');
    return completed.length > 0 ? 'Completed Projects' : 'Recent Projects';
  }, [projects]);

  if (projects.length === 0) {
    return (
      <section>
        <header className="mb-4 flex items-center justify-between">
          <div>
            <p className="text-[10px] font-black uppercase tracking-[0.4em] text-muted-foreground/60">
              Work
            </p>
            <h3 className="mt-1 text-base font-bold tracking-tight text-foreground">
              Projects
            </h3>
          </div>
        </header>
        <div className="rounded-2xl border border-dashed border-border bg-card p-10 text-center shadow-sm">
          <div className="mx-auto mb-3 flex h-12 w-12 items-center justify-center rounded-2xl bg-muted">
            <FolderOpen className="h-6 w-6 text-muted-foreground" strokeWidth={1.75} />
          </div>
          <p className="text-sm font-medium text-foreground">No projects yet</p>
          <p className="mt-1 text-xs text-muted-foreground">
            Create your first project to see it here.
          </p>
        </div>
      </section>
    );
  }

  return (
    <section>
      <header className="mb-4 flex items-end justify-between gap-4">
        <div>
          <p className="text-[10px] font-black uppercase tracking-[0.4em] text-muted-foreground/60">
            Projects
          </p>
          <h3 className="mt-1 text-base font-bold tracking-tight text-foreground">
            {sectionTitle}
          </h3>
        </div>
        <Link
          href="/student/projects"
          className="group/btn inline-flex items-center gap-1.5 rounded-full border border-border bg-background px-3 py-1.5 text-[10px] font-black uppercase tracking-[0.3em] text-muted-foreground transition-colors hover:border-primary/40 hover:text-primary"
        >
          View all
          <ArrowUpRight
            size={12}
            className="transition-transform duration-fast group-hover/btn:translate-x-0.5 group-hover/btn:-translate-y-0.5"
          />
        </Link>
      </header>

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
        {display.map((project, i) => (
          <ProjectCard
            key={project._id}
            project={project}
            index={i}
            isPinned={isPinned(project._id)}
            onTogglePin={toggle}
          />
        ))}
      </div>
    </section>
  );
}
