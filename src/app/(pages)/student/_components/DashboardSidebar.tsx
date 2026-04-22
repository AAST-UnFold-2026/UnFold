'use client';

import React, { useState } from 'react';
import { usePathname } from 'next/navigation';
import Link from 'next/link';
import {
  LayoutDashboard,
  TrendingUp,
  ChevronDown,
  Zap,
  Bug,
  MessageSquare,
  Target,
  List
} from 'lucide-react';

const mainLinks = [
  { icon: LayoutDashboard, label: 'Dashboard', href: '/student/dashboard', color: '#7c3aed' },
  { icon: Target, label: 'Browse Tasks', href: '/student/tasks', color: '#3b82f6' },
  { icon: TrendingUp, label: 'Applied Tasks', href: '/student/appliedtasks', color: '#22c55e' },
];

const workspaceLinks = [
  { icon: Zap, label: 'Sprints', color: '#f59e0b', href: '#' },
  { icon: Bug, label: 'Bug Tracker', color: '#ef4444', href: '#' },
  { icon: MessageSquare, label: 'Messages', color: '#ec4899', href: '#' },
];

export default function DashboardSidebar() {
  const [progressOpen, setProgressOpen] = useState(true);
  const pathname = usePathname();

  return (
    <aside className="hidden lg:flex flex-col w-[220px] min-h-full bg-white border-r border-[#e5e7eb] py-6 px-4">
      {/* Main Nav */}
      <nav className="flex flex-col gap-1">
        {mainLinks.map((link) => {
          const isActive = pathname === link.href || pathname?.startsWith(link.href + '/');
          
          return (
            <div key={link.label}>
              <Link
                href={link.href}
                className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm font-medium transition-all duration-200 ${
                  isActive
                    ? 'bg-[#7c3aed] text-white shadow-sm'
                    : 'text-[#374151] hover:bg-[#f3f4f6]'
                }`}
                style={{ fontFamily: 'Sora, sans-serif' }}
              >
                {!isActive && (
                  <span
                    className="w-2 h-2 rounded-full flex-shrink-0"
                    style={{ backgroundColor: link.color }}
                  />
                )}
                {isActive && (
                  <link.icon size={16} className="flex-shrink-0" />
                )}
                <span className="flex-1 text-left">{link.label}</span>
              </Link>
            </div>
          );
        })}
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
          <Link
            key={link.label}
            href={link.href}
            className="w-full flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm font-medium text-[#374151] hover:bg-[#f3f4f6] transition-all duration-200"
            style={{ fontFamily: 'Sora, sans-serif' }}
          >
            <span
              className="w-2 h-2 rounded-full flex-shrink-0"
              style={{ backgroundColor: link.color }}
            />
            {link.label}
          </Link>
        ))}
      </nav>
    </aside>
  );
}
