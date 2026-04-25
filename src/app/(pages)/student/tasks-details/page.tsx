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
  Target
} from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card, CardTitle, CardDescription } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { cn } from '@/lib/utils';
import { apiGetTaskById, apiApplyToTask } from '@/services/task.services';
import { resolveAvatarUrl } from '@/services/profile.services';
import { useSearchParams } from 'next/navigation';
import { toast } from 'sonner';
import { tokens } from '@/lib/design-tokens';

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
  const [task, setTask] = useState<Task | null>(null);
  const [loading, setLoading] = useState(true);
  const [isAboutFlipped, setIsAboutFlipped] = useState(false);
  const [applied, setApplied] = useState(false);
  const [saved, setSaved] = useState(false);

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
        className="relative overflow-hidden rounded-3xl border border-border bg-card/30 p-8 md:p-12 shadow-2xl backdrop-blur-xl group"
      >
        {/* Subtle top gradient glow based on primary accent */}
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full max-w-2xl h-64 bg-primary/5 rounded-full blur-[100px] pointer-events-none" />

        {/* Header Row */}
        <div className="flex flex-col md:flex-row justify-between items-start gap-6 mb-10 relative z-10">
          <div className="flex flex-wrap gap-2.5">
            <Badge variant="secondary" className="bg-primary/10 text-primary border-primary/20 text-[10px] font-black uppercase tracking-[0.4em] px-4 py-2 rounded-full">
              Featured
            </Badge>
            <Badge variant="outline" className="bg-muted/30 border-border/40 text-muted-foreground text-[10px] font-black uppercase tracking-[0.4em] px-4 py-2 rounded-full">
              {task.category}
            </Badge>
            <Badge className={cn("text-[10px] font-black uppercase tracking-[0.4em] px-4 py-2 rounded-full border", lvl.bg, lvl.color, lvl.border)}>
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
            <div key={i} className="bg-muted/20 p-5 rounded-2xl border border-border/40 group/stat hover:border-primary/20 transition-colors">
              <div className="flex items-center gap-2 text-muted-foreground/60 text-[10px] font-black uppercase tracking-[0.4em] mb-2 group-hover/stat:text-primary/60 transition-colors">
                {stat.icon} {stat.label}
              </div>
              <div className="text-lg font-display font-black text-foreground">{stat.value}</div>
            </div>
          ))}
        </div>

        {/* Apply Button */}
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
                onClick={async () => {
                  try {
                    await apiApplyToTask(task.id);
                    setApplied(true);
                    toast.success("Applied successfully!");
                  } catch (err: any) {
                    toast.error(err.message || "Failed to apply");
                  }
                }}
                className="w-full h-14 rounded-full bg-primary text-primary-foreground font-black text-[10px] uppercase tracking-[0.4em] shadow-lg shadow-primary/20 hover:shadow-primary/30 transition-all duration-300 active:scale-[0.98] group"
              >
                Launch Application Protocol
                <Send size={14} className="ml-2 group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform" strokeWidth={3} />
              </Button>
            )}
          </AnimatePresence>
        </div>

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
                <Badge key={i} variant="secondary" className="bg-muted/30 border-border/40 text-muted-foreground text-[10px] font-black uppercase tracking-[0.4em] px-4 py-2 rounded-xl hover:bg-primary/5 hover:text-primary transition-colors">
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
            animate={{ rotateY: isAboutFlipped ? 180 : 0 }}
            transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
            style={{ transformStyle: 'preserve-3d' }}
            className="relative min-h-[500px]"
          >
            {/* Front side (Info) */}
            <Card className="backface-hidden absolute inset-0 bg-card/40 border border-border backdrop-blur-xl rounded-3xl p-8 shadow-xl flex flex-col">
              <div className="flex items-center justify-between mb-8">
                <h3 className="text-lg font-display font-black text-foreground uppercase tracking-tight">Organization Profile</h3>
                <Button 
                  variant="ghost" 
                  size="icon" 
                  onClick={() => setIsAboutFlipped(true)} 
                  className="w-10 h-10 rounded-full text-muted-foreground hover:text-primary hover:bg-primary/10 transition-all"
                >
                  <MapPin size={18} />
                </Button>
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
            <Card className="backface-hidden absolute inset-0 rotate-y-180 bg-card/40 border border-border backdrop-blur-xl rounded-3xl p-8 shadow-xl flex flex-col">
              <div className="flex items-center justify-between mb-8">
                <h3 className="text-lg font-display font-black text-foreground uppercase tracking-tight">Deployment Sector</h3>
                <Button 
                  variant="ghost" 
                  size="icon" 
                  onClick={() => setIsAboutFlipped(false)} 
                  className="w-10 h-10 rounded-full text-muted-foreground hover:text-primary hover:bg-primary/10 transition-all"
                >
                  <ArrowLeft size={18} />
                </Button>
              </div>

              <div className="w-full h-[220px] rounded-2xl overflow-hidden border border-border/40 grayscale hover:grayscale-0 transition-all duration-700">
                <iframe
                  width="100%" height="100%" frameBorder="0"
                  src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3454.1234567890123!2d30.0444!3d31.2357!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1sEgypt!5e0!3m2!1sen!2s"
                  allowFullScreen={false} loading="lazy" referrerPolicy="no-referrer-when-downgrade"
                  className="opacity-80 hover:opacity-100 transition-opacity"
                ></iframe>
              </div>

              <div className="mt-8 space-y-4">
                <div className="space-y-1">
                  <span className="text-[10px] font-black text-primary uppercase tracking-[0.4em]">Headquarters</span>
                  <p className="text-sm font-bold text-foreground leading-relaxed">
                    Cairo, Egypt<br />
                    Smart Village, Building A2
                  </p>
                </div>
              </div>

              <div className="mt-auto pt-8">
                <p className="text-[10px] font-bold text-muted-foreground/40 uppercase tracking-widest text-center italic">
                  End of Operational Brief
                </p>
              </div>
            </Card>
          </motion.div>
        </div>
      </aside>
    </div>
  );
}

export default function StudentTasksPage() {
  return (
    <div className="min-h-screen bg-background font-body selection:bg-primary/30 selection:text-primary">
      <div className="pt-24 pb-20 px-6 max-w-7xl mx-auto">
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