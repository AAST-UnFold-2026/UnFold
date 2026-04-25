'use client';

import { useState } from 'react';
import { usePathname } from 'next/navigation';
import Link from 'next/link';
import {
  LayoutDashboard,
  Target,
  TrendingUp,
  Zap,
  Bug,
  MessageSquare,
  PanelLeftClose,
  PanelLeftOpen,
  Sparkles,
} from 'lucide-react';

const mainLinks = [
  { icon: LayoutDashboard, label: 'Dashboard', href: '/student/dashboard' },
  { icon: Target, label: 'Browse Tasks', href: '/student/tasks' },
  { icon: Sparkles, label: 'Recommended', href: '/student/recommended-tasks' },
  { icon: TrendingUp, label: 'Applied Tasks', href: '/student/applied-tasks' },
];

const workspaceLinks = [
  { icon: Zap, label: 'Sprints' },
  { icon: Bug, label: 'Bug Tracker' },
  { icon: MessageSquare, label: 'Messages' },
];

export default function DashboardSidebar() {
  const pathname = usePathname();
  const [isCollapsed, setIsCollapsed] = useState(false);

  return (
    <aside
      className={`relative hidden lg:flex shrink-0 flex-col border-r border-border bg-surface-raised py-5 transition-all duration-300 ${
        isCollapsed ? 'w-20' : 'w-60'
      }`}
    >
      <button
        type="button"
        onClick={() => setIsCollapsed((prev) => !prev)}
        className="absolute -right-3 top-6 z-10 inline-flex h-8 w-8 items-center justify-center rounded-full border border-border bg-surface-raised text-muted-foreground shadow-md shadow-black/10 transition hover:bg-muted hover:text-foreground"
        aria-label={isCollapsed ? 'Expand sidebar' : 'Collapse sidebar'}
      >
        {isCollapsed ? <PanelLeftOpen size={16} /> : <PanelLeftClose size={16} />}
      </button>

      <nav className="flex flex-col gap-1 px-2 pt-2">
        {mainLinks.map((link) => {
          const isActive = pathname === link.href || pathname?.startsWith(link.href + '/');
          return (
            <Link
              key={link.href}
              href={link.href}
              title={isCollapsed ? link.label : undefined}
              className={`flex items-center px-3 py-2 rounded-lg text-sm font-medium transition-colors duration-150 ${
                isActive
                  ? 'bg-primary/10 text-primary'
                  : 'text-muted-foreground hover:text-foreground hover:bg-muted'
              } ${isCollapsed ? 'justify-center px-0' : 'gap-3'}`}
            >
              <link.icon size={16} className="shrink-0" />
              {!isCollapsed && <span className="font-semibold">{link.label}</span>}
            </Link>
          );
        })}
      </nav>

      {!isCollapsed && (
        <div className="mt-6 mb-2 px-4">
          <span className="text-[10px] font-bold uppercase tracking-[0.28em] text-muted-foreground/50">
            Workspace
          </span>
        </div>
      )}

      <nav className="flex flex-col gap-1 px-2">
        {workspaceLinks.map((link) => (
          <div
            key={link.label}
            title={isCollapsed ? link.label : undefined}
            className={`flex items-center px-3 py-2 rounded-lg text-sm font-medium text-muted-foreground/40 cursor-not-allowed select-none ${
              isCollapsed ? 'justify-center px-0' : 'gap-3'
            }`}
          >
            <link.icon size={16} className="shrink-0" />
            {!isCollapsed && (
              <>
                <span className="font-semibold">{link.label}</span>
                <span className="ml-auto text-[10px] font-bold uppercase tracking-wide text-muted-foreground/30">
                  Soon
                </span>
              </>
            )}
          </div>
        ))}
      </nav>
    </aside>
  );
}
