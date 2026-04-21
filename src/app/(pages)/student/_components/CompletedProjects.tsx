'use client';

import React from 'react';
import type { DashboardProject } from '@/services/dashboard.services';

type Props = {
  projects?: DashboardProject[];
};

const STATUS_COLORS: Record<string, { color: string; bgTint: string }> = {
  completed: { color: '#22c55e', bgTint: '#f0fdf4' },
  'in-progress': { color: '#0ea5e9', bgTint: '#ecfeff' },
  planning: { color: '#7c3aed', bgTint: '#ede9fe' },
  'on-hold': { color: '#f59e0b', bgTint: '#fffbeb' },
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
          <h3 className="text-base font-semibold text-[#111827]" style={{ fontFamily: 'Sora, sans-serif' }}>
            Projects
          </h3>
        </div>
        <div className="bg-white border border-[#e5e7eb] rounded-2xl p-8 shadow-sm text-center">
          <p className="text-sm text-[#6b7280]">No projects yet. Create your first project to see it here!</p>
        </div>
      </div>
    );
  }

  return (
    <div>
      <div className="flex items-center justify-between mb-4">
        <h3 className="text-base font-semibold text-[#111827]" style={{ fontFamily: 'Sora, sans-serif' }}>
          {completed.length > 0 ? 'Completed Projects' : 'Recent Projects'}
        </h3>
        <button
          className="px-3 py-1 rounded-full bg-[#f3f4f6] text-xs font-medium text-[#6b7280] hover:bg-[#e5e7eb] transition-colors"
          style={{ fontFamily: 'Sora, sans-serif' }}
        >
          All Time ▾
        </button>
      </div>
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        {display.map((project) => {
          const style = STATUS_COLORS[project.status] || STATUS_COLORS.planning;
          const emoji = EMOJI_BY_STATUS[project.status] || '📋';
          return (
            <div
              key={project._id}
              className="bg-white border border-[#e5e7eb] rounded-2xl p-5 shadow-sm hover:shadow-md transition-shadow duration-300"
            >
              <div
                className="w-10 h-10 rounded-xl flex items-center justify-center text-lg mb-3"
                style={{ backgroundColor: style.bgTint }}
              >
                {emoji}
              </div>
              <h4 className="text-sm font-bold text-[#111827] mb-0.5 truncate" style={{ fontFamily: 'Sora, sans-serif' }}>
                {project.title}
              </h4>
              <p className="text-xs text-[#6b7280] mb-3 truncate" style={{ fontFamily: 'Sora, sans-serif' }}>
                {project.topTechnology || project.tags?.[0] || project.status}
              </p>
              <div className="w-full h-1 rounded-full bg-[#f3f4f6] overflow-hidden">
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
