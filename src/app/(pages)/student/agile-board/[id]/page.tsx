'use client';

import React from 'react';
import { useParams, useRouter } from 'next/navigation';
import { motion } from 'framer-motion';
import { ChevronLeft, FolderKanban, Settings, Filter, Download } from 'lucide-react';
import AgileBoard from '../../big-projects/_components/AgileBoard';

export default function StudentAgileBoardPage() {
  const params = useParams();
  const router = useRouter();
  const projectId = params.id as string;

  return (
    <div className="max-w-[1600px] mx-auto px-6 py-8 space-y-8">
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div className="space-y-1">
          <button 
            onClick={() => router.back()}
            className="flex items-center gap-1.5 text-[10px] font-black uppercase tracking-widest text-muted-foreground hover:text-primary transition-colors mb-2"
          >
            <ChevronLeft size={14} /> Back to Dashboard
          </button>
          <div className="flex items-center gap-3">
            <div className="p-3 rounded-2xl bg-primary/10 text-primary">
              <FolderKanban size={28} />
            </div>
            <div>
              <h1 className="text-3xl font-black text-foreground tracking-tight">Project Board</h1>
              <p className="text-sm text-muted-foreground font-medium">Sprint 1: Foundation • Ends in 12 days</p>
            </div>
          </div>
        </div>

        <div className="flex items-center gap-3">
          <button className="h-11 px-4 rounded-xl border border-border/40 bg-card/40 text-[10px] font-black uppercase tracking-widest text-muted-foreground hover:bg-card hover:text-foreground transition-all flex items-center gap-2">
            <Filter size={16} /> Filter
          </button>
          <button className="h-11 px-4 rounded-xl border border-border/40 bg-card/40 text-[10px] font-black uppercase tracking-widest text-muted-foreground hover:bg-card hover:text-foreground transition-all flex items-center gap-2">
            <Download size={16} /> Export
          </button>
          <button className="h-11 w-11 rounded-xl border border-border/40 bg-card/40 text-muted-foreground hover:bg-card hover:text-primary transition-all flex items-center justify-center">
            <Settings size={20} />
          </button>
        </div>
      </div>

      {/* Agile Board */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="min-h-[70vh]"
      >
        <AgileBoard bigProjectId={projectId} />
      </motion.div>
    </div>
  );
}
