'use client';

import React, { useState, useRef, useCallback, useEffect, Suspense } from 'react';
import { motion, AnimatePresence, useMotionValue, useSpring } from 'framer-motion';
import {
  MapPin, Users, Calendar,
  Briefcase, Star, Clock,
  Bookmark, BookmarkCheck,
  ArrowLeft, Send, Loader2,
  ChevronRight,
  TrendingUp,
  Target,
  Radio
} from '@/lib/icons';
import { Button } from '@/components/ui/button';
import { Card, CardTitle, CardDescription } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { cn } from '@/lib/utils';
import { apiGetTaskById, apiApplyToTask } from '@/services/task.services';
import { resolveAvatarUrl } from '@/services/profile.services';
import { useSearchParams } from 'next/navigation';
import { useSession } from 'next-auth/react';
import { toast } from 'sonner';
import { tokens } from '@/lib/design-tokens';
import { ApplicationModal } from '../_components/application-modal';

// ─── Types ───────────────────────────────────────────────────────────────────

interface RawTask {
  _id: string; title: string; careerField?: string; storyPoints?: number;
  deadline?: string; description?: string; tags?: string[];
  applicantsCount?: number; location?: string; createdAt?: string;
  companyName?: string;
  companyId?: {
    _id: string;
    firstName: string;
    lastName: string;
    avatarUrl?: string;
  };
  customFields?: any[];
}

interface Task {
  id: string;
  title: string;
  company: string;
  companyInitials: string;
  location: string;
  category: string;
  level: 'Easy' | 'Medium' | 'Hard';
  postedTime: string;
  description: string;
  skills: string[];
  applicants: number;
  deadline: string;
  logoUrl?: string;
  customFields?: Array<{
    label: string;
    fieldType: 'text' | 'textarea' | 'link' | 'file';
    required: boolean;
  }>;
}

const LEVEL_CFG = {
  Easy: { color: 'text-success', bg: 'bg-success/10', border: 'border-success/20', label: 'Easy' },
  Medium: { color: 'text-warning', bg: 'bg-warning/10', border: 'border-warning/20', label: 'Medium' },
  Hard: { color: 'text-error', bg: 'bg-error/10', border: 'border-error/20', label: 'Hard' },
};

// ─── Data Fetching Helpers ────────────────────────────────────────────────────

function deriveLevel(pts?: number): Task['level'] {
  if ((pts ?? 0) >= 8) return 'Hard';
  if ((pts ?? 0) >= 3) return 'Medium';
  return 'Easy';
}

function mapRaw(t: RawTask): Task {
  const lvl = deriveLevel(t.storyPoints);
  const company = t.companyName ?? 'Company';
  const initials = company.split(' ').slice(0, 2).map(w => w[0]).join('').toUpperCase();
  const rawAvatarUrl = typeof t.companyId === 'object' ? t.companyId?.avatarUrl : undefined;
  const logoUrl = resolveAvatarUrl(rawAvatarUrl) || undefined;
  return {
    id: t._id, title: t.title, company, companyInitials: initials,
    location: t.location ?? 'Remote', category: t.careerField ?? 'General',
    level: lvl, postedTime: t.createdAt
      ? new Date(t.createdAt).toLocaleDateString('en-GB', { day: 'numeric', month: 'short' }) : '—',
    description: t.description ?? '', skills: t.tags ?? [],
    applicants: t.applicantsCount ?? 0,
    deadline: t.deadline
      ? new Date(t.deadline).toLocaleDateString('en-GB', { day: 'numeric', month: 'short' }) : '1 Week',
    logoUrl,
    customFields: (t as any).customFields || []
  };
}

// ─── Magnetic Button ──────────────────────────────────────────────────────────

function MagBtn({
  children, onClick, className, disabled
}: { children: React.ReactNode; onClick?: () => void; className?: string, disabled?: boolean }) {
  const ref = useRef<HTMLButtonElement>(null);
  const x = useMotionValue(0); const y = useMotionValue(0);
  const sx = useSpring(x, tokens.motion.easing.spring);
  const sy = useSpring(y, tokens.motion.easing.spring);

  const isTouchDevice = typeof window !== 'undefined' && window.matchMedia('(hover: none)').matches;

  const onMove = useCallback((e: React.MouseEvent) => {
    if (!ref.current || isTouchDevice) return;
    const r = ref.current.getBoundingClientRect();
    x.set((e.clientX - r.left - r.width / 2) * 0.28);
    y.set((e.clientY - r.top - r.height / 2) * 0.28);
  }, [x, y, isTouchDevice]);

  return (
    <motion.button ref={ref} type="button" onClick={onClick} disabled={disabled}
      style={{ x: sx, y: sy }} className={cn("relative transition-transform duration-300 active:scale-95", className)}
      onMouseMove={onMove} onMouseLeave={() => { x.set(0); y.set(0); }}>
      {children}
    </motion.button>
  );
}

// ─── Page Component ───────────────────────────────────────────────────────────

function TaskDetailsContent() {
  const { data: session } = useSession();
  const [task, setTask] = useState<Task | null>(null);
  const [loading, setLoading] = useState(true);
  const [isAboutFlipped, setIsAboutFlipped] = useState(false);
  const [applied, setApplied] = useState(false);
  const [saved, setSaved] = useState(false);
  const [isModalOpen, setIsModalOpen] = useState(false);

  const searchParams = useSearchParams();
  const taskId = searchParams.get('id');

  useEffect(() => {
    if (!taskId) return;
    (async () => {
      setLoading(true);
      try {
        const data = await apiGetTaskById(taskId);
        if (data) {
          setTask(mapRaw(data));
        }
      } catch (err) {
        console.error("Failed to fetch task details", err);
        toast.error("Failed to load task details");
      } finally {
        setLoading(false);
      }
    })();
  }, [taskId]);

  if (loading) {
    return (
      <div className="min-h-[80vh] flex flex-col items-center justify-center gap-4 text-muted-foreground font-body">
        <Loader2 className="animate-spin text-primary" size={32} />
        <p className="text-[10px] font-black uppercase tracking-[0.4em]">Initializing Core Experience...</p>
      </div>
    );
  }

  if (!task) {
    return (
      <div className="min-h-[80vh] flex flex-col items-center justify-center gap-6 text-foreground font-body">
        <div className="flex h-16 w-16 items-center justify-center rounded-2xl bg-destructive/10 border border-destructive/20">
          <Target size={32} className="text-destructive" />
        </div>
        <div className="text-center space-y-2">
          <h2 className="text-2xl font-display font-black uppercase tracking-tight">Task Not Found</h2>
          <p className="text-muted-foreground font-medium">The requested mission parameters are unavailable.</p>
        </div>
        <Button variant="outline" className="h-12 rounded-xl px-8 font-bold border-border/40" onClick={() => window.history.back()}>
          <ArrowLeft size={18} className="mr-2" /> Return to HQ
        </Button>
      </div>
    );
  }

  const lvl = LEVEL_CFG[task.level];

  return (
    <div className="grid grid-cols-1 lg:grid-cols-[1fr_340px] gap-8 items-start">

      {/* Center: Featured Task Detail */}
      <motion.div
        initial={{ opacity: 0, y: 15 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
        className="relative overflow-hidden rounded-[40px] border border-border bg-card p-10 md:p-14 shadow-2xl group"
      >
        {/* Cinematic Grid Overlay */}
        <div className="absolute inset-0 opacity-[0.03] pointer-events-none" style={{ backgroundImage: 'radial-gradient(circle, currentColor 1px, transparent 1px)', backgroundSize: '32px 32px' }} />

        {/* Top Gradient Bloom */}
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full max-w-4xl h-96 bg-primary/5 rounded-full blur-[120px] pointer-events-none" />

        {/* Header Row */}
        <div className="flex flex-col md:flex-row justify-between items-start gap-6 mb-10 relative z-10">
          <div className="flex flex-wrap gap-2.5">
            <Badge variant="secondary" className="bg-primary/10 text-primary border-primary/20 text-[10px] font-black uppercase tracking-[0.4em] px-4 py-2 rounded-full">
              Featured
            </Badge>
            <Badge variant="outline" className="bg-muted/30 border-border/40 text-muted-foreground text-[10px] font-black uppercase tracking-[0.4em] px-4 py-2 rounded-full">
              {task.category}
            </Badge>
            <Badge className={cn("text-[10px] font-black uppercase tracking-[0.4em] px-4 py-2 rounded-full border", lvl.bg, "text-foreground", lvl.border)}>
              {lvl.label}
            </Badge>
          </div>
          <div className="flex gap-3">
            <Button
              variant="outline"
              size="icon"
              onClick={() => setSaved(!saved)}
              className={cn(
                "w-12 h-12 rounded-xl transition-all duration-300 active:scale-95",
                saved ? "bg-primary/10 border-primary/40 text-primary" : "bg-muted/20 border-border/40 text-muted-foreground hover:text-foreground"
              )}
            >
              {saved ? <BookmarkCheck size={20} /> : <Bookmark size={20} />}
            </Button>
          </div>
        </div>

        <h1 className="text-4xl md:text-5xl font-display font-black text-foreground tracking-tight leading-[0.95] mb-8 relative z-10">
          {task.title}
        </h1>

        {/* Company + Meta row */}
        <div className="flex items-center gap-6 mb-10 pb-10 border-b border-border/40 relative z-10">
          <div className="w-16 h-16 rounded-2xl bg-primary/10 border border-primary/20 flex items-center justify-center text-2xl font-black text-primary overflow-hidden shadow-inner">
            {task.logoUrl ? <img src={task.logoUrl} alt={task.company} className="w-full h-full object-cover" /> : task.companyInitials}
          </div>
          <div className="space-y-1">
            <div className="text-xl font-display font-black text-foreground uppercase tracking-tight">{task.company}</div>
            <div className="flex items-center gap-2 text-sm font-medium text-muted-foreground">
              <MapPin size={14} className="text-primary/60" /> {task.location}
            </div>
          </div>
        </div>

        {/* Stats Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-10 pb-10 border-b border-border/40 relative z-10">
          {[
            { label: 'Duration', value: '1 Week', icon: <Clock size={16} /> },
            { label: 'Applicants', value: task.applicants, icon: <Users size={16} /> },
            { label: 'Deadline', value: task.deadline, icon: <Calendar size={16} /> },
          ].map((stat, i) => (
            <div key={i} className="bg-muted p-5 rounded-2xl border border-border group/stat hover:border-primary/20 transition-colors">
              <div className="flex items-center gap-2 text-muted-foreground text-[10px] font-black uppercase tracking-[0.4em] mb-2 group-hover/stat:text-primary transition-colors">
                {stat.icon} {stat.label}
              </div>
              <div className="text-lg font-display font-black text-foreground">{stat.value}</div>
            </div>
          ))}
        </div>

        {/* Apply Section (Hidden for Companies) */}
        {session?.user?.role !== 'company' && session?.user?.role !== 'company_member' && (
          <div className="mb-12 relative z-10">
            <AnimatePresence mode="wait">
              {applied ? (
                <motion.div key="done"
                  initial={{ scale: 0.95, opacity: 0 }}
                  animate={{ scale: 1, opacity: 1 }}
                  className="w-full h-14 rounded-full bg-success/10 border border-success/30 flex items-center justify-center gap-3 text-success font-black text-[10px] uppercase tracking-[0.4em]"
                >
                  <div className="w-5 h-5 rounded-full bg-success text-white flex items-center justify-center">
                    <Send size={12} strokeWidth={3} />
                  </div>
                  Application Deployed Successfully
                </motion.div>
              ) : (
                <Button
                  onClick={() => setIsModalOpen(true)}
                  className="w-full h-14 rounded-full bg-primary text-primary-foreground font-black text-[10px] uppercase tracking-[0.4em] shadow-lg shadow-primary/20 hover:shadow-primary/30 transition-all duration-300 active:scale-[0.98] group"
                >
                  Launch Application Protocol
                  <Send size={14} className="ml-2 group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform" strokeWidth={3} />
                </Button>
              )}
            </AnimatePresence>
            
            <ApplicationModal 
              taskId={task.id}
              taskTitle={task.title}
              isOpen={isModalOpen}
              onClose={() => setIsModalOpen(false)}
              onSuccess={() => setApplied(true)}
              customFields={task.customFields}
            />
          </div>
        )}

        {/* Description & Details */}
        <div className="space-y-10 relative z-10">
          <div className="space-y-4">
            <h3 className="text-lg font-display font-black text-foreground uppercase tracking-tight flex items-center gap-2">
              <Briefcase size={18} className="text-primary" /> Task Mission Brief
            </h3>
            <p className="text-[15px] font-medium text-muted-foreground leading-relaxed">
              {task.description}
            </p>
          </div>

          <div className="space-y-4">
            <h3 className="text-lg font-display font-black text-foreground uppercase tracking-tight flex items-center gap-2">
              <Star size={18} className="text-primary" /> Technical Requirements
            </h3>
            <div className="flex flex-wrap gap-2">
              {task.skills.map((skill, i) => (
                <Badge key={i} variant="secondary" className="bg-muted border border-border text-muted-foreground text-[10px] font-black uppercase tracking-[0.4em] px-4 py-2 rounded-xl hover:bg-primary/5 hover:text-primary transition-colors">
                  {skill}
                </Badge>
              ))}
            </div>
          </div>

          {/* Footer Highlights */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 pt-6">
            <div className="bg-primary/5 border border-primary/10 p-6 rounded-2xl space-y-3 group/deliver">
              <div className="flex items-center gap-3">
                <div className="p-2 bg-primary/10 rounded-lg group-hover/deliver:bg-primary/20 transition-colors">
                  <Target size={18} className="text-primary" />
                </div>
                <h4 className="text-[10px] font-black text-primary uppercase tracking-[0.4em]">Deliverables</h4>
              </div>
              <ul className="space-y-2 text-sm font-medium text-muted-foreground/80">
                <li className="flex items-center gap-2">
                  <div className="w-1 h-1 rounded-full bg-primary/40" /> Cleaned and well-structured dataset
                </li>
                <li className="flex items-center gap-2">
                  <div className="w-1 h-1 rounded-full bg-primary/40" /> Python preprocessing scripts
                </li>
              </ul>
            </div>

            <div className="bg-success/5 border border-success/10 p-6 rounded-2xl space-y-3 group/payment">
              <div className="flex items-center gap-3">
                <div className="p-2 bg-success/10 rounded-lg group-hover/payment:bg-success/20 transition-colors">
                  <TrendingUp size={18} className="text-success" />
                </div>
                <h4 className="text-[10px] font-black text-success uppercase tracking-[0.4em]">Payment</h4>
              </div>
              <p className="text-sm font-medium text-muted-foreground/80 leading-relaxed">
                Compensation: <span className="text-foreground font-bold">$400-$600</span> based on quality.
                Processed upon task approval via UNFOLD secure rails.
              </p>
            </div>
          </div>
        </div>
      </motion.div>

      {/* Right Sidebar: About Company */}
      <aside className="space-y-6 lg:sticky lg:top-28">
        <div className="perspective-1000">
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            className="relative min-h-[500px] hover:shadow-2xl hover:shadow-primary/10 transition-shadow duration-500"
          >
            {/* Front side (Info) */}
            <Card className="relative bg-card border border-border rounded-[32px] p-8 shadow-xl flex flex-col overflow-hidden group">
              {/* Holographic shimmer effect */}
              <div className="absolute -inset-[500px] bg-[radial-gradient(circle_at_center,theme(colors.primary/0.05),transparent_70%)] opacity-0 group-hover:opacity-100 pointer-events-none transition-opacity duration-700" />

              <div className="absolute top-0 left-0 w-1 h-full bg-primary/40" />
              <div className="flex items-center justify-between mb-8 relative z-10">
                <div className="flex flex-col">
                  <h3 className="text-[10px] font-black text-primary uppercase tracking-[0.4em]">Organization</h3>
                  <span className="text-xl font-display font-black text-foreground">OPERATIONS</span>
                </div>
                <div className="flex gap-1">
                  <div className="w-1 h-1 rounded-full bg-primary animate-pulse" />
                  <div className="w-1 h-1 rounded-full bg-primary animate-pulse delay-75" />
                </div>
              </div>

              <div className="space-y-6 flex-1">
                <div className="w-20 h-20 rounded-2xl bg-primary shadow-lg shadow-primary/20 border-4 border-card flex items-center justify-center text-3xl font-black text-white overflow-hidden">
                  {task.logoUrl ? <img src={task.logoUrl} alt={task.company} className="w-full h-full object-cover" /> : task.companyInitials}
                </div>

                <div className="space-y-2">
                  <h4 className="text-2xl font-display font-black text-foreground">{task.company}</h4>
                  <p className="text-sm font-medium text-muted-foreground leading-relaxed">
                    {task.company} is a global leader providing innovative technologies for a sustainable future in their industry.
                  </p>
                </div>

                <div className="space-y-4 pt-4">
                  {[
                    { label: 'Organization Size', value: '10,000+' },
                    { label: 'Market Segment', value: 'Technology' },
                  ].map((meta, i) => (
                    <div key={i} className="flex flex-col gap-1 pb-4 border-b border-border/40 last:border-0">
                      <span className="text-[10px] font-black text-muted-foreground/60 uppercase tracking-[0.4em]">{meta.label}</span>
                      <span className="text-sm font-bold text-foreground">{meta.value}</span>
                    </div>
                  ))}
                </div>
              </div>

              <Button
                variant="outline"
                className="w-full h-12 rounded-xl mt-8 font-black text-[10px] uppercase tracking-[0.4em] border-primary/20 text-primary hover:bg-primary/5 hover:border-primary/40 transition-all"
              >
                View Operations Hub
              </Button>
            </Card>

            {/* Back side (Map) */}
          </motion.div>
        </div>

        {/* Technical Telemetry */}
        <div className="p-6 rounded-[32px] border border-border bg-muted/30 relative overflow-hidden group">
          <div className="flex items-center gap-3 mb-6">
            <div className="w-8 h-8 rounded-lg bg-primary/10 flex items-center justify-center text-primary">
              <Radio size={14} className="animate-pulse" />
            </div>
            <span className="text-[10px] font-black text-muted-foreground uppercase tracking-[0.3em]">Telemetry Data</span>
          </div>
          <div className="space-y-4">
            {[
              { l: 'Network', v: 'SYNCED', c: 'text-success' },
              { l: 'Priority', v: 'LEVEL_01', c: 'text-primary' },
              { l: 'Security', v: 'ENCRYPTED', c: 'text-foreground/40' },
            ].map((t, i) => (
              <div key={i} className="flex items-center justify-between">
                <span className="text-[9px] font-black text-muted-foreground/40 uppercase tracking-[0.2em]">{t.l}</span>
                <span className={cn("text-[10px] font-black", t.c)}>{t.v}</span>
              </div>
            ))}
          </div>
        </div>
      </aside>
    </div>
  );
}

export default function StudentTasksPage() {
  return (
    <div className="min-h-screen bg-background font-body selection:bg-primary/30 selection:text-primary">
      <div className="pt-24 pb-20 px-6 max-w-[1400px] mx-auto">
        <Suspense fallback={
          <div className="min-h-[80vh] flex flex-col items-center justify-center gap-4 text-muted-foreground">
            <Loader2 className="animate-spin text-primary" size={32} />
            <p className="text-[10px] font-black uppercase tracking-[0.4em]">Syncing Data Stream...</p>
          </div>
        }>
          <TaskDetailsContent />
        </Suspense>
      </div>
    </div>
  );
}