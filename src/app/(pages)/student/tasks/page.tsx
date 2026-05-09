'use client';
import React, { useState, useEffect, useRef, useCallback } from 'react';
import { useTheme } from 'next-themes';
import { motion, AnimatePresence, useMotionValue, useSpring, useMotionTemplate, useTransform } from 'framer-motion';
import {
  Search, SlidersHorizontal, MapPin, Users, Clock, Calendar,
  ChevronDown, PanelLeftClose, PanelLeftOpen, ArrowUpRight,
  Sparkles, Briefcase, TrendingUp, Star, X, Zap,
  CheckCircle, Bookmark, BookmarkCheck, LayoutGrid, List, Filter,
  Share2, MoreVertical, Heart, AlertCircle, Loader2,
  Trophy, Target, Gauge, Cpu, Radio
} from '@/lib/icons';
import { apiGetTasks, apiApplyToTask, apiGetPlatformStats } from '@/services/task.services';
import { resolveAvatarUrl } from '@/services/profile.services';
import { useSearchParams, useRouter, usePathname } from 'next/navigation';
import { ApplicationModal } from '../_components/application-modal';
import { MagnetButton } from '../_components/magnet-button';
import { SwipeViewCta } from './_components/swipe-view-cta';
import { cn } from "@/lib/utils";
import Link from 'next/link';
import { toast } from 'sonner';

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
  id: string; title: string; company: string; companyInitials: string;
  companyGradient: string; accentColor: string; accentSoft: string;
  accentBorder: string; accentGlow: string;
  location: string; category: string;
  level: 'Easy' | 'Medium' | 'Hard';
  postedTime: string; description: string;
  skills: string[]; applicants: number; deadline: string;
  logoUrl?: string;
  customFields?: any[];
}

interface ExpandedSections {
  workspace: boolean; country: boolean; city: boolean;
  taskLevel: boolean; taskCategory: boolean; datePosted: boolean;
}

// ─── Accent Palettes (one per card slot) ─────────────────────────────────────

const ACCENTS = [
  { border: 'border-violet-500/20', bg: 'bg-violet-500/10', text: '#A78BFA', glow: 'shadow-violet-500/20' },
  { border: 'border-blue-500/20', bg: 'bg-blue-500/10', text: '#60A5FA', glow: 'shadow-blue-500/20' },
  { border: 'border-emerald-500/20', bg: 'bg-emerald-500/10', text: '#34D399', glow: 'shadow-emerald-500/20' },
  { border: 'border-rose-500/20', bg: 'bg-rose-500/10', text: '#FB7185', glow: 'shadow-rose-500/20' },
  { border: 'border-amber-500/20', bg: 'bg-amber-500/10', text: '#FBBF24', glow: 'shadow-amber-500/20' },
];

const LEVEL_CFG = {
  Easy: { color: 'text-success', bg: 'bg-success/10', border: 'border-success/20', label: 'Easy' },
  Medium: { color: 'text-warning', bg: 'bg-warning/10', border: 'border-warning/20', label: 'Medium' },
  Hard: { color: 'text-error', bg: 'bg-error/10', border: 'border-error/20', label: 'Hard' },
};

// ─── Helpers ──────────────────────────────────────────────────────────────────

function deriveLevel(pts?: number): Task['level'] {
  if ((pts ?? 0) >= 8) return 'Hard';
  if ((pts ?? 0) >= 3) return 'Medium';
  return 'Easy';
}

function mapRaw(t: RawTask, i: number): Task {
  const idx = i % ACCENTS.length;
  const a = ACCENTS[idx];
  const lvl = deriveLevel(t.storyPoints);
  const company = t.companyId
    ? `${t.companyId.firstName} ${t.companyId.lastName}`.trim()
    : (t.companyName ?? 'Company');
  const initials = company.split(' ').slice(0, 2).map(w => w[0]).join('').toUpperCase();
  const rawAvatarUrl = typeof t.companyId === 'object' ? t.companyId?.avatarUrl : undefined;
  const logoUrl = resolveAvatarUrl(rawAvatarUrl) || undefined;
  return {
    id: t._id, title: t.title, company, companyInitials: initials,
    companyGradient: a.bg, accentColor: a.text,
    accentBorder: a.border, accentGlow: a.bg, accentSoft: a.bg,
    location: t.location ?? 'Remote', category: t.careerField ?? 'General',
    level: lvl, postedTime: t.createdAt
      ? new Date(t.createdAt).toLocaleDateString('en-GB', { day: 'numeric', month: 'short' }) : '—',
    description: t.description ?? '', skills: t.tags ?? [],
    applicants: t.applicantsCount ?? 0,
    deadline: t.deadline
      ? new Date(t.deadline).toLocaleDateString('en-GB', { day: 'numeric', month: 'short' }) : '1 Week',
    logoUrl,
    customFields: t.customFields || []
  };
}

// ─── Compatibility Score ──────────────────────────────────────────────────────
function CompatibilityScore({ score }: { score: number }) {
  return (
    <div className="relative w-16 h-16 flex items-center justify-center">
      <svg className="w-full h-full -rotate-90">
        <circle cx="32" cy="32" r="28" fill="none" stroke="currentColor" strokeWidth="4" className="text-muted/30" />
        <motion.circle cx="32" cy="32" r="28" fill="none" stroke="currentColor" strokeWidth="4"
          className="text-primary" strokeDasharray="175.9"
          initial={{ strokeDashoffset: 175.9 }}
          animate={{ strokeDashoffset: 175.9 - (175.9 * score) / 100 }}
          transition={{ duration: 1.5, ease: "easeOut", delay: 0.5 }}
        />
      </svg>
      <div className="absolute inset-0 flex flex-col items-center justify-center">
        <span className="text-[14px] font-black leading-none">{score}%</span>
        <span className="text-[6px] font-black uppercase tracking-[0.1em] text-muted-foreground/60">Match</span>
      </div>
    </div>
  );
}

// ─── Checkbox ─────────────────────────────────────────────────────────────────

function CB({ label, count, on, setOn }: { label: string; count?: number; on: boolean; setOn: (v: boolean) => void }) {
  return (
    <motion.label
      className="flex items-center gap-3 px-3 py-2.5 rounded-2xl cursor-pointer select-none group/cb"
      onClick={() => setOn(!on)}
      whileHover={{ backgroundColor: 'rgba(255,255,255,0.03)' }}
    >
      <div className={cn(
        "w-5 h-5 rounded-lg flex items-center justify-center border transition-all duration-300",
        on ? "bg-primary border-primary shadow-[0_0_15px_rgba(var(--primary-rgb),0.3)]" : "bg-muted border-border group-hover/cb:border-primary/50"
      )}>
        <AnimatePresence>
          {on && (
            <motion.svg initial={{ scale: 0, rotate: -45 }} animate={{ scale: 1, rotate: 0 }} exit={{ scale: 0 }}
              viewBox="0 0 8 8" className="w-3 h-3 text-foreground" fill="none" stroke="currentColor" strokeWidth="2">
              <polyline points="1,4 3,6 7,2" />
            </motion.svg>
          )}
        </AnimatePresence>
      </div>
      <span className={cn(
        "text-sm transition-colors",
        on ? "text-foreground font-black" : "text-muted-foreground font-bold group-hover/cb:text-foreground"
      )}>
        {label}
      </span>
      {count !== undefined && (
        <span className="ml-auto text-[10px] font-black text-muted-foreground/30 tabular-nums">
          {count}
        </span>
      )}
    </motion.label>
  );
}

// ─── Filter Section ───────────────────────────────────────────────────────────

function FS({ label, expanded, onToggle, children }: {
  label: string; expanded: boolean; onToggle: () => void; children?: React.ReactNode;
}) {
  return (
    <div className="border-b border-border/50">
      <motion.button type="button" onClick={onToggle}
        className="w-full flex items-center justify-between py-4 px-2 rounded-2xl transition-colors group"
        whileHover={{ backgroundColor: 'rgba(255,255,255,0.02)' }}>
        <span className="text-[10px] font-black tracking-[0.4em] uppercase text-muted-foreground/40 group-hover:text-primary transition-colors">
          {label}
        </span>
        <motion.span animate={{ rotate: expanded ? 180 : 0 }} transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}>
          <ChevronDown size={14} className="text-muted-foreground/40 group-hover:text-primary" />
        </motion.span>
      </motion.button>
      <AnimatePresence initial={false}>
        {expanded && (
          <motion.div initial={{ height: 0, opacity: 0 }} animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }} transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
            style={{ overflow: 'hidden' }}>
            <div className="pb-4 space-y-1">{children}</div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

// ─── Task Card ────────────────────────────────────────────────────────────────

function TaskCard({ task, index, view, onApply }: { task: Task; index: number; view: 'list' | 'grid'; onApply: (task: Task) => void }) {
  const [applied, setApplied] = useState(false);
  const [saved, setSaved] = useState(false);

  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);

  function handleMouseMove({ currentTarget, clientX, clientY }: React.MouseEvent) {
    const { left, top } = currentTarget.getBoundingClientRect();
    mouseX.set(clientX - left);
    mouseY.set(clientY - top);
  }

  const background = useMotionTemplate`
    radial-gradient(
      800px circle at ${mouseX}px ${mouseY}px,
      ${task.accentColor}20,
      transparent 80%
    )
  `;

  const rotateX = useSpring(useTransform(mouseY, [0, 400], [2, -2]), { stiffness: 100, damping: 30 });
  const rotateY = useSpring(useTransform(mouseX, [0, 800], [-2, 2]), { stiffness: 100, damping: 30 });

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6, delay: index * 0.08, ease: [0.16, 1, 0.3, 1] }}
      onMouseMove={handleMouseMove}
      style={{ rotateX, rotateY, transformStyle: 'preserve-3d' }}
      className="group relative rounded-[32px] border border-border bg-card hover:bg-muted/40 transition-all duration-700 overflow-hidden shadow-sm hover:shadow-xl hover:shadow-primary/5"
    >
      {/* Industrial Decorative Grid */}
      <div className="absolute top-0 right-0 p-4 opacity-5 pointer-events-none">
        <div className="grid grid-cols-4 gap-1">
          {[...Array(16)].map((_, i) => <div key={i} className="w-0.5 h-0.5 bg-foreground rounded-full" />)}
        </div>
      </div>

      {/* Interactive Background Glow */}
      <motion.div
        className="pointer-events-none absolute -inset-px opacity-0 group-hover:opacity-100 transition-opacity duration-700"
        style={{ background }}
      />

      {/* Glossy Overlay */}
      <div className="absolute inset-0 bg-linear-to-br from-white/[0.02] to-transparent pointer-events-none" />

      <div className={cn(
        "relative z-10 p-8 flex flex-col gap-8",
        view === 'list' ? "lg:flex-row" : "text-center items-center"
      )}>

        {/* Left: Company Identity */}
        <div className="flex lg:flex-col items-center gap-6 lg:gap-4 shrink-0">
          <motion.div
            whileHover={{ scale: 1.1, rotate: -3 }}
            className="w-24 h-24 rounded-[30px] flex items-center justify-center text-3xl font-black text-foreground relative overflow-hidden shadow-2xl"
            style={{
              background: `linear-gradient(135deg, ${task.accentColor}, ${task.accentColor}dd)`,
              boxShadow: `0 20px 40px -10px ${task.accentColor}40`
            }}
          >
            {task.logoUrl ? (
              <img src={task.logoUrl} alt={task.company} className="w-full h-full object-cover" />
            ) : (
              <span className="relative z-10">{task.companyInitials}</span>
            )}
            <div className="absolute inset-0 bg-white/20 opacity-0 group-hover:opacity-100 transition-opacity" />
            <div className="absolute -inset-2 bg-white/30 blur-2xl opacity-0 group-hover:opacity-40 transition-opacity" />
          </motion.div>

          <div className="lg:hidden flex flex-col min-w-0">
            <h4 className="text-foreground text-xl font-black tracking-tight truncate">{task.company}</h4>
            <span className="text-foreground/40 text-xs font-bold flex items-center gap-1">
              <MapPin size={10} className="text-primary" /> {task.location}
            </span>
          </div>

          <div className="hidden lg:flex flex-col items-center gap-4 mt-2">
            <div className="px-3 py-1 rounded-full bg-success/10 border border-success/20 flex items-center gap-2">
              <div className="w-1.5 h-1.5 rounded-full bg-success animate-pulse shadow-[0_0_8px_var(--success)]" />
              <span className="text-[9px] font-black uppercase tracking-[0.2em] text-success/70">Verified</span>
            </div>
            <CompatibilityScore score={85 + (index * 3) % 15} />
          </div>
        </div>

        {/* Center: Main Content */}
        <div className="flex-1 min-w-0 space-y-6">
          <div className="flex flex-wrap items-center gap-3">
            <span className="px-4 py-1.5 rounded-2xl bg-muted border border-border/60 text-[10px] font-black uppercase tracking-[0.2em] text-muted-foreground group-hover:text-foreground transition-colors">
              {task.category}
            </span>
            <div className="h-px w-6 bg-border/30" />
            <div className="flex items-center gap-2 px-4 py-1.5 rounded-2xl bg-muted/20 border border-border/50">
              <Zap size={12} className={cn(LEVEL_CFG[task.level].color)} />
              <span className={cn("text-[10px] font-black uppercase tracking-[0.2em]", LEVEL_CFG[task.level].color)}>
                {task.level}
              </span>
            </div>
          </div>

          <div className="space-y-3">
            <h3 className="text-3xl md:text-4xl font-black tracking-tight text-foreground leading-[0.9] group-hover:text-primary transition-all duration-500">
              {task.title}
            </h3>
            <div className="hidden lg:flex flex-wrap items-center gap-4 text-foreground/30 font-bold text-[13px] tracking-tight">
              <span className="text-foreground/70 font-black">{task.company}</span>
              <div className="w-1.5 h-1.5 rounded-full bg-muted-foreground/20" />
              <div className="flex items-center gap-2">
                <MapPin size={16} className="text-primary/60" />
                <span>{task.location}</span>
              </div>
              <div className="w-1.5 h-1.5 rounded-full bg-muted-foreground/20" />
              <div className="flex items-center gap-2">
                <Clock size={16} className="text-primary" />
                <span className="text-muted-foreground/80">Posted {task.postedTime}</span>
              </div>
            </div>
          </div>

          <p className="text-muted-foreground text-base leading-relaxed line-clamp-2 max-w-3xl font-medium tracking-tight">
            {task.description}
          </p>

          <div className="flex flex-wrap gap-2.5 pt-2">
            {task.skills.map((skill, i) => (
              <span key={i} className="px-4 py-2 rounded-2xl bg-muted border border-border/50 text-[11px] font-black text-muted-foreground group-hover:border-primary/30 group-hover:text-foreground group-hover:bg-primary/5 transition-all uppercase tracking-[0.1em] cursor-default">
                {skill}
              </span>
            ))}
          </div>
        </div>

        {/* Right: Actions & Stats */}
        <div className="shrink-0 flex flex-col gap-6 w-full lg:w-64 pt-2">
          <div className="grid grid-cols-2 lg:flex lg:flex-col gap-4 px-6 py-5 bg-muted border border-border rounded-[32px] group-hover:bg-muted/60 transition-all duration-500">
            <div className="flex flex-col">
              <span className="text-[10px] font-black text-muted-foreground/40 uppercase tracking-[0.3em] mb-1.5">Timeframe</span>
              <div className="flex items-center gap-2">
                <Calendar size={14} className="text-primary" />
                <span className="text-[14px] font-black text-foreground">{task.deadline}</span>
              </div>
            </div>
            <div className="lg:h-px lg:w-full lg:bg-border/50" />
            <div className="flex flex-col">
              <span className="text-[10px] font-black text-muted-foreground/40 uppercase tracking-[0.3em] mb-1.5">Pool Size</span>
              <div className="flex items-center gap-2">
                <Users size={14} className="text-primary" />
                <span className="text-[14px] font-black text-foreground">{task.applicants} Applied</span>
              </div>
            </div>
          </div>

          <div className="flex gap-4">
            <button
              disabled={applied}
              onClick={() => onApply(task)}
              className={cn(
                "flex-1 h-16 rounded-[24px] font-black text-[13px] uppercase tracking-[0.25em] transition-all relative overflow-hidden group/btn flex items-center justify-center",
                applied
                  ? "bg-success/10 text-success border border-success/30"
                  : "bg-primary text-primary-foreground hover:scale-[1.04] active:scale-[0.96] shadow-xl shadow-primary/20"
              )}
            >
              <span className="relative z-10">{applied ? "Confirmed" : "Apply Now"}</span>
              {!applied && (
                <div className="absolute inset-0 bg-linear-to-r from-transparent via-white/40 to-transparent -translate-x-full group-hover/btn:translate-x-full transition-transform duration-1000" />
              )}
            </button>

            <button
              onClick={() => setSaved(!saved)}
              className={cn(
                "w-16 h-16 rounded-[24px] border transition-all flex items-center justify-center group/save",
                saved
                  ? "bg-warning/10 border-warning/40 text-warning shadow-[0_0_20px_var(--warning)]"
                  : "bg-muted border-border/80 text-foreground/30 hover:border-border hover:text-foreground"
              )}
            >
              {saved ? <BookmarkCheck size={24} /> : <Bookmark size={24} className="group-hover/save:scale-110 transition-transform" />}
            </button>
          </div>

          <Link href={`/student/tasks-details?id=${task.id}`} className="w-full">
            <button className="w-full h-12 rounded-2xl text-foreground/10 hover:text-foreground/60 font-black text-[10px] uppercase tracking-[0.4em] transition-all flex items-center justify-center gap-3 group/details">
              View All Details <ArrowUpRight size={16} className="group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform" />
            </button>
          </Link>
        </div>

      </div>
    </motion.div>
  );
}

// ─── Stat Pill ────────────────────────────────────────────────────────────────

function StatPill({ icon, value, label }: { icon: React.ReactNode; value: string | number; label: string }) {
  return (
    <motion.div
      whileHover={{ y: -8, scale: 1.02 }}
      className="relative overflow-hidden group bg-card border border-border rounded-[32px] p-8 transition-all duration-700 hover:bg-muted/40 hover:shadow-xl hover:shadow-primary/5 shadow-sm"
    >
      {/* Glossy background element */}
      <div className="absolute -top-10 -right-10 w-32 h-32 bg-primary/5 rounded-full blur-3xl opacity-0 group-hover:opacity-100 transition-opacity duration-700" />

      <div className="relative z-10 flex flex-col gap-4">
        <div className="w-12 h-12 rounded-2xl bg-muted/30 border border-border/50 flex items-center justify-center text-primary group-hover:scale-110 group-hover:bg-primary/10 transition-all duration-500">
          {icon}
        </div>
        <div className="space-y-1">
          <div className="text-4xl font-black tracking-tighter text-foreground leading-none">{value}</div>
          <div className="text-[10px] font-black text-muted-foreground/40 uppercase tracking-[0.4em] mt-1">{label}</div>
        </div>
      </div>
    </motion.div>
  );
}

// ─── Page ─────────────────────────────────────────────────────────────────────

export default function AllTasksPage() {
  const { theme, resolvedTheme } = useTheme();
  const router = useRouter();
  const pathname = usePathname();
  const searchParams = useSearchParams();

  const [mounted, setMounted] = useState(false);
  const [tasks, setTasks] = useState<Task[]>([]);
  const [loading, setLoading] = useState(true);
  
  // URL State
  const page = parseInt(searchParams.get('page') || '1');
  const limit = parseInt(searchParams.get('limit') || '10');
  const search = searchParams.get('search') || '';
  const sort = searchParams.get('sort') || 'newest';

  const updateUrl = useCallback((updates: Record<string, string | number | null>) => {
    const params = new URLSearchParams(searchParams.toString());
    Object.entries(updates).forEach(([key, value]) => {
      if (value === null || value === '') params.delete(key);
      else params.set(key, value.toString());
    });
    router.push(`${pathname}?${params.toString()}`, { scroll: false });
  }, [searchParams, router, pathname]);

  const [pagination, setPagination] = useState({
    total: 0,
    pages: 1
  });

  const [platformStats, setPlatformStats] = useState({
    students: 0,
    companies: 0,
    tasks: 0
  });

  const [view, setView] = useState<'list' | 'grid'>('list');
  const [sidebar, setSidebar] = useState(true);
  const [showMoreC, setShowMoreC] = useState(false);
  const [showMoreCi, setShowMoreCi] = useState(false);
  const [selectedTask, setSelectedTask] = useState<Task | null>(null);
  const [isApplyModalOpen, setIsApplyModalOpen] = useState(false);
  const [exp, setExp] = useState<ExpandedSections>({
    workspace: true, country: false, city: false,
    taskLevel: true, taskCategory: false, datePosted: false,
  });

  const [activeFilters, setActiveFilters] = useState<Record<string, boolean>>({});
  const [localSearch, setLocalSearch] = useState(search);

  useEffect(() => {
    setLocalSearch(search);
  }, [search]);

  useEffect(() => {
    const timer = setTimeout(() => {
      if (localSearch !== search) {
        updateUrl({ search: localSearch || null, page: 1 });
      }
    }, 400);
    return () => clearTimeout(timer);
  }, [localSearch, search, updateUrl]);

  useEffect(() => setMounted(true), []);

  const WORKSPACE_OPTS = [{ name: 'On-Site', count: 40 }, { name: 'Remote', count: 25 }, { name: 'Hybrid', count: 10 }];
  const COUNTRIES = ['Egypt', 'Saudi Arabia', 'United Arab Emirates', 'Kuwait', 'Oman', 'Qatar', 'Lebanon', 'Turkey', 'France', 'Japan'].map((n, i) => ({ name: n, count: [15, 12, 10, 8, 6, 5, 4, 7, 5, 4][i] }));
  const CITIES = ['Cairo', 'Giza', 'Alexandria', 'Luxor', 'Aswan', 'Hurghada', 'Sharm El-Sheikh'].map((n, i) => ({ name: n, count: [12, 8, 6, 4, 3, 5, 7][i] }));
  const LEVELS: Task['level'][] = ['Easy', 'Medium', 'Hard'];

  useEffect(() => {
    const fetchInitialData = async () => {
      try {
        const stats = await apiGetPlatformStats();
        setPlatformStats(stats);
      } catch (err) {
        console.error('Failed to load stats:', err);
      }
    };
    if (mounted) fetchInitialData();
  }, [mounted]);

  useEffect(() => {
    const fetchTasks = async () => {
      setLoading(true);
      try {
        const response = await apiGetTasks({
          search,
          sort,
          page,
          limit
        });
        
        if (response.tasks) {
          setTasks(response.tasks.map(mapRaw));
          setPagination(response.pagination);
        }
      } catch (err) {
        console.error('Failed to load tasks:', err);
        toast.error('Failed to load tasks');
      } finally {
        setLoading(false);
      }
    };

    if (mounted) {
      fetchTasks();
    }
  }, [mounted, page, limit, search, sort]);

  const toggle = (k: keyof ExpandedSections) => setExp(p => ({ ...p, [k]: !p[k] }));

  if (!mounted) return <div className="min-h-screen bg-background" />;

  const isDark = resolvedTheme === 'dark';

  return (
    <div className="min-h-screen bg-background text-foreground selection:bg-primary/30 font-body overflow-x-hidden">
      {/* ── Background Elements ── */}
      <div className="fixed inset-0 z-0 overflow-hidden pointer-events-none">
        <div className="absolute top-0 left-1/4 w-[500px] h-[500px] bg-primary/10 rounded-full blur-[120px] animate-pulse" />
        <div className="absolute bottom-0 right-1/4 w-[400px] h-[400px] bg-violet-600/10 rounded-full blur-[120px] animate-pulse delay-700" />

        {/* Floating Data Bits */}
        {[...Array(20)].map((_, i) => (
          <motion.div
            key={i}
            initial={{ opacity: 0, y: Math.random() * 1000 }}
            animate={{
              opacity: [0, 0.3, 0],
              y: [Math.random() * 1000, -100],
              x: [Math.random() * 100, Math.random() * -100]
            }}
            transition={{
              duration: 10 + Math.random() * 20,
              repeat: Infinity,
              ease: "linear",
              delay: Math.random() * 10
            }}
            className="absolute w-1 h-1 bg-primary rounded-full shadow-[0_0_10px_rgba(var(--primary-rgb),0.5)]"
            style={{ left: `${Math.random() * 100}%` }}
          />
        ))}
      </div>

      {/* ── Hero ── */}
      <div className="relative z-10 pt-20 pb-12">
        <div className="max-w-[1400px] mx-auto px-8">
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
            className="inline-flex items-center gap-3 px-6 py-2 rounded-full mb-10 bg-muted/30 border border-border/60 backdrop-blur-md shadow-2xl"
          >
            <div className="w-2 h-2 rounded-full bg-primary animate-ping" />
            <span className="text-foreground/60 text-[10px] font-black tracking-[0.5em] uppercase">
              {pagination.total} Live Opportunities Available
            </span>
          </motion.div>

          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-12">
            <motion.div
              initial={{ opacity: 0, y: 40 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 1, ease: [0.16, 1, 0.3, 1] }}
              className="max-w-4xl"
            >
              <h1 className="text-[clamp(3.5rem,8vw,6.5rem)] font-black tracking-[-0.05em] leading-[0.85] mb-8">
                <span className="text-foreground inline-block hover:translate-x-2 transition-transform duration-700">Browse all</span>
                <span className="bg-gradient-to-r from-primary via-violet-500 to-foreground bg-clip-text text-transparent inline-block hover:-translate-x-2 transition-transform duration-700">Tasks</span>
              </h1>
              <p className="text-lg md:text-xl text-foreground/40 leading-relaxed max-w-2xl font-medium tracking-tight">
                Access curated professional challenges from the world's most innovative companies. Build your legacy, one task at a time.
              </p>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 1, delay: 0.2 }}
              className="relative w-full lg:max-w-md"
            >
              <div className="absolute -inset-1 bg-gradient-to-r from-primary/20 to-violet-500/20 blur-xl opacity-0 group-hover:opacity-100 transition-opacity" />
              <div className="relative group">
                <Search size={20} className="absolute left-6 top-1/2 -translate-y-1/2 text-foreground/20 group-focus-within:text-primary transition-colors" />
                <input
                  type="text"
                  placeholder="Search tasks..."
                  value={search}
                  onChange={e => updateUrl({ search: e.target.value, page: 1 })}
                  className="w-full pl-16 pr-8 h-20 rounded-[32px] border border-border bg-card text-xl text-foreground placeholder:text-muted-foreground/30 focus:border-primary/50 focus:bg-muted/40 outline-none transition-all shadow-xl"
                />
              </div>
            </motion.div>
          </div>

          <motion.div
            initial={{ opacity: 0, y: 60 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, delay: 0.4 }}
            className="grid grid-cols-2 lg:grid-cols-4 gap-6 mt-20"
          >
            <StatPill value={pagination.total} label="Open Tasks" icon={<Zap size={20} />} />
            <StatPill value={platformStats.companies || '12+'} label="Leading Companies" icon={<Star size={20} />} />
            <StatPill value={platformStats.students > 1000 ? `${(platformStats.students / 1000).toFixed(1)}k` : platformStats.students || '3.4k'} label="Active Students" icon={<Users size={20} />} />
            <StatPill value="TOP 1%" label="Curation Rate" icon={<TrendingUp size={20} />} />
          </motion.div>
        </div>
      </div>

      {/* ── Body ── */}
      <div className="max-w-[1400px] mx-auto px-6 py-12 flex gap-8 items-start relative z-10">

        {/* ── Sidebar ── */}
        <AnimatePresence mode="wait">
          {sidebar ? (
            <motion.aside key="open" initial={{ opacity: 0, x: -40 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -40 }}
              transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
              className="w-[300px] flex-shrink-0 sticky top-24 z-20"
            >
              <div className="rounded-[32px] overflow-hidden bg-card border border-border shadow-2xl relative">
                {/* Side Status Bar */}
                <div className="absolute top-0 left-0 bottom-0 w-1 bg-linear-to-b from-primary/40 via-violet-500/20 to-transparent" />

                <div className="p-6 max-h-[calc(100vh-200px)] overflow-y-auto custom-scrollbar relative">
                  {/* Technical Overlay */}
                  <div className="absolute top-4 right-4 flex gap-1 opacity-20">
                    <div className="w-1 h-1 rounded-full bg-primary animate-pulse" />
                    <div className="w-1 h-1 rounded-full bg-primary animate-pulse delay-75" />
                    <div className="w-1 h-1 rounded-full bg-primary animate-pulse delay-150" />
                  </div>
                  <div className="flex items-center justify-between mb-8 pb-4 border-b border-border/50">
                    <div className="flex items-center gap-3">
                      <div className="w-8 h-8 rounded-xl bg-muted border border-border flex items-center justify-center text-primary">
                        <Filter size={14} />
                      </div>
                      <span className="text-[11px] font-black tracking-[0.3em] uppercase text-muted-foreground">Refine</span>
                    </div>
                    <motion.button type="button" onClick={() => setSidebar(false)}
                      className="w-10 h-10 rounded-xl flex items-center justify-center text-muted-foreground hover:bg-muted hover:text-foreground transition-all"
                      whileTap={{ scale: 0.9 }}>
                      <PanelLeftClose size={18} className="text-muted-foreground" />
                    </motion.button>
                  </div>
                  <FS label="Workspace" expanded={exp.workspace} onToggle={() => toggle('workspace')}>
                    {WORKSPACE_OPTS.map(o => (
                      <CB 
                        key={o.name} 
                        label={o.name} 
                        count={o.count} 
                        on={searchParams.get('workspace') === o.name} 
                        setOn={(v) => updateUrl({ workspace: v ? o.name : null, page: 1 })} 
                      />
                    ))}
                  </FS>
                  <FS label="Country" expanded={exp.country} onToggle={() => toggle('country')}>
                    {COUNTRIES.slice(0, showMoreC ? COUNTRIES.length : 5).map(o => (
                      <CB 
                        key={o.name} 
                        label={o.name} 
                        count={o.count} 
                        on={searchParams.get('country') === o.name} 
                        setOn={(v) => updateUrl({ country: v ? o.name : null, page: 1 })} 
                      />
                    ))}
                    {COUNTRIES.length > 5 && (
                      <button type="button" onClick={() => setShowMoreC(p => !p)}
                        className="text-[12px] font-semibold text-primary p-2 hover:underline w-full text-left">
                        {showMoreC ? '↑ Show less' : `↓ +${COUNTRIES.length - 5} more`}
                      </button>
                    )}
                  </FS>
                  <FS label="City" expanded={exp.city} onToggle={() => toggle('city')}>
                    {CITIES.slice(0, showMoreCi ? CITIES.length : 4).map(o => (
                      <CB 
                        key={o.name} 
                        label={o.name} 
                        count={o.count} 
                        on={searchParams.get('city') === o.name} 
                        setOn={(v) => updateUrl({ city: v ? o.name : null, page: 1 })} 
                      />
                    ))}
                    {CITIES.length > 4 && (
                      <button type="button" onClick={() => setShowMoreCi(p => !p)}
                        className="text-[12px] font-semibold text-primary p-2 hover:underline w-full text-left">
                        {showMoreCi ? '↑ Show less' : `↓ +${CITIES.length - 4} more`}
                      </button>
                    )}
                  </FS>
                  <FS label="Task Level" expanded={exp.taskLevel} onToggle={() => toggle('taskLevel')}>
                    {LEVELS.map(l => (
                      <CB 
                        key={l} 
                        label={l} 
                        on={searchParams.get('level') === l} 
                        setOn={(v) => updateUrl({ level: v ? l : null, page: 1 })} 
                      />
                    ))}
                  </FS>
                  <FS label="Category" expanded={exp.taskCategory} onToggle={() => toggle('taskCategory')} />
                  <FS label="Date Posted" expanded={exp.datePosted} onToggle={() => toggle('datePosted')} />
                </div>
              </div>
            </motion.aside>
          ) : (
            <motion.div key="closed" initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="sticky top-7 flex-shrink-0 z-20">
              <MagnetButton onClick={() => setSidebar(true)}
                className="w-11 h-11 rounded-xl flex items-center justify-center bg-card backdrop-blur-xl border border-border text-muted-foreground hover:text-primary transition-colors shadow-lg">
                <PanelLeftOpen size={17} />
              </MagnetButton>
            </motion.div>
          )}
        </AnimatePresence>

        {/* ── Cards ── */}
        <main className="flex-1 min-w-0">
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.3 }}
            className="flex flex-col md:flex-row md:items-center justify-between gap-6 mb-12">
            <div className="flex items-center gap-4">
              <div className="flex p-1 bg-muted border border-border rounded-2xl">
                <button
                  onClick={() => setView('list')}
                  className={cn(
                    "flex items-center gap-2 px-4 py-2 rounded-xl text-[10px] font-black uppercase tracking-[0.2em] transition-all",
                    view === 'list' ? "bg-card text-primary shadow-sm" : "text-muted-foreground hover:text-foreground"
                  )}
                >
                  <List size={14} /> List
                </button>
                <button
                  onClick={() => setView('grid')}
                  className={cn(
                    "flex items-center gap-2 px-4 py-2 rounded-xl text-[10px] font-black uppercase tracking-[0.2em] transition-all",
                    view === 'grid' ? "bg-card text-primary shadow-sm" : "text-muted-foreground hover:text-foreground"
                  )}
                >
                  <LayoutGrid size={14} /> Grid
                </button>
              </div>
              <div className="h-4 w-px bg-border hidden md:block" />
              <span className="text-[12px] text-muted-foreground font-medium hidden md:block">
                Showing <span className="font-bold text-foreground">{tasks.length}</span> of <span className="font-bold text-foreground">{pagination.total}</span> results
              </span>
            </div>

            <div className="flex items-center gap-4">
              <select 
                value={sort}
                onChange={(e) => updateUrl({ sort: e.target.value, page: 1 })}
                className="text-[11px] font-black uppercase tracking-[0.2em] rounded-2xl px-6 py-3 outline-none cursor-pointer bg-muted border border-border text-foreground hover:border-primary/40 transition-all appearance-none"
              >
                <option value="newest">Chronological</option>
                <option value="impact">High Impact</option>
                <option value="difficulty_high">Expert Choice</option>
                <option value="difficulty_low">Beginner Friendly</option>
              </select>
              <select 
                value={limit}
                onChange={(e) => updateUrl({ limit: e.target.value, page: 1 })}
                className="text-[11px] font-black uppercase tracking-[0.2em] rounded-2xl px-6 py-3 outline-none cursor-pointer bg-muted border border-border text-foreground hover:border-primary/40 transition-all appearance-none"
              >
                {[10, 20, 50, 100].map(l => (
                  <option key={l} value={l}>{l} Per Page</option>
                ))}
              </select>
              <div className="w-10 h-10 rounded-2xl bg-primary/10 border border-primary/20 flex items-center justify-center text-primary">
                <SlidersHorizontal size={16} />
              </div>
            </div>
          </motion.div>

          {loading ? (
            <div className="flex flex-col gap-6">
              {[1, 2, 3].map(i => (
                <motion.div key={i} className="h-[300px] rounded-[32px] bg-card border border-border relative overflow-hidden">
                  <div className="absolute inset-0 bg-linear-to-r from-transparent via-primary/5 to-transparent -translate-x-full animate-[shimmer_2s_infinite]" />
                </motion.div>
              ))}
            </div>
          ) : tasks.length === 0 ? (
            <motion.div initial={{ opacity: 0, scale: 0.9 }} animate={{ opacity: 1, scale: 1 }}
              className="flex flex-col items-center justify-center py-32 bg-card/40 border border-border rounded-[40px] border-dashed">
              <div className="w-20 h-20 rounded-3xl bg-muted border border-border flex items-center justify-center mb-6 text-muted-foreground">
                <Search size={32} />
              </div>
              <p className="text-2xl font-black text-foreground tracking-tight uppercase">No Quests Found</p>
              <p className="text-sm mt-2 text-muted-foreground font-bold tracking-[0.1em] uppercase">Try refining your search coordinates</p>
            </motion.div>
          ) : (
            <div className={cn(
              view === 'grid' ? "grid grid-cols-1 md:grid-cols-2 gap-8" : "flex flex-col gap-6"
            )}>
              {tasks.map((t, i) => (
                <TaskCard
                  key={t.id}
                  task={t}
                  index={i}
                  view={view}
                  onApply={(task) => {
                    setSelectedTask(task);
                    setIsApplyModalOpen(true);
                  }}
                />
              ))}
            </div>
          )}

          {pagination.pages > 1 && (
            <motion.div 
              initial={{ opacity: 0 }} 
              animate={{ opacity: 1 }} 
              className={cn(
                "flex items-center justify-center gap-3 mt-20 transition-opacity duration-300",
                loading ? "opacity-50 pointer-events-none" : "opacity-100"
              )}
            >
              <button
                disabled={page === 1 || loading}
                onClick={() => updateUrl({ page: page - 1 })}
                className="w-12 h-12 rounded-[18px] text-[13px] font-black flex items-center justify-center bg-card border border-border text-muted-foreground hover:bg-muted hover:text-foreground disabled:opacity-30 disabled:cursor-not-allowed"
              >
                ‹
              </button>
              
              {[...Array(pagination.pages)].map((_, i) => {
                const p = i + 1;
                // Simple logic: show first, last, and current +/- 1
                if (
                  p === 1 || 
                  p === pagination.pages || 
                  (p >= page - 1 && p <= page + 1)
                ) {
                  return (
                    <motion.button 
                      key={p} 
                      type="button"
                      onClick={() => updateUrl({ page: p })}
                      className={cn(
                        "w-12 h-12 rounded-[18px] text-[13px] font-black flex items-center justify-center transition-all duration-300",
                        p === page
                          ? 'bg-primary text-primary-foreground shadow-xl shadow-primary/20 scale-110'
                          : 'bg-card border border-border text-muted-foreground hover:bg-muted hover:text-foreground hover:border-primary/30'
                      )}
                      whileHover={{ y: -2 }}
                      whileTap={{ scale: 0.95 }}>
                      {p}
                    </motion.button>
                  );
                }
                if (p === page - 2 || p === page + 2) {
                  return <span key={p} className="text-muted-foreground/30">…</span>;
                }
                return null;
              })}

              <button
                disabled={page === pagination.pages}
                onClick={() => updateUrl({ page: page + 1 })}
                className="w-12 h-12 rounded-[18px] text-[13px] font-black flex items-center justify-center bg-card border border-border text-muted-foreground hover:bg-muted hover:text-foreground disabled:opacity-30 disabled:cursor-not-allowed"
              >
                ›
              </button>
            </motion.div>
          )}
        </main>
      </div>

      {selectedTask && (
        <ApplicationModal
          isOpen={isApplyModalOpen}
          onClose={() => setIsApplyModalOpen(false)}
          taskId={selectedTask.id}
          taskTitle={selectedTask.title}
          companyName={selectedTask.company}
          logoUrl={selectedTask.logoUrl}
          onSuccess={() => { }}
          customFields={selectedTask.customFields}
        />
      )}

      <SwipeViewCta />
    </div>
  );
}