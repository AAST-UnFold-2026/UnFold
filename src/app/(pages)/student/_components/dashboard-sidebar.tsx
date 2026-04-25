'use client';

import { useState } from 'react';
import { usePathname } from 'next/navigation';
import Link from 'next/link';
import { motion } from 'framer-motion';
import {
  Zap,
  Bug,
  MessageSquare,
  PanelLeftClose,
  PanelLeftOpen,
  Lock,
  ChevronRight,
  ShieldCheck,
} from 'lucide-react';
import { playTick, playClick } from '@/utils/audio';

const workspaceLinks = [
  { icon: Zap, label: 'Agile Sprints', detail: 'Coming Soon' },
  { icon: Bug, label: 'Issue Tracker', detail: 'BeComing Soonta' },
  { icon: MessageSquare, label: 'Collaborative Chat', detail: 'Coming Soon' },
];

export default function DashboardSidebar() {
  const pathname = usePathname();
  const [isCollapsed, setIsCollapsed] = useState(false);

  return (
    <aside
      className={`relative hidden lg:flex shrink-0 flex-col border-r border-border bg-background/50 py-6 transition-all duration-500 ease-[0.22,1,0.36,1] backdrop-blur-xl ${isCollapsed ? 'w-24' : 'w-72'
        }`}
    >
      <button
        type="button"
        onClick={() => { setIsCollapsed((prev) => !prev); playClick(); }}
        className="absolute -right-3 top-10 z-10 inline-flex h-7 w-7 items-center justify-center rounded-full border border-border bg-card text-muted-foreground shadow-lg transition-all hover:scale-110 hover:text-primary"
        aria-label={isCollapsed ? 'Expand' : 'Collapse'}
      >
        {isCollapsed ? <PanelLeftOpen size={14} /> : <PanelLeftClose size={14} />}
      </button>

      {/* ── Workspace Header ── */}
      <div className={`mb-8 px-6 ${isCollapsed ? 'items-center px-0' : ''} flex flex-col gap-1`}>
        {!isCollapsed ? (
          <>
            <div className="flex items-center gap-2">
              <span className="text-[10px] font-bold uppercase tracking-[0.25em] text-muted-foreground/40">
                Workspace
              </span>
              <div className="flex items-center gap-1 rounded-full bg-emerald-500/10 px-1.5 py-0.5 text-[9px] font-bold text-emerald-500 ring-1 ring-emerald-500/20">
                <ShieldCheck size={10} />
                ACTIVE
              </div>
            </div>
            <h2 className="text-lg font-bold tracking-tight text-foreground">Standard Protocol</h2>
          </>
        ) : (
          <div className="mx-auto h-1.5 w-8 rounded-full bg-border/40" />
        )}
      </div>

      <nav className="flex flex-col gap-3 px-4">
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
              <Lock size={14} className="text-muted-foreground/40 transition-transform group-hover:scale-110" />
            </div>

            <div className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-secondary/40 text-muted-foreground/40 ring-1 ring-border/50 group-hover:bg-primary/5 group-hover:text-primary/40 group-hover:ring-primary/20 transition-colors`}>
              <link.icon size={20} strokeWidth={1.5} />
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
        <div className="mt-auto px-8 py-4 opacity-20 transition-opacity hover:opacity-100">
          <div className="flex flex-col gap-1 border-t border-border pt-4">
            <span className="text-[9px] font-bold uppercase tracking-[0.3em] text-muted-foreground">
              UnFold Architecture
            </span>
            <span className="text-[10px] font-medium text-muted-foreground/60">© 2026 Secured Protocol</span>
          </div>
        </div>
      )}
    </aside>
  );
}
