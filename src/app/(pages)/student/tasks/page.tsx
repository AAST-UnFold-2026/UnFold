'use client';
import React, { useState, useEffect, useRef, useCallback } from 'react';
import { useTheme } from 'next-themes';
import { motion, AnimatePresence, useMotionValue, useSpring } from 'framer-motion';
import {
  Search, SlidersHorizontal, MapPin, Users, Clock, Calendar,
  ChevronDown, PanelLeftClose, PanelLeftOpen, ArrowUpRight,
  Sparkles, Briefcase, TrendingUp, Star, X, Zap,
  CheckCircle, Bookmark, BookmarkCheck,
} from 'lucide-react';
import { apiGetTasks, apiApplyToTask } from '@/services/task.services';
import { resolveAvatarUrl } from '@/services/profile.services';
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
}

interface ExpandedSections {
  workspace: boolean; country: boolean; city: boolean;
  taskLevel: boolean; taskCategory: boolean; datePosted: boolean;
}

// ─── Accent Palettes (one per card slot) ─────────────────────────────────────

const ACCENTS = [
  { border: 'border-primary/20', bg: 'bg-primary/5', text: 'text-primary' },
  { border: 'border-violet-500/20', bg: 'bg-violet-500/5', text: 'text-violet-500' },
  { border: 'border-fuchsia-500/20', bg: 'bg-fuchsia-500/5', text: 'text-fuchsia-500' },
  { border: 'border-blue-500/20', bg: 'bg-blue-500/5', text: 'text-blue-500' },
];

const LEVEL_CFG = {
  Easy: { color: 'var(--success)', label: 'Easy' },
  Medium: { color: 'var(--warning)', label: 'Medium' },
  Hard: { color: 'var(--error)', label: 'Hard' },
};

// ─── Demo data ────────────────────────────────────────────────────────────────

const DEMO: Task[] = [
  {
    id: '1', title: 'Operation Coordinator', company: 'TechCorp', companyInitials: 'TC',
    companyGradient: '#842DFF', accentColor: '#842DFF', accentSoft: '#842DFF',
    accentBorder: '#842DFF', accentGlow: '#842DFF',
    location: 'Cairo, Egypt', category: 'Management', level: 'Medium',
    postedTime: '7 hours ago', applicants: 280, deadline: '1 Week',
    description: 'Create a modern landing page design for our new SaaS product. Should include hero section, features, pricing, and footer. Strong portfolio required.',
    skills: ['Design', 'Figma', 'React', 'Tailwind']
  },
  {
    id: '2', title: 'Senior Full-Stack Engineer', company: 'NovaTech', companyInitials: 'NT',
    companyGradient: '#0EA5E9', accentColor: '#0EA5E9', accentSoft: '#0EA5E9',
    accentBorder: '#0EA5E9', accentGlow: '#0EA5E9',
    location: 'Remote', category: 'Engineering', level: 'Hard',
    postedTime: '2 hours ago', applicants: 143, deadline: '2 Weeks',
    description: 'Build and maintain high-performance web apps using React and Node.js. Lead architecture decisions and mentor junior developers on the team.',
    skills: ['React', 'Node.js', 'TypeScript', 'AWS']
  },
  {
    id: '3', title: 'UI/UX Product Designer', company: 'PixelStudio', companyInitials: 'PS',
    companyGradient: '#10B981', accentColor: '#10B981', accentSoft: '#10B981',
    accentBorder: '#10B981', accentGlow: '#10B981',
    location: 'Dubai, UAE', category: 'Design', level: 'Easy',
    postedTime: '1 day ago', applicants: 97, deadline: '3 Days',
    description: 'Shape the visual identity and user experience of a next-gen fintech product. Own the entire design process from research to final handoff.',
    skills: ['Figma', 'Design Systems', 'Prototyping', 'WCAG']
  },
  {
    id: '4', title: 'Data Scientist & ML Engineer', company: 'AILabs', companyInitials: 'AI',
    companyGradient: '#F43F5E', accentColor: '#F43F5E', accentSoft: '#F43F5E',
    accentBorder: '#F43F5E', accentGlow: '#F43F5E',
    location: 'Riyadh, KSA', category: 'Data Science', level: 'Hard',
    postedTime: '5 hours ago', applicants: 64, deadline: '1 Week',
    description: 'Design and deploy machine learning models that power personalised recommendations, fraud detection, and real-time analytics at scale.',
    skills: ['Python', 'TensorFlow', 'SQL', 'MLflow']
  },
  {
    id: '5', title: 'Growth Marketing Specialist', company: 'ScaleUp', companyInitials: 'SU',
    companyGradient: '#F59E0B', accentColor: '#F59E0B', accentSoft: '#F59E0B',
    accentBorder: '#F59E0B', accentGlow: '#F59E0B',
    location: 'Remote', category: 'Marketing', level: 'Medium',
    postedTime: '3 days ago', applicants: 211, deadline: '2 Weeks',
    description: 'Drive user acquisition and retention through data-driven campaigns across paid, organic, and referral channels for a fast-growing SaaS startup.',
    skills: ['SEO', 'Paid Ads', 'Analytics', 'Copywriting']
  },
];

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
  const company = t.companyName ?? 'Company';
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
  };
}

// ─── Magnetic Button ──────────────────────────────────────────────────────────

function MagBtn({
  children, onClick, style, className,
}: { children: React.ReactNode; onClick?: () => void; style?: React.CSSProperties; className?: string }) {
  const ref = useRef<HTMLButtonElement>(null);
  const x = useMotionValue(0); const y = useMotionValue(0);
  const sx = useSpring(x, { stiffness: 500, damping: 35 });
  const sy = useSpring(y, { stiffness: 500, damping: 35 });
  const onMove = useCallback((e: React.MouseEvent) => {
    if (!ref.current) return;
    const r = ref.current.getBoundingClientRect();
    x.set((e.clientX - r.left - r.width / 2) * 0.28);
    y.set((e.clientY - r.top - r.height / 2) * 0.28);
  }, [x, y]);
  return (
    <motion.button ref={ref} type="button" onClick={onClick}
      style={{ x: sx, y: sy, ...style }} className={`btn-primary ${className}`}
      onMouseMove={onMove} onMouseLeave={() => { x.set(0); y.set(0); }}
      whileTap={{ scale: 0.95 }}>
      {children}
    </motion.button>
  );
}

// ─── Checkbox ─────────────────────────────────────────────────────────────────

function CB({ label, count, on, setOn }: { label: string; count?: number; on: boolean; setOn: (v: boolean) => void }) {
  return (
    <motion.label className="flex items-center gap-2.5 px-2 py-1.5 rounded-xl cursor-pointer select-none"
      onClick={() => setOn(!on)}
      whileHover={{ backgroundColor: 'color-mix(in srgb, var(--primary) 8%, transparent)' }}>
      <motion.div className="w-4 h-4 rounded-sm flex items-center justify-center flex-shrink-0"
        animate={on
          ? { background: 'var(--primary)', borderColor: 'var(--primary)', scale: 1.05 }
          : { background: 'transparent', borderColor: 'var(--border)', scale: 1 }}
        style={{ border: '1.5px solid var(--border)' }}
        transition={{ duration: 0.15 }}>
        <AnimatePresence>
          {on && (
            <motion.svg initial={{ scale: 0 }} animate={{ scale: 1 }} exit={{ scale: 0 }}
              viewBox="0 0 8 8" style={{ width: 9, height: 9 }} fill="none" stroke="white" strokeWidth="1.8">
              <polyline points="1,4 3,6 7,2" />
            </motion.svg>
          )}
        </AnimatePresence>
      </motion.div>
      <span className={`text-sm ${on ? 'text-primary font-bold' : 'text-muted-foreground font-medium'}`}>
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
    <div className="border-b border-border">
      <motion.button type="button" onClick={onToggle}
        className="w-full flex items-center justify-between py-3 px-2 rounded-xl"
        whileHover={{ backgroundColor: 'color-mix(in srgb, var(--primary) 5%, transparent)' }}>
        <span className="text-[10px] font-black tracking-[0.4em] uppercase text-muted-foreground/60">
          {label}
        </span>
        <motion.span animate={{ rotate: expanded ? 180 : 0 }} transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}>
          <ChevronDown size={13} className="text-muted-foreground/40" />
        </motion.span>
      </motion.button>
      <AnimatePresence initial={false}>
        {expanded && (
          <motion.div initial={{ height: 0, opacity: 0 }} animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }} transition={{ duration: 0.22, ease: [0.4, 0, 0.2, 1] }}
            style={{ overflow: 'hidden' }}>
            <div className="pb-2 space-y-0.5">{children}</div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

// ─── Task Card ────────────────────────────────────────────────────────────────

function TaskCard({ task, index }: { task: Task; index: number }) {
  const lvl = LEVEL_CFG[task.level];
  const [hov, setHov] = useState(false);
  const [applied, setApplied] = useState(false);
  const [saved, setSaved] = useState(false);
  const [spotPos, setSpotPos] = useState({ x: 0, y: 0, vis: false });
  const cardRef = useRef<HTMLDivElement>(null);
  const rx = useMotionValue(0); const ry = useMotionValue(0);
  const srx = useSpring(rx, { stiffness: 500, damping: 35 });
  const sry = useSpring(ry, { stiffness: 500, damping: 35 });

  const onMove = (e: React.MouseEvent) => {
    if (!cardRef.current) return;
    const r = cardRef.current.getBoundingClientRect();
    rx.set(-((e.clientY - r.top) / r.height - 0.5) * 4);
    ry.set(((e.clientX - r.left) / r.width - 0.5) * 4);
    setSpotPos({ x: e.clientX - r.left, y: e.clientY - r.top, vis: true });
  };

  return (
    <motion.div ref={cardRef}
      initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, delay: index * 0.09, ease: [0.22, 1, 0.36, 1] }}
      style={{ rotateX: srx, rotateY: sry, transformStyle: 'preserve-3d', perspective: 1400 }}
      onMouseMove={onMove}
      onMouseEnter={() => setHov(true)}
      onMouseLeave={() => { setHov(false); rx.set(0); ry.set(0); setSpotPos(p => ({ ...p, vis: false })); }}
      whileTap={{ scale: 0.98 }}
      className="group relative flex flex-col gap-6 overflow-hidden rounded-2xl border border-border bg-card p-6 shadow-elevated transition-all duration-normal hover:border-primary/40 hover:shadow-floating">

        {/* Cursor spotlight */}
        {spotPos.vis && (
          <div className="absolute pointer-events-none z-0 inset-0 overflow-hidden rounded-2xl">
            <div style={{
              position: 'absolute', width: 400, height: 400, borderRadius: '50%',
              background: `radial-gradient(circle, var(--primary-muted) 0%, transparent 70%)`,
              left: spotPos.x - 200, top: spotPos.y - 200, pointerEvents: 'none'
            }} />
          </div>
        )}

        <div className="p-7 relative z-10">
          <div className="flex items-start gap-6">

            {/* ── Left content ── */}
            <div className="flex-1 min-w-0">
              <div className="flex items-center gap-2 mb-2">
                <span className="inline-flex items-center rounded-full bg-primary/10 px-2.5 py-0.5 text-[10px] font-black uppercase tracking-[0.2em] text-primary">
                  {task.level}
                </span>
                <span className="text-[10px] font-black uppercase tracking-[0.2em] text-muted-foreground/40">
                  ID: {task.id.slice(0, 8)}
                </span>
              </div>
              <h3 className="font-display text-2xl font-black tracking-tight text-foreground line-clamp-1">
                {task.title}
              </h3>
              <p className="mt-1 text-sm text-muted-foreground line-clamp-2 leading-relaxed">
                {task.description}
              </p>

              {/* Skill tags */}
              <div className="flex flex-wrap gap-2 mt-6 mb-6">
                {task.skills.map((s, i) => (
                  <span key={i}
                    className="px-3 py-1 border border-border rounded-lg text-[12px] font-bold bg-secondary cursor-default">
                    {s}
                  </span>
                ))}
              </div>

              {/* Meta row: deadline + paid + level + applicants */}
              <div className="flex flex-wrap items-center gap-5">
                <div className="flex items-center gap-2">
                  <Calendar size={16} className="text-primary/60" />
                  <span className="text-[13px] font-semibold text-foreground/70">{task.deadline}</span>
                </div>
                <div className="flex items-center gap-2">
                  <Users size={16} className="text-primary/60" />
                  <span className="text-[13px] font-semibold text-foreground/70">
                    {task.applicants} Applicants
                  </span>
                </div>
              </div>
            </div>

            {/* ── Right column: avatar + apply ── */}
            <div className="flex flex-col items-center gap-5 pt-1">
              <motion.div
                className="w-24 h-24 rounded-2xl flex items-center justify-center text-[28px] font-black text-white overflow-hidden shadow-xl"
                style={{ background: task.companyGradient }}>
                {task.logoUrl ? <img src={task.logoUrl} alt={task.company} className="w-full h-full object-cover" /> : task.companyInitials}
              </motion.div>

              <AnimatePresence mode="wait">
                {applied ? (
                  <motion.div key="done"
                    initial={{ scale: 0.8, opacity: 0 }} animate={{ scale: 1, opacity: 1 }} exit={{ scale: 0.8, opacity: 0 }}
                    className="w-48 h-12 rounded-xl bg-success-500 text-white flex items-center justify-center gap-2 text-[14px] font-black shadow-lg shadow-success-500/20">
                    <CheckCircle size={18} /> Applied!
                  </motion.div>
                ) : (
                  <MagBtn key="apply" onClick={async () => {
                    try {
                      await apiApplyToTask(task.id);
                      setApplied(true);
                      toast.success("Application submitted!");
                    } catch (err: any) {
                      toast.error(err.message || "Failed to apply");
                    }
                  }}
                    className="!w-48 !h-12 !rounded-xl text-white shadow-xl flex items-center justify-center gap-2 !border-none">
                    <span className="font-black text-[14px]">Apply Now</span>
                  </MagBtn>
                )}
              </AnimatePresence>

              <Link href={`/student/tasks-details?id=${task.id}`} className="w-full">
                <button className="w-48 h-12 rounded-xl border border-border bg-secondary/50 text-foreground/60 text-[12px] font-black uppercase tracking-[0.2em] hover:bg-secondary hover:text-primary transition-all flex items-center justify-center gap-2">
                  View Details <ArrowUpRight size={14} />
                </button>
              </Link>
            </div>
          </div>
        </div>
    </motion.div>
  );
}

// ─── Stat Pill ────────────────────────────────────────────────────────────────

function StatPill({ icon, value, label }: { icon: React.ReactNode; value: string | number; label: string }) {
  return (
    <motion.div className="bg-card border border-border rounded-2xl p-4 flex items-center gap-4 shadow-elevated"
      whileHover={{ y: -2, boxShadow: 'var(--shadow-floating)', borderColor: 'var(--primary-muted)' }}
      transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}>
      <div className="w-10 h-10 rounded-xl bg-primary/10 flex items-center justify-center text-primary flex-shrink-0 border border-border/50">
        {icon}
      </div>
      <div>
        <div className="font-display text-xl font-black leading-none text-foreground">{value}</div>
        <div className="text-[10px] font-black text-muted-foreground/40 uppercase tracking-[0.4em] mt-1.5">{label}</div>
      </div>
    </motion.div>
  );
}

// ─── Page ─────────────────────────────────────────────────────────────────────

export default function AllTasksPage() {
  const { theme, resolvedTheme } = useTheme();
  const [mounted, setMounted] = useState(false);
  const [tasks, setTasks] = useState<Task[]>(DEMO);
  const [loading, setLoading] = useState(false);
  const [search, setSearch] = useState('');
  const [sidebar, setSidebar] = useState(true);
  const [showMoreC, setShowMoreC] = useState(false);
  const [showMoreCi, setShowMoreCi] = useState(false);
  const [exp, setExp] = useState<ExpandedSections>({
    workspace: true, country: false, city: false,
    taskLevel: true, taskCategory: false, datePosted: false,
  });

  const [activeFilters, setActiveFilters] = useState<Record<string, boolean>>({});

  useEffect(() => setMounted(true), []);

  const WORKSPACE_OPTS = [{ name: 'On-Site', count: 40 }, { name: 'Remote', count: 25 }, { name: 'Hybrid', count: 10 }];
  const COUNTRIES = ['Egypt', 'Saudi Arabia', 'United Arab Emirates', 'Kuwait', 'Oman', 'Qatar', 'Lebanon', 'Turkey', 'France', 'Japan'].map((n, i) => ({ name: n, count: [15, 12, 10, 8, 6, 5, 4, 7, 5, 4][i] }));
  const CITIES = ['Cairo', 'Giza', 'Alexandria', 'Luxor', 'Aswan', 'Hurghada', 'Sharm El-Sheikh'].map((n, i) => ({ name: n, count: [12, 8, 6, 4, 3, 5, 7][i] }));
  const LEVELS: Task['level'][] = ['Easy', 'Medium', 'Hard'];

  useEffect(() => {
    (async () => {
      setLoading(true);
      try {
        const data: RawTask[] = await apiGetTasks();
        if (data?.length) setTasks(data.map(mapRaw));
      } catch { }
      finally { setLoading(false); }
    })();
  }, []);

  const toggle = (k: keyof ExpandedSections) => setExp(p => ({ ...p, [k]: !p[k] }));

  const filtered = tasks.filter(t => {
    if (!search) return true;
    const q = search.toLowerCase();
    return t.title.toLowerCase().includes(q) || t.company.toLowerCase().includes(q) ||
      t.category.toLowerCase().includes(q) || t.skills.some(s => s.toLowerCase().includes(q));
  });

  if (!mounted) return <div className="min-h-screen bg-background" />;

  const isDark = resolvedTheme === 'dark';

  return (
    <div className="min-h-screen bg-background text-foreground transition-colors duration-normal font-body">
      {/* ── Hero ── */}
      <div className="relative z-10 border-b border-border">
        <div className="max-w-[1400px] mx-auto px-6 py-12">
          <motion.div initial={{ opacity: 0, y: -12 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5 }}
            className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full mb-7 bg-primary/10 border border-primary/20 text-primary text-[10px] font-black tracking-[0.4em] uppercase">
            <Sparkles size={11} /> {filtered.length} Live Opportunities
          </motion.div>

          <div className="flex flex-wrap items-end justify-between gap-10">
            <motion.div initial={{ opacity: 0, x: -28 }} animate={{ opacity: 1, x: 0 }} transition={{ duration: 0.65, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}>
              <h1 className="font-display text-[clamp(2.5rem,6vw,4rem)] font-black tracking-tight leading-[1.05] mb-4">
                <span className="text-foreground">Discover Your<br />Next </span>
                <span className="bg-gradient-to-r from-primary via-violet-500 to-accent bg-clip-text text-transparent">Challenge.</span>
              </h1>
              <p className="text-sm text-muted-foreground leading-relaxed max-w-[480px]">
                Curated tasks from top companies. Apply in seconds, grow your skills, and build the career you actually want.
              </p>
            </motion.div>

            <motion.div initial={{ opacity: 0, x: 28 }} animate={{ opacity: 1, x: 0 }} transition={{ duration: 0.65, delay: 0.15 }}
              className="relative flex-1 max-w-[380px] min-w-[260px]">
              <Search size={16} className="absolute left-4 top-1/2 -translate-y-1/2 text-muted-foreground pointer-events-none" />
              <input type="text" placeholder="Search tasks, skills, companies…" value={search} onChange={e => setSearch(e.target.value)}
                className="w-full pl-11 h-12 rounded-xl border border-border bg-card/50 px-4 py-3 text-sm focus:border-primary/40 focus:ring-2 focus:ring-primary/10 outline-none transition-all" />
            </motion.div>
          </div>

          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6, delay: 0.25 }}
            className="grid grid-cols-[repeat(auto-fit,minmax(180px,1fr))] gap-3 mt-9 pt-9 border-t border-border/50">
            <StatPill value={filtered.length} label="Active Tasks" icon={<Briefcase size={15} />} />
            <StatPill value="12+" label="Top Companies" icon={<Star size={15} />} />
            <StatPill value="340+" label="Total Applicants" icon={<Users size={15} />} />
            <StatPill value="98%" label="Satisfaction Rate" icon={<TrendingUp size={15} />} />
          </motion.div>
        </div>
      </div>

      {/* ── Body ── */}
        <div className="max-w-[1400px] mx-auto px-6 py-12 flex gap-8 items-start relative z-10">

        {/* ── Sidebar ── */}
        <AnimatePresence mode="wait">
          {sidebar ? (
            <motion.aside key="open" initial={{ opacity: 0, x: -24 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -28 }}
              transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
              className="w-[280px] flex-shrink-0 sticky top-24 z-20">
              <div className="rounded-2xl overflow-hidden bg-card border border-border shadow-overlay">
                <div className="h-1 bg-linear-to-r from-transparent via-primary/30 to-transparent" />
                <div className="p-4 max-h-[calc(100vh-200px)] overflow-y-auto custom-scrollbar">
                  <div className="flex items-center justify-between mb-4 pb-3 border-b border-border">
                    <div className="flex items-center gap-2">
                      <SlidersHorizontal size={14} className="text-primary" />
                      <span className="text-[10px] font-black tracking-[0.4em] uppercase text-primary">Filters</span>
                    </div>
                    <motion.button type="button" onClick={() => setSidebar(false)}
                      className="w-8 h-8 rounded-lg flex items-center justify-center text-muted-foreground/50 hover:bg-primary/10 hover:text-primary transition-colors"
                      whileTap={{ scale: 0.9 }}>
                      <PanelLeftClose size={14} />
                    </motion.button>
                  </div>
                  <FS label="Workspace" expanded={exp.workspace} onToggle={() => toggle('workspace')}>
                    {WORKSPACE_OPTS.map(o => <CB key={o.name} label={o.name} count={o.count} on={!!activeFilters[`workspace-${o.name}`]} setOn={(v) => setActiveFilters(p => ({ ...p, [`workspace-${o.name}`]: v }))} />)}
                  </FS>
                  <FS label="Country" expanded={exp.country} onToggle={() => toggle('country')}>
                    {COUNTRIES.slice(0, showMoreC ? COUNTRIES.length : 5).map(o => <CB key={o.name} label={o.name} count={o.count} on={!!activeFilters[`country-${o.name}`]} setOn={(v) => setActiveFilters(p => ({ ...p, [`country-${o.name}`]: v }))} />)}
                    {COUNTRIES.length > 5 && (
                      <button type="button" onClick={() => setShowMoreC(p => !p)}
                        className="text-[12px] font-semibold text-primary p-2 hover:underline w-full text-left">
                        {showMoreC ? '↑ Show less' : `↓ +${COUNTRIES.length - 5} more`}
                      </button>
                    )}
                  </FS>
                  <FS label="City" expanded={exp.city} onToggle={() => toggle('city')}>
                    {CITIES.slice(0, showMoreCi ? CITIES.length : 4).map(o => <CB key={o.name} label={o.name} count={o.count} on={!!activeFilters[`city-${o.name}`]} setOn={(v) => setActiveFilters(p => ({ ...p, [`city-${o.name}`]: v }))} />)}
                    {CITIES.length > 4 && (
                      <button type="button" onClick={() => setShowMoreCi(p => !p)}
                        className="text-[12px] font-semibold text-primary p-2 hover:underline w-full text-left">
                        {showMoreCi ? '↑ Show less' : `↓ +${CITIES.length - 4} more`}
                      </button>
                    )}
                  </FS>
                  <FS label="Task Level" expanded={exp.taskLevel} onToggle={() => toggle('taskLevel')}>
                    {LEVELS.map(l => <CB key={l} label={l} on={!!activeFilters[`level-${l}`]} setOn={(v) => setActiveFilters(p => ({ ...p, [`level-${l}`]: v }))} />)}
                  </FS>
                  <FS label="Category" expanded={exp.taskCategory} onToggle={() => toggle('taskCategory')} />
                  <FS label="Date Posted" expanded={exp.datePosted} onToggle={() => toggle('datePosted')} />
                </div>
              </div>
            </motion.aside>
          ) : (
            <motion.div key="closed" initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="sticky top-7 flex-shrink-0 z-20">
              <MagBtn onClick={() => setSidebar(true)}
                className="w-11 h-11 rounded-xl flex items-center justify-center bg-card/80 backdrop-blur-xl border border-border text-muted-foreground/60 hover:text-primary transition-colors shadow-lg">
                <PanelLeftOpen size={17} />
              </MagBtn>
            </motion.div>
          )}
        </AnimatePresence>

        {/* ── Cards ── */}
        <main className="flex-1 min-w-0">
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.3 }}
            className="flex items-center justify-between mb-6">
            <div className="flex items-center gap-3">
              <span className="text-[14px] text-muted-foreground font-medium">
                Showing <span className="font-bold text-foreground">{filtered.length}</span> results
              </span>
              <AnimatePresence>
                {search && (
                  <motion.div initial={{ scale: 0.8, opacity: 0 }} animate={{ scale: 1, opacity: 1 }} exit={{ scale: 0.8, opacity: 0 }}
                    className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-primary/10 border border-primary/20 text-primary text-[12px] font-bold">
                    <Search size={10} /> "{search}"
                    <button type="button" onClick={() => setSearch('')}
                      className="opacity-60 hover:opacity-100 transition-opacity ml-1">
                      <X size={10} />
                    </button>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
            <select className="text-[13px] font-bold rounded-xl px-4 py-2 outline-none cursor-pointer bg-secondary/50 border border-border text-foreground/70 hover:border-primary/30 transition-all">
              <option>Most Recent</option>
              <option>Most Applied</option>
              <option>Deadline Soon</option>
            </select>
          </motion.div>

          {loading ? (
            <div className="flex flex-col gap-4">
              {[1, 2, 3].map(i => (
                <motion.div key={i} className="h-[200px] rounded-2xl bg-secondary/40 border border-border/50 animate-pulse" />
              ))}
            </div>
          ) : filtered.length === 0 ? (
            <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}
              className="flex flex-col items-center justify-center py-20">
              <div className="w-16 h-16 rounded-2xl bg-secondary flex items-center justify-center mb-4">
                <Search size={32} className="text-muted-foreground/30" />
              </div>
              <p className="text-[18px] font-black text-foreground/60">No tasks match</p>
              <p className="text-[14px] mt-1 text-muted-foreground/40">Try different keywords or clear your filters</p>
            </motion.div>
          ) : (
            <div className="flex flex-col gap-4">
              {filtered.map((t, i) => <TaskCard key={t.id} task={t} index={i} />)}
            </div>
          )}

          {!loading && filtered.length > 0 && (
            <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.5 }}
              className="flex items-center justify-center gap-2 mt-12">
              {['‹', '1', '2', '3', '…', '›'].map((p, i) => (
                <motion.button key={i} type="button"
                  className={`w-10 h-10 rounded-xl text-[14px] font-black flex items-center justify-center cursor-pointer transition-all ${
                    p === '1'
                      ? 'bg-primary text-white shadow-lg shadow-primary/30'
                      : 'bg-secondary/50 border border-border text-muted-foreground hover:bg-secondary hover:text-foreground'
                  }`}
                  whileTap={{ scale: 0.95 }}>
                  {p}
                </motion.button>
              ))}
            </motion.div>
          )}
        </main>
      </div>
    </div>
  );
}