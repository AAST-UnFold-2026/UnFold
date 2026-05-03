'use client';

import { useState } from 'react';
import { usePathname } from 'next/navigation';
import Link from 'next/link';
import { motion } from 'framer-motion';
import {
  Zap,
  Bug,
  MessageSquare,
  Lock,
  ChevronRight,
  ChevronLeft,
  ShieldCheck,
} from '@/lib/icons';
import { playTick, playClick } from '@/utils/audio';
import { cn } from '@/lib/utils';

const workspaceLinks = [
  { icon: Zap, label: 'Agile Sprints', detail: 'Coming Soon' },
  { icon: Bug, label: 'Bug Tracker', detail: 'Coming Soon' },
  { icon: MessageSquare, label: 'Mentor Chat', detail: 'Coming Soon' },
];

export default function DashboardSidebar() {
  const pathname = usePathname();
  const [isCollapsed, setIsCollapsed] = useState(false);

  const isAiCheckerActive = pathname === '/ai-checker';

  return (
    <aside
      className={`relative hidden lg:flex shrink-0 flex-col border-r border-t border-border bg-background/50 py-6 transition-all duration-500 ease-[0.22,1,0.36,1] backdrop-blur-xl ${isCollapsed ? 'w-24' : 'w-72'
        }`}
    >
      <div className={`mb-10 px-6 flex items-center justify-between ${isCollapsed ? 'justify-center px-0' : ''}`}>
        {!isCollapsed && (
          <div className="flex flex-col gap-1">
            <div className="flex items-center gap-2">
              <span className="text-[10px] font-bold uppercase tracking-[0.25em] text-muted-foreground/40">
                Workspace
              </span>
            </div>
          </div>
        )}

        <button
          type="button"
          onClick={() => { setIsCollapsed((prev) => !prev); playClick(); }}
          onMouseEnter={() => playTick()}
          className={`group flex h-8 w-8 items-center justify-center rounded-xl border border-border/40 bg-secondary/10 text-muted-foreground/60 transition-all duration-300 hover:border-primary/30 hover:bg-primary/5 hover:text-primary ${isCollapsed ? 'h-10 w-10' : ''}`}
          aria-label={isCollapsed ? 'Expand sidebar' : 'Collapse sidebar'}
        >
          {isCollapsed ? (
            <ChevronRight size={20} className="transition-transform group-hover:translate-x-0.5" />
          ) : (
            <ChevronLeft size={16} className="transition-transform group-hover:-translate-x-0.5" />
          )}
        </button>
      </div>

      <nav className="flex flex-col gap-3 px-4">
        {/* ── AI Checker ── */}
        <Link
          href="/ai-checker"
          onClick={() => playClick()}
          onMouseEnter={() => playTick()}
          aria-label="AI Checker"
          className={cn(
            'group relative flex items-center overflow-hidden rounded-2xl border p-3 transition-all duration-300',
            isCollapsed ? 'justify-center px-3 py-4' : 'gap-4',
            isAiCheckerActive
              ? 'border-primary/30 bg-primary/5 text-primary'
              : 'border-border/40 bg-card/30 hover:border-primary/30 hover:bg-primary/5',
          )}
        >
          <motion.div
            whileHover={{ x: isCollapsed ? 0 : 4 }}
            className="flex items-center gap-4 w-full"
          >
            <div className={cn(
              'flex h-10 w-10 shrink-0 items-center justify-center rounded-xl ring-1 transition-colors',
              isAiCheckerActive
                ? 'bg-primary/10 text-primary ring-primary/30'
                : 'bg-secondary/40 text-muted-foreground/60 ring-border/50 group-hover:bg-primary/5 group-hover:text-primary group-hover:ring-primary/20',
            )}>
              <ShieldCheck size={20} strokeWidth={1.5} aria-hidden="true" />
            </div>

            {!isCollapsed && (
              <div className="flex flex-1 flex-col">
                <div className="flex items-center justify-between">
                  <span className={cn(
                    'text-[13px] font-bold tracking-tight',
                    isAiCheckerActive ? 'text-primary' : 'text-foreground',
                  )}>
                    AI Checker
                  </span>
                  <ChevronRight size={12} className={cn(
                    isAiCheckerActive ? 'text-primary/50' : 'text-muted-foreground/20',
                  )} />
                </div>
                <span className="text-[10px] font-black uppercase tracking-[0-3em] text-muted-foreground/50">
                  Detect AI content
                </span>
              </div>
            )}
          </motion.div>
        </Link>

        {/* ── Coming-soon workspace links ── */}
        {workspaceLinks.map((link) => (
          <motion.div
            key={link.label}
            onMouseEnter={() => playTick()}
            whileHover={{ x: isCollapsed ? 0 : 4 }}
            className={`group relative flex items-center overflow-hidden rounded-2xl border border-border/40 bg-card/30 p-3 transition-all duration-300 hover:border-primary/20 hover:bg-card/50 ${isCollapsed ? 'justify-center px-3 py-4' : 'gap-4'
              }`}
          >
            {/* Locked Overlay */}
            <div className="absolute inset-0 z-10 flex items-center justify-center bg-background/5 opacity-0 backdrop-blur-[1px] transition-opacity group-hover:opacity-100">
              <Lock size={14} className="text-muted-foreground/40 transition-transform group-hover:scale-110" aria-hidden="true" />
            </div>

            <div className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-secondary/40 text-muted-foreground/40 ring-1 ring-border/50 group-hover:bg-primary/5 group-hover:text-primary/40 group-hover:ring-primary/20 transition-colors`}>
              <link.icon size={20} strokeWidth={1.5} aria-hidden="true" />
            </div>

            {!isCollapsed && (
              <div className="flex flex-1 flex-col transition-opacity group-hover:opacity-40">
                <div className="flex items-center justify-between">
                  <span className="text-[13px] font-bold tracking-tight text-muted-foreground">{link.label}</span>
                  <ChevronRight size={12} className="text-muted-foreground/20" />
                </div>
                <span className="text-[10px] font-bold uppercase tracking-wider text-muted-foreground/30">
                  {link.detail}
                </span>
              </div>
            )}
          </motion.div>
        ))}
      </nav>

      {/* ── Footer ── */}
      {!isCollapsed && (
        <div className="mt-auto px-8 py-4 opacity-10 transition-opacity hover:opacity-100">
          <div className="flex flex-col gap-1 border-t border-border pt-4">
            <span className="text-[9px] font-bold uppercase tracking-[0.3em] text-muted-foreground">
              UnFold
            </span>
          </div>
        </div>
      )}
    </aside>
  );
}
