'use client';

import React, { useState } from 'react';
import {
  LayoutDashboard,
  GitBranch,
  TrendingUp,
  ChevronDown,
  Zap,
  Bug,
  MessageSquare,
  Target,
} from 'lucide-react';

const mainLinks = [
  { icon: LayoutDashboard, label: 'Dashboard', active: true, color: '#7c3aed' },
  { icon: GitBranch, label: 'My Repos', active: false, color: '#3b82f6' },
  {
    icon: TrendingUp,
    label: 'Progress',
    active: false,
    color: '#22c55e',
    expandable: true,
    children: ['Pull Requests', 'Commit Log', 'Test Coverage'],
  },
];

const workspaceLinks = [
  { icon: Zap, label: 'Sprints', color: '#f59e0b' },
  { icon: Bug, label: 'Bug Tracker', color: '#ef4444' },
  { icon: MessageSquare, label: 'Messages', color: '#ec4899' },
  { icon: Target, label: 'Goals', color: '#3b82f6' },
];

export default function DashboardSidebar() {
  const [progressOpen, setProgressOpen] = useState(true);

  return (
    <aside className="hidden lg:flex flex-col w-[220px] min-h-full bg-white border-r border-[#e5e7eb] py-6 px-4">
      {/* Brand */}
      <div className="mb-8">
        <span
          className="text-[#7c3aed] font-bold text-base tracking-tight"
          style={{ fontFamily: 'Sora, sans-serif' }}
        >
          UNFOLD
        </span>
      </div>

      {/* Main Nav */}
      <nav className="flex flex-col gap-1">
        {mainLinks.map((link) => (
          <div key={link.label}>
            <button
              onClick={() => {
                if (link.expandable) setProgressOpen(!progressOpen);
              }}
              className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm font-medium transition-all duration-200 ${
                link.active
                  ? 'bg-[#7c3aed] text-white shadow-sm'
                  : 'text-[#374151] hover:bg-[#f3f4f6]'
              }`}
              style={{ fontFamily: 'Sora, sans-serif' }}
            >
              {!link.active && (
                <span
                  className="w-2 h-2 rounded-full flex-shrink-0"
                  style={{ backgroundColor: link.color }}
                />
              )}
              {link.active && (
                <link.icon size={16} className="flex-shrink-0" />
              )}
              <span className="flex-1 text-left">{link.label}</span>
              {link.expandable && (
                <ChevronDown
                  size={14}
                  className={`transition-transform duration-200 ${
                    progressOpen ? 'rotate-180' : ''
                  } ${link.active ? 'text-white' : 'text-[#9ca3af]'}`}
                />
              )}
            </button>

            {/* Children (sub-links) */}
            {link.expandable && progressOpen && link.children && (
              <div className="ml-8 mt-1 flex flex-col gap-0.5">
                {link.children.map((child) => (
                  <button
                    key={child}
                    className="text-left text-xs text-[#9ca3af] hover:text-[#6b7280] py-1.5 px-2 rounded-lg hover:bg-[#f9fafb] transition-colors"
                    style={{ fontFamily: 'Sora, sans-serif' }}
                  >
                    {child}
                  </button>
                ))}
              </div>
            )}
          </div>
        ))}
      </nav>

      {/* Divider + Workspace */}
      <div className="mt-6 mb-3">
        <span
          className="text-[10px] font-semibold uppercase tracking-[0.15em] text-[#9ca3af]"
          style={{ fontFamily: "'JetBrains Mono', monospace" }}
        >
          WORKSPACE
        </span>
      </div>

      <nav className="flex flex-col gap-1">
        {workspaceLinks.map((link) => (
          <button
            key={link.label}
            className="w-full flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm font-medium text-[#374151] hover:bg-[#f3f4f6] transition-all duration-200"
            style={{ fontFamily: 'Sora, sans-serif' }}
          >
            <span
              className="w-2 h-2 rounded-full flex-shrink-0"
              style={{ backgroundColor: link.color }}
            />
            {link.label}
          </button>
        ))}
      </nav>
    </aside>
  );
}
