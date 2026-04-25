'use client';

import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useTheme } from 'next-themes';
import {
  Search, ChevronDown, CheckCircle2, Clock, XCircle,
  ExternalLink, Calendar, Building2, Target, Filter,
  ChevronRight, ArrowRight
} from 'lucide-react';

type ApplicationStatus = 'Accepted' | 'Pending' | 'Rejected';

interface AppliedTask {
  id: number;
  title: string;
  company: string;
  appliedAt: string;
  status: ApplicationStatus;
  stage: number; // 1: Applied, 2: Under Review, 3: Outcome
}

const appliedTasksData: AppliedTask[] = [
  { id: 1, title: 'AI Data Cleaning & Preprocessing', company: 'Valeo', appliedAt: '20/1/2026', status: 'Accepted', stage: 3 },
  { id: 2, title: 'Design Landing Page Mockup', company: 'TechCorp', appliedAt: '18/1/2026', status: 'Rejected', stage: 3 },
  { id: 3, title: 'Frontend UI Fix & Enhancement', company: 'Vodafone Egypt', appliedAt: '10/1/2026', status: 'Pending', stage: 2 },
  { id: 4, title: 'Backend API Documentation', company: 'Fawry', appliedAt: '11/1/2026', status: 'Accepted', stage: 3 },
  { id: 5, title: 'Mobile App Prototype', company: 'Avelabs', appliedAt: '28/12/2025', status: 'Rejected', stage: 3 },
  { id: 6, title: 'React Component Library', company: 'Orange Egypt', appliedAt: '23/12/2025', status: 'Pending', stage: 2 },
  { id: 7, title: 'Database Schema Design', company: 'Oracle', appliedAt: '19/12/2025', status: 'Accepted', stage: 3 },
  { id: 8, title: 'Social Media Content Calendar', company: 'Talabat', appliedAt: '12/11/2025', status: 'Pending', stage: 1 },
  { id: 9, title: 'Payment Gateway Integration Testing', company: 'Fawry', appliedAt: '17/11/2025', status: 'Accepted', stage: 3 },
  { id: 10, title: 'User Behavior Data Analysis Task', company: 'Vezeeta', appliedAt: '29/10/2025', status: 'Rejected', stage: 3 },
];

const STATUS_CFG: Record<ApplicationStatus, { color: string; icon: any; label: string }> = {
  Accepted: { color: 'var(--success)', icon: CheckCircle2, label: 'Accepted' },
  Pending: { color: 'var(--warning)', icon: Clock, label: 'Pending' },
  Rejected: { color: 'var(--error)', icon: XCircle, label: 'Rejected' },
};

export default function AppliedTasksPage() {
  const { resolvedTheme } = useTheme();
  const [mounted, setMounted] = useState(false);
  const [search, setSearch] = useState('');
  const [selectedStatus, setSelectedStatus] = useState<ApplicationStatus | 'All Status'>('All Status');
  const [isFilterOpen, setIsFilterOpen] = useState(false);

  useEffect(() => setMounted(true), []);

  if (!mounted) return <div className="min-h-screen bg-background" />;

  const isDark = resolvedTheme === 'dark';

  const filteredTasks = appliedTasksData.filter((task) => {
    const matchesStatus = selectedStatus === 'All Status' || task.status === selectedStatus;
    const matchesSearch = task.title.toLowerCase().includes(search.toLowerCase()) ||
      task.company.toLowerCase().includes(search.toLowerCase());
    return matchesStatus && matchesSearch;
  });

  const stats = {
    total: appliedTasksData.length,
    accepted: appliedTasksData.filter(t => t.status === 'Accepted').length,
    pending: appliedTasksData.filter(t => t.status === 'Pending').length,
    rate: Math.round((appliedTasksData.filter(t => t.status === 'Accepted').length / appliedTasksData.length) * 100)
  };

  return (
    <div className="min-h-screen bg-background text-foreground transition-colors duration-500 font-inter pb-20">

      {/* Background Architecture */}
      <div className="fixed inset-0 pointer-events-none z-0">
        <div className={`absolute inset-0 opacity-[0.03] ${isDark ? 'invert' : ''}`}
          style={{ backgroundImage: `radial-gradient(var(--primary) 1px, transparent 1px)`, backgroundSize: '40px 40px' }} />
      </div>

      <div className="max-w-[1280px] mx-auto px-8 relative z-10">

        {/* ── Precision Header ── */}
        <div className="pt-24 pb-16">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-12">
            <motion.div initial={{ opacity: 0, y: 15 }} animate={{ opacity: 1, y: 0 }}>
              <span className="inline-flex items-center gap-2 px-3 py-1 rounded-md bg-primary/10 border border-primary/20 text-primary text-[10px] font-bold uppercase tracking-[0.25em] mb-6">
                <Target size={12} /> Application Ledger
              </span>
              <h1 className="text-6xl font-bold tracking-tight leading-[1.05] mb-6 text-foreground">
                Track your <br />
                <span className="text-primary italic">progression.</span>
              </h1>
              <p className="text-muted-foreground text-[17px] max-w-md font-medium leading-relaxed opacity-60">
                A high-precision overview of your active applications and career milestones.
              </p>
            </motion.div>

            <motion.div initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }}
              className="grid grid-cols-2 gap-3 w-full lg:w-auto">
              <StatCard label="Submissions" value={stats.total} />
              <StatCard label="Success Rate" value={`${stats.rate}%`} />
            </motion.div>
          </div>
        </div>

        {/* ── Advanced Filter Bar ── */}
        <div className="flex flex-wrap items-center justify-between gap-4 py-8 border-y border-border/40 mb-12 sticky top-0 z-40 bg-background/80 backdrop-blur-xl">
          <div className="relative flex-1 max-w-lg">
            <Search size={16} className="absolute left-4 top-1/2 -translate-y-1/2 text-muted-foreground/40" />
            <input
              type="text"
              placeholder="Search by company or role..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="w-full h-12 pl-11 pr-4 bg-secondary/20 border border-border/50 rounded-lg text-sm font-medium focus:ring-1 focus:ring-primary/30 outline-none transition-all placeholder:text-muted-foreground/30"
            />
          </div>

          <div className="flex items-center gap-3">
            <span className="text-[11px] font-bold text-muted-foreground/40 uppercase tracking-widest mr-2">Filter</span>
            <div className="relative">
              <button
                onClick={() => setIsFilterOpen(!isFilterOpen)}
                className="h-12 px-5 rounded-lg bg-secondary/40 border border-border/50 flex items-center gap-3 text-sm font-bold hover:bg-secondary/60 transition-all"
              >
                {selectedStatus}
                <ChevronDown size={14} className={`transition-transform duration-300 ${isFilterOpen ? 'rotate-180' : ''}`} />
              </button>

              <AnimatePresence>
                {isFilterOpen && (
                  <motion.div
                    initial={{ opacity: 0, y: 8, scale: 0.98 }} animate={{ opacity: 1, y: 0, scale: 1 }} exit={{ opacity: 0, y: 8, scale: 0.98 }}
                    className="absolute right-0 top-full mt-2 w-48 bg-card border border-border shadow-2xl z-50 rounded-xl overflow-hidden backdrop-blur-md"
                  >
                    {(['All Status', 'Accepted', 'Pending', 'Rejected'] as const).map((status) => (
                      <button
                        key={status}
                        onClick={() => {
                          setSelectedStatus(status);
                          setIsFilterOpen(false);
                        }}
                        className={`w-full px-5 py-3.5 text-left text-xs font-bold transition-colors hover:bg-primary/10 ${selectedStatus === status ? 'text-primary bg-primary/5' : 'text-foreground/60'
                          }`}
                      >
                        {status}
                      </button>
                    ))}
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          </div>
        </div>

        {/* ── Density Feed ── */}
        <div className="space-y-3">
          <AnimatePresence mode="popLayout">
            {filteredTasks.length > 0 ? (
              filteredTasks.map((task, i) => (
                <FeedApplicationCard key={task.id} task={task} index={i} isDark={isDark} />
              ))
            ) : (
              <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }}
                className="py-24 text-center border border-dashed border-border/60 rounded-2xl">
                <p className="text-sm font-semibold text-muted-foreground/30 uppercase tracking-widest italic">No matching entries found.</p>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>
    </div>
  );
}

function StatCard({ label, value }: { label: string; value: string | number }) {
  return (
    <div className="bg-secondary/20 border border-border/40 rounded-xl px-6 py-4 flex flex-col min-w-[140px]">
      <span className="text-[10px] font-bold text-muted-foreground/40 uppercase tracking-widest mb-1">{label}</span>
      <span className="text-2xl font-bold tracking-tight text-foreground">{value}</span>
    </div>
  );
}

function FeedApplicationCard({ task, index, isDark }: { task: AppliedTask; index: number; isDark: boolean }) {
  const cfg = STATUS_CFG[task.status];
  const Icon = cfg.icon;

  const playTick = () => import('@/utils/audio').then(m => m.playTick());
  const playClick = () => import('@/utils/audio').then(m => m.playClick());

  return (
    <motion.div
      initial={{ opacity: 0, y: 15 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ delay: index * 0.05, ease: [0.16, 1, 0.3, 1] }}
      onMouseEnter={playTick}
      className="group relative w-full rounded-xl bg-card border border-border/50 hover:bg-secondary/40 hover:border-border transition-all duration-300 cursor-pointer overflow-hidden flex flex-col md:flex-row md:items-center justify-between p-5 gap-6"
    >
      {/* Dynamic Accent Line */}
      <div
        className="absolute left-0 top-0 bottom-0 w-1 opacity-0 group-hover:opacity-100 transition-all duration-300"
        style={{ backgroundColor: cfg.color }}
      />

      {/* Left: Company & Title */}
      <div className="flex items-center gap-6 md:w-1/3">
        <div
          className="w-12 h-12 rounded-lg flex items-center justify-center p-2 relative shrink-0 border border-border/40"
          style={{ background: `color-mix(in srgb, ${cfg.color} 5%, transparent)`, color: cfg.color }}
        >
          <Building2 size={24} strokeWidth={1.5} />
        </div>
        <div>
          <h3 className="text-base font-bold text-foreground tracking-tight mb-1 group-hover:text-primary transition-colors">{task.title}</h3>
          <div className="flex items-center gap-3 text-[11px] font-semibold text-muted-foreground/40 uppercase tracking-wider">
            <span>{task.company}</span>
            <span className="w-1 h-1 rounded-full bg-border" />
            <span className="flex items-center gap-1"><Calendar size={12} /> {task.appliedAt}</span>
          </div>
        </div>
      </div>

      {/* Center: Progress & Status */}
      <div className="hidden md:flex flex-col gap-2 md:w-1/3">
        <div className="flex justify-between items-center mb-1 px-1">
          <span className="text-[10px] font-bold text-muted-foreground/40 uppercase tracking-widest">{cfg.label}</span>
          <span className="text-[10px] font-bold text-primary tracking-widest">STAGE {task.stage}/3</span>
        </div>
        <div className="flex gap-1.5 h-1">
          {[1, 2, 3].map(s => (
            <div key={s} className={`flex-1 rounded-full transition-all duration-700 ${s <= task.stage
                ? task.status === 'Rejected' && s === task.stage ? 'bg-error' : 'bg-primary'
                : 'bg-secondary'
              }`} />
          ))}
        </div>
      </div>

      {/* Right: Actions & CTA */}
      <div className="flex items-center justify-between md:justify-end gap-12 md:w-1/3 relative">
        <div className="flex flex-col items-start md:items-end gap-1">
          <span className="text-[10px] font-bold uppercase tracking-widest text-muted-foreground/30">Phase</span>
          <span className="text-lg font-bold text-foreground tracking-tight">
            {task.stage === 1 ? 'Submission' : task.stage === 2 ? 'Review' : 'Outcome'}
          </span>
        </div>

        {/* Slide-in Details Button */}
        <div className="relative w-24 h-10 flex items-center justify-end">
          <button
            onClick={(e) => { e.stopPropagation(); playClick(); }}
            className="absolute right-0 h-10 px-4 rounded-lg bg-primary text-white text-[10px] font-bold tracking-widest uppercase flex items-center gap-2 opacity-0 translate-x-4 group-hover:opacity-100 group-hover:translate-x-0 transition-all duration-300 hover:scale-105 active:scale-95 z-10"
          >
            Details <ArrowRight size={14} />
          </button>

          {/* Fallback chevron */}
          <div className="absolute right-0 opacity-100 group-hover:opacity-0 group-hover:-translate-x-4 transition-all duration-300 text-muted-foreground/20">
            <ChevronRight size={20} />
          </div>
        </div>
      </div>

      {/* Subtle hover glow */}
      <div
        className="absolute right-0 top-1/2 -translate-y-1/2 w-64 h-64 blur-[100px] opacity-0 group-hover:opacity-[0.07] pointer-events-none transition-opacity duration-700"
        style={{ backgroundColor: cfg.color }}
      />
    </motion.div>
  );
}
