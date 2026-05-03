import React, { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { FolderKanban, Bug, MessageCircle, Lock, Loader2, ArrowRight } from '@/lib/icons';
import { cn } from '@/lib/utils';
import Link from 'next/link';

export default function MissionControlWorkspace() {
  const [agileProjects, setAgileProjects] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // Check if the student has any assigned agile projects
    fetch(`${process.env.NEXT_PUBLIC_BASE_URL || 'http://localhost:5001/api'}/agile/projects`, {
      headers: {
        'Authorization': `Bearer ${document.cookie.replace(/(?:(?:^|.*;\s*)token\s*\=\s*([^;]*).*$)|^.*$/, "$1")}`
      }
    })
      .then(res => res.json())
      .then(data => {
        if (Array.isArray(data)) {
          setAgileProjects(data);
        }
      })
      .catch(() => {})
      .finally(() => setLoading(false));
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
  const project = hasAccess ? agileProjects[0] : null;

  return (
    <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
      {/* Agile Sprints Card */}
      <div className={cn(
        "relative overflow-hidden rounded-2xl border p-6 transition-all duration-500",
        hasAccess ? "bg-card/40 border-border/40 hover:border-primary/50 group" : "bg-muted/10 border-border/20"
      )}>
        {hasAccess && (
          <div className="absolute inset-0 bg-gradient-to-br from-primary/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />
        )}
        <div className="flex items-center justify-between mb-4 relative z-10">
          <div className={cn("p-3 rounded-xl", hasAccess ? "bg-primary/10 text-primary" : "bg-muted text-muted-foreground/50")}>
            <FolderKanban size={24} />
          </div>
          {!hasAccess && <Lock size={16} className="text-muted-foreground/30" />}
        </div>
        <div className="relative z-10">
          <h3 className={cn("font-bold mb-1", hasAccess ? "text-foreground" : "text-muted-foreground/50")}>Agile Sprints</h3>
          <p className="text-xs text-muted-foreground line-clamp-2">
            {hasAccess ? `Access the Kanban board for ${project.name}` : "Locked until you are accepted into a Big Project."}
          </p>
        </div>
        {hasAccess && (
          <Link href={`/student/agile-board/${project._id}`} className="absolute bottom-6 right-6 opacity-0 group-hover:opacity-100 transition-opacity">
            <div className="w-8 h-8 rounded-full bg-primary flex items-center justify-center text-white shadow-lg shadow-primary/20">
              <ArrowRight size={16} />
            </div>
          </Link>
        )}
      </div>

      {/* Bug Tracker Card */}
      <div className={cn(
        "relative overflow-hidden rounded-2xl border p-6 transition-all duration-500",
        hasAccess ? "bg-card/40 border-border/40 hover:border-emerald-500/50 group" : "bg-muted/10 border-border/20"
      )}>
        {hasAccess && (
          <div className="absolute inset-0 bg-gradient-to-br from-emerald-500/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />
        )}
        <div className="flex items-center justify-between mb-4 relative z-10">
          <div className={cn("p-3 rounded-xl", hasAccess ? "bg-emerald-500/10 text-emerald-400" : "bg-muted text-muted-foreground/50")}>
            <Bug size={24} />
          </div>
          {!hasAccess && <Lock size={16} className="text-muted-foreground/30" />}
        </div>
        <div className="relative z-10">
          <h3 className={cn("font-bold mb-1", hasAccess ? "text-foreground" : "text-muted-foreground/50")}>Bug Tracker</h3>
          <p className="text-xs text-muted-foreground line-clamp-2">
            {hasAccess ? `Report and resolve issues for ${project.key}` : "Coming Soon"}
          </p>
        </div>
      </div>

      {/* Mentor Chat Card */}
      <div className={cn(
        "relative overflow-hidden rounded-2xl border p-6 transition-all duration-500",
        hasAccess ? "bg-card/40 border-border/40 hover:border-indigo-500/50 group" : "bg-muted/10 border-border/20"
      )}>
        {hasAccess && (
          <div className="absolute inset-0 bg-gradient-to-br from-indigo-500/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />
        )}
        <div className="flex items-center justify-between mb-4 relative z-10">
          <div className={cn("p-3 rounded-xl", hasAccess ? "bg-indigo-500/10 text-indigo-400" : "bg-muted text-muted-foreground/50")}>
            <MessageCircle size={24} />
          </div>
          {!hasAccess && <Lock size={16} className="text-muted-foreground/30" />}
        </div>
        <div className="relative z-10">
          <h3 className={cn("font-bold mb-1", hasAccess ? "text-foreground" : "text-muted-foreground/50")}>Mentor Chat</h3>
          <p className="text-xs text-muted-foreground line-clamp-2">
            {hasAccess ? "Communicate with your team in real-time." : "Coming Soon"}
          </p>
        </div>
        {hasAccess && (
          <Link href="/student/messages" className="absolute bottom-6 right-6 opacity-0 group-hover:opacity-100 transition-opacity">
            <div className="w-8 h-8 rounded-full bg-indigo-500 flex items-center justify-center text-white shadow-lg shadow-indigo-500/20">
              <ArrowRight size={16} />
            </div>
          </Link>
        )}
      </div>
    </div>
  );
}
