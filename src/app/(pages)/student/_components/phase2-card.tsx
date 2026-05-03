'use client';

import React, { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { Rocket, Lock, CheckCircle2 } from 'lucide-react';
import { cn } from '@/lib/utils';
import { apiGetPhase2Status, type Phase2Status } from '@/services/bigproject.services';
import Link from 'next/link';

export default function Phase2Card() {
  const [status, setStatus] = useState<Phase2Status | null>(null);

  useEffect(() => {
    apiGetPhase2Status().then(setStatus).catch(() => {});
  }, []);

  if (!status) return null;

  return (
    <motion.div
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      className="relative overflow-hidden rounded-2xl border border-border bg-card/40 p-6 backdrop-blur-md"
    >
      <div className="absolute -right-4 -top-4 text-primary/5">
        <Rocket size={120} className={cn(status.unlocked ? "" : "opacity-20")} />
      </div>

      <div className="relative z-10 flex items-center gap-3 mb-4">
        <div className={cn(
          "flex h-10 w-10 items-center justify-center rounded-xl border",
          status.unlocked ? "border-primary/20 bg-primary/10 text-primary" : "border-border bg-muted/40 text-muted-foreground"
        )}>
          {status.unlocked ? <Rocket size={20} /> : <Lock size={20} />}
        </div>
        <div>
          <h3 className="text-sm font-bold text-foreground">Phase 2: Big Projects</h3>
          <p className={cn("text-[10px] font-black uppercase tracking-widest", status.unlocked ? "text-primary" : "text-muted-foreground")}>
            {status.unlocked ? "Unlocked" : "Locked"}
          </p>
        </div>
      </div>

      {!status.unlocked ? (
        <div className="space-y-3">
          <div className="flex justify-between text-xs font-bold">
            <span className="text-muted-foreground">Progress to Phase 2</span>
            <span className="text-foreground">{status.completedTasks} / {status.threshold}</span>
          </div>
          <div className="h-2 w-full overflow-hidden rounded-full bg-muted/40">
            <div
              className="h-full bg-primary transition-all duration-1000 ease-out"
              style={{ width: `${status.progress}%` }}
            />
          </div>
          <p className="text-xs text-muted-foreground/60 mt-2">
            Complete {status.threshold - status.completedTasks} more tasks to unlock enterprise-grade team projects.
          </p>
        </div>
      ) : (
        <div className="space-y-4">
          <p className="text-xs text-muted-foreground">
            You have unlocked access to enterprise collaborative projects!
          </p>
          <Link
            href="/student/big-projects"
            className="flex w-full items-center justify-center gap-2 rounded-xl bg-primary px-4 py-2 text-xs font-bold text-white shadow-lg shadow-primary/20 hover:bg-primary/90 transition-colors"
          >
            <Rocket size={14} /> Explore Enterprise Projects
          </Link>
        </div>
      )}
    </motion.div>
  );
}
