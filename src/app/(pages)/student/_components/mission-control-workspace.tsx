import React, { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { FolderKanban, Bug, MessageCircle, Lock, Loader2, ArrowRight, Users, Layers } from '@/lib/icons';
import { cn } from '@/lib/utils';
import Link from 'next/link';
import { getTokenCookie } from '@/lib/cookie-token';

const API = process.env.NEXT_PUBLIC_BASE_URL || 'http://localhost:5001/api';

export default function MissionControlWorkspace() {
  const [agileProjects, setAgileProjects] = useState<any[]>([]);
  const [bigProjects, setBigProjects]     = useState<any[]>([]);
  const [loading, setLoading]             = useState(true);

  useEffect(() => {
    const token = getTokenCookie();
    const headers = { Authorization: `Bearer ${token}` };

    Promise.all([
      fetch(`${API}/agile/projects`, { headers }).then(r => r.json()).catch(() => []),
      fetch(`${API}/big-projects`,   { headers }).then(r => r.json()).catch(() => []),
    ]).then(([ap, bp]) => {
      setAgileProjects(Array.isArray(ap) ? ap : []);
      setBigProjects(Array.isArray(bp) ? bp : []);
    }).finally(() => setLoading(false));
  }, []);

  if (loading) {
    return (
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        {[0, 1, 2].map(i => (
          <div key={i} className="h-32 rounded-2xl bg-muted/20 border border-border/40 animate-pulse" />
        ))}
      </div>
    );
  }

  const hasAccess = agileProjects.length > 0;
  const project   = hasAccess ? agileProjects[0] : null;

  // Find matching big project to get conversationId
  const matchedBigProject = bigProjects.find(bp =>
    project?.bigProjectId && String(bp._id) === String(project.bigProjectId)
  );
  const conversationId = matchedBigProject?.conversationId;

  const cards = [
    {
      title: 'Agile Board',
      description: hasAccess
        ? `Sprint board for ${project?.name || 'your project'}`
        : 'Locked until accepted into a Big Project.',
      icon: FolderKanban,
      iconBg: 'bg-primary/10 text-primary',
      hoverBorder: 'hover:border-primary/50',
      gradientFrom: 'from-primary/5',
      href: hasAccess ? `/student/agile-board/${matchedBigProject?._id || project?._id}` : null,
      locked: !hasAccess,
      badge: hasAccess ? `${agileProjects.length} project${agileProjects.length > 1 ? 's' : ''}` : null,
    },
    {
      title: 'Team Chat',
      description: hasAccess && conversationId
        ? `Team workspace for ${matchedBigProject?.title || 'your project'}`
        : hasAccess
          ? 'Team channel not yet created. Await mentor activation.'
          : 'Locked until accepted into a Big Project.',
      icon: MessageCircle,
      iconBg: 'bg-indigo-500/10 text-indigo-400',
      hoverBorder: 'hover:border-indigo-500/50',
      gradientFrom: 'from-indigo-500/5',
      href: hasAccess && conversationId ? `/student/messages` : null,
      locked: !hasAccess,
      badge: hasAccess && conversationId ? 'Active' : null,
    },
    {
      title: 'Bug Tracker',
      description: hasAccess ? `Track issues for ${project?.key || 'your project'}` : 'Coming soon.',
      icon: Bug,
      iconBg: 'bg-emerald-500/10 text-emerald-400',
      hoverBorder: 'hover:border-emerald-500/50',
      gradientFrom: 'from-emerald-500/5',
      href: null,
      locked: !hasAccess,
      badge: 'Soon',
    },
  ];

  return (
    <div className="space-y-6">
      {hasAccess && agileProjects.length > 1 && (
        <div className="flex gap-3 overflow-x-auto pb-1">
          {agileProjects.map((ap: any) => (
            <Link
              key={ap._id}
              href={`/student/agile-board/${ap.bigProjectId || ap._id}`}
              className="flex items-center gap-2.5 px-4 py-2.5 rounded-xl bg-card/40 border border-border/40 hover:border-primary/40 hover:bg-primary/5 transition-all shrink-0 group"
            >
              <div className="w-7 h-7 rounded-lg bg-primary/10 text-primary flex items-center justify-center text-[10px] font-black">
                {ap.key?.[0] || ap.name?.[0]}
              </div>
              <div>
                <p className="text-[9px] font-black text-muted-foreground/50 uppercase tracking-widest">{ap.key}</p>
                <p className="text-xs font-semibold text-foreground group-hover:text-primary transition-colors">{ap.name}</p>
              </div>
              <ArrowRight size={14} className="text-muted-foreground/30 group-hover:text-primary transition-colors ml-1" />
            </Link>
          ))}
        </div>
      )}

      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        {cards.map((card) => (
          <motion.div
            key={card.title}
            whileHover={!card.locked && card.href ? { y: -2 } : {}}
            className={cn(
              'relative overflow-hidden rounded-2xl border p-6 transition-all duration-300',
              card.locked
                ? 'bg-muted/10 border-border/20 opacity-60'
                : card.href
                  ? cn('bg-card/40 border-border/40 group cursor-pointer', card.hoverBorder)
                  : 'bg-card/20 border-border/20 opacity-70',
            )}
          >
            {!card.locked && (
              <div className={cn('absolute inset-0 bg-gradient-to-br to-transparent opacity-0 group-hover:opacity-100 transition-opacity', card.gradientFrom)} />
            )}

            <div className="relative z-10 flex items-start justify-between mb-4">
              <div className={cn('p-3 rounded-xl', card.iconBg)}>
                <card.icon size={22} />
              </div>
              <div className="flex items-center gap-2">
                {card.badge && !card.locked && (
                  <span className="px-2 py-0.5 rounded-full bg-muted/30 text-[9px] font-black text-muted-foreground uppercase tracking-widest">
                    {card.badge}
                  </span>
                )}
                {card.locked && <Lock size={14} className="text-muted-foreground/30" />}
              </div>
            </div>

            <div className="relative z-10 space-y-1.5">
              <h3 className={cn('font-bold text-sm', card.locked ? 'text-muted-foreground/50' : 'text-foreground')}>
                {card.title}
              </h3>
              <p className="text-xs text-muted-foreground/60 leading-relaxed">{card.description}</p>
            </div>

            {!card.locked && card.href && (
              <Link href={card.href} className="absolute inset-0 z-20">
                <div className="absolute bottom-5 right-5 w-8 h-8 rounded-full bg-foreground/5 border border-border/40 group-hover:bg-primary group-hover:border-primary flex items-center justify-center transition-all duration-300">
                  <ArrowRight size={14} className="text-muted-foreground group-hover:text-white transition-colors" />
                </div>
              </Link>
            )}
          </motion.div>
        ))}
      </div>
    </div>
  );
}
