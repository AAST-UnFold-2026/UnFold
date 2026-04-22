'use client';

import React from 'react';
import type { DashboardProject } from '@/services/dashboard.services';

type Props = {
  projects?: DashboardProject[];
};

const STATUS_STYLES: Record<string, { color: string; badgeClass: string }> = {
  completed: { color: 'var(--success)', badgeClass: 'bg-success/10 text-success' },
  'in-progress': { color: 'var(--primary)', badgeClass: 'bg-primary/10 text-primary' },
  planning: { color: 'var(--warning)', badgeClass: 'bg-warning/10 text-warning' },
  'on-hold': { color: 'var(--error)', badgeClass: 'bg-error/10 text-error' },
};

const EMOJI_BY_STATUS: Record<string, string> = {
  completed: '✅',
  'in-progress': '🚧',
  planning: '📋',
  'on-hold': '⏸️',
};

export default function CompletedProjects({ projects = [] }: Props) {
  // Show completed projects first, fall back to all projects, limit to 3
  const completed = projects.filter((p) => p.status === 'completed');
  const display = (completed.length > 0 ? completed : projects).slice(0, 3);

  // Fallback when no projects exist
  if (display.length === 0) {
    return (
      <div>
        <div className="flex items-center justify-between mb-4">
          <h3 className="text-base font-semibold text-foreground">
            Projects
          </h3>
        </div>
        <div className="bg-card border border-border rounded-2xl p-8 shadow-sm text-center">
          <p className="text-sm text-muted-foreground">No projects yet. Create your first project to see it here!</p>
        </div>
      </div>
    );
  }

  return (
    <div>
      <div className="flex items-center justify-between mb-4">
        <h3 className="text-base font-semibold text-foreground">
          {completed.length > 0 ? 'Completed Projects' : 'Recent Projects'}
        </h3>
        <button className="px-3 py-1 rounded-full bg-muted text-xs font-medium text-muted-foreground hover:bg-muted/80 transition-colors">
          All Time ▾
        </button>
      </div>
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        {display.map((project) => {
          const style = STATUS_STYLES[project.status] || STATUS_STYLES.planning;
          const emoji = EMOJI_BY_STATUS[project.status] || '📋';
          return (
            <div
              key={project._id}
              className="bg-card border border-border rounded-2xl p-5 shadow-sm hover:shadow-md transition-shadow duration-300"
            >
              <div
                className={`w-10 h-10 rounded-xl flex items-center justify-center text-lg mb-3 ${style.badgeClass}`}
              >
                {emoji}
              </div>
              <h4 className="text-sm font-bold text-foreground mb-0.5 truncate">
                {project.title}
              </h4>
              <p className="text-xs text-muted-foreground mb-3 truncate">
                {project.topTechnology || project.tags?.[0] || project.status}
              </p>
              <div className="w-full h-1 rounded-full bg-muted overflow-hidden">
                <div
                  className="h-full rounded-full transition-all duration-500"
                  style={{ width: `${project.progress}%`, backgroundColor: style.color }}
                />
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
