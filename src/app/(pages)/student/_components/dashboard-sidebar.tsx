'use client';

import { useEffect, useState } from 'react';
import { usePathname } from 'next/navigation';
import Link from 'next/link';
import { motion } from 'framer-motion';
import { getTokenCookie } from '@/lib/cookie-token';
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

const API = process.env.NEXT_PUBLIC_BASE_URL || 'http://localhost:5001/api';

export default function DashboardSidebar() {
  const pathname = usePathname();
  const [isCollapsed, setIsCollapsed] = useState(false);
  const [agileProjects, setAgileProjects] = useState<any[]>([]);
  const [bigProjects, setBigProjects] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const token = getTokenCookie();
    const headers = { Authorization: `Bearer ${token}` };

    Promise.all([
      fetch(`${API}/agile/projects`, { headers }).then(r => r.json()).catch(() => []),
      fetch(`${API}/big-projects`, { headers }).then(r => r.json()).catch(() => []),
    ]).then(([ap, bp]) => {
      setAgileProjects(Array.isArray(ap) ? ap : []);
      setBigProjects(Array.isArray(bp) ? bp : []);
    }).finally(() => setLoading(false));
  }, []);

  const isAiCheckerActive = pathname === '/ai-checker';

  const hasAccess = agileProjects.length > 0;
  const project = hasAccess ? agileProjects[0] : null;
  const matchedBigProject = bigProjects.find(bp =>
    project?.bigProjectId && String(bp._id) === String(project.bigProjectId)
  );
  const conversationId = matchedBigProject?.conversationId;

  const workspaceLinks = [
    {
      icon: Zap,
      label: 'Agile Sprints',
      detail: hasAccess ? 'Active Board' : 'Locked',
      href: hasAccess ? `/student/agile-board/${matchedBigProject?._id || project?._id}` : null,
      locked: !hasAccess,
    },
    {
      icon: Bug,
      label: 'Bug Tracker',
      detail: 'Coming Soon',
      href: null,
      locked: true,
    },
    {
      icon: MessageSquare,
      label: 'Team Chat',
      detail: hasAccess && conversationId ? 'Active' : (hasAccess ? 'Awaiting Channel' : 'Locked'),
      href: hasAccess && conversationId ? `/student/messages` : null,
      locked: !(hasAccess && conversationId),
    },
  ];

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

        {/* ── Dynamic workspace links ── */}
        {workspaceLinks.map((link) => {
          const Wrapper = link.href ? Link : motion.div;
          return (
            <Wrapper
              key={link.label}
              href={link.href as any}
              onMouseEnter={() => playTick()}
              whileHover={link.locked ? {} : { x: isCollapsed ? 0 : 4 }}
              className={cn(
                "group relative flex items-center overflow-hidden rounded-2xl border transition-all duration-300",
                isCollapsed ? "justify-center px-3 py-4" : "gap-4 p-3",
                link.locked 
                  ? "border-border/20 bg-card/10 opacity-60" 
                  : "border-border/40 bg-card/30 hover:border-primary/20 hover:bg-card/50 cursor-pointer"
              )}
            >
              {/* Locked Overlay */}
              {link.locked && (
                <div className="absolute inset-0 z-10 flex items-center justify-center bg-background/5 backdrop-blur-[1px]">
                  <Lock size={14} className="text-muted-foreground/40" aria-hidden="true" />
                </div>
              )}

              <div className={cn(
                "flex h-10 w-10 shrink-0 items-center justify-center rounded-xl ring-1 transition-colors relative z-0",
                link.locked
                  ? "bg-secondary/20 text-muted-foreground/30 ring-border/20"
                  : "bg-secondary/40 text-muted-foreground/60 ring-border/50 group-hover:bg-primary/5 group-hover:text-primary group-hover:ring-primary/20"
              )}>
                <link.icon size={20} strokeWidth={1.5} aria-hidden="true" />
              </div>

              {!isCollapsed && (
                <div className={cn("flex flex-1 flex-col transition-opacity z-0", link.locked ? "opacity-30" : "")}>
                  <div className="flex items-center justify-between">
                    <span className={cn("text-[13px] font-bold tracking-tight", link.locked ? "text-muted-foreground" : "text-foreground")}>{link.label}</span>
                    <ChevronRight size={12} className={cn(link.locked ? "text-muted-foreground/10" : "text-muted-foreground/40 group-hover:text-primary/50")} />
                  </div>
                  <span className="text-[10px] font-bold uppercase tracking-wider text-muted-foreground/40">
                    {link.detail}
                  </span>
                </div>
              )}
            </Wrapper>
          );
        })}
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
