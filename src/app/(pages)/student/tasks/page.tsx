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
import { apiGetTasks } from '@/services/task.services';
import { resolveAvatarUrl } from '@/services/profile.services';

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
  { color: '#842DFF', gradient: 'linear-gradient(135deg,#7c3aed,#4c1d95)' },
  { color: '#0EA5E9', gradient: 'linear-gradient(135deg,#0ea5e9,#0369a1)' },
  { color: '#10B981', gradient: 'linear-gradient(135deg,#10b981,#065f46)' },
  { color: '#F43F5E', gradient: 'linear-gradient(135deg,#f43f5e,#9f1239)' },
  { color: '#F59E0B', gradient: 'linear-gradient(135deg,#f59e0b,#92400e)' },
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
    companyGradient: ACCENTS[0].gradient, accentColor: ACCENTS[0].color, accentSoft: ACCENTS[0].soft,
    accentBorder: ACCENTS[0].border, accentGlow: ACCENTS[0].glow,
    location: 'Cairo, Egypt', category: 'Management', level: 'Medium',
    postedTime: '7 hours ago', applicants: 280, deadline: '1 Week',
    description: 'Create a modern landing page design for our new SaaS product. Should include hero section, features, pricing, and footer. Strong portfolio required.',
    skills: ['Design', 'Figma', 'React', 'Tailwind']
  },
  {
    id: '2', title: 'Senior Full-Stack Engineer', company: 'NovaTech', companyInitials: 'NT',
    companyGradient: ACCENTS[1].gradient, accentColor: ACCENTS[1].color, accentSoft: ACCENTS[1].soft,
    accentBorder: ACCENTS[1].border, accentGlow: ACCENTS[1].glow,
    location: 'Remote', category: 'Engineering', level: 'Hard',
    postedTime: '2 hours ago', applicants: 143, deadline: '2 Weeks',
    description: 'Build and maintain high-performance web apps using React and Node.js. Lead architecture decisions and mentor junior developers on the team.',
    skills: ['React', 'Node.js', 'TypeScript', 'AWS']
  },
  {
    id: '3', title: 'UI/UX Product Designer', company: 'PixelStudio', companyInitials: 'PS',
    companyGradient: ACCENTS[2].gradient, accentColor: ACCENTS[2].color, accentSoft: ACCENTS[2].soft,
    accentBorder: ACCENTS[2].border, accentGlow: ACCENTS[2].glow,
    location: 'Dubai, UAE', category: 'Design', level: 'Easy',
    postedTime: '1 day ago', applicants: 97, deadline: '3 Days',
    description: 'Shape the visual identity and user experience of a next-gen fintech product. Own the entire design process from research to final handoff.',
    skills: ['Figma', 'Design Systems', 'Prototyping', 'WCAG']
  },
  {
    id: '4', title: 'Data Scientist & ML Engineer', company: 'AILabs', companyInitials: 'AI',
    companyGradient: ACCENTS[3].gradient, accentColor: ACCENTS[3].color, accentSoft: ACCENTS[3].soft,
    accentBorder: ACCENTS[3].border, accentGlow: ACCENTS[3].glow,
    location: 'Riyadh, KSA', category: 'Data Science', level: 'Hard',
    postedTime: '5 hours ago', applicants: 64, deadline: '1 Week',
    description: 'Design and deploy machine learning models that power personalised recommendations, fraud detection, and real-time analytics at scale.',
    skills: ['Python', 'TensorFlow', 'SQL', 'MLflow']
  },
  {
    id: '5', title: 'Growth Marketing Specialist', company: 'ScaleUp', companyInitials: 'SU',
    companyGradient: ACCENTS[4].gradient, accentColor: ACCENTS[4].color, accentSoft: ACCENTS[4].soft,
    accentBorder: ACCENTS[4].border, accentGlow: ACCENTS[4].glow,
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
    companyGradient: a.gradient, accentColor: a.color,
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
  const sx = useSpring(x, { stiffness: 200, damping: 20 });
  const sy = useSpring(y, { stiffness: 200, damping: 20 });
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
    <motion.label className="flex items-center gap-2.5 px-2 py-[7px] rounded-xl cursor-pointer select-none"
      onClick={() => setOn(!on)}
      whileHover={{ backgroundColor: 'var(--primary-muted)' }}>
      <motion.div className="w-4 h-4 rounded-[5px] flex items-center justify-center flex-shrink-0"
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
      <span className={`text-[13px] ${on ? 'text-primary font-semibold' : 'text-muted-foreground font-normal'}`}>
        {label}
      </span>
      {count !== undefined && (
        <span className="ml-auto text-[11px] text-muted-foreground/50 font-mono">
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
        className="w-full flex items-center justify-between py-3 px-2 rounded-lg"
        whileHover={{ backgroundColor: 'var(--primary-muted)' }}>
        <span className="text-[10px] font-bold tracking-widest uppercase text-muted-foreground/60">
          {label}
        </span>
        <motion.span animate={{ rotate: expanded ? 180 : 0 }} transition={{ duration: 0.22 }}>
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
  const srx = useSpring(rx, { stiffness: 180, damping: 22 });
  const sry = useSpring(ry, { stiffness: 180, damping: 22 });

  const accentSoft = `color-mix(in srgb, ${task.accentColor} 8%, transparent)`;
  const accentBorder = `color-mix(in srgb, ${task.accentColor} 20%, transparent)`;
  const accentGlow = `color-mix(in srgb, ${task.accentColor} 15%, transparent)`;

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
      className="z-10">

      <motion.div
        animate={{
          boxShadow: hov
            ? `0 20px 56px ${accentGlow}, var(--shadow-lg)`
            : 'var(--shadow-sm)',
          y: hov ? -5 : 0,
          borderColor: hov ? accentBorder : 'var(--border)',
        }}
        transition={{ duration: 0.3, ease: [0.4, 0, 0.2, 1] }}
        className="bg-card rounded-[28px] overflow-hidden relative border border-border transition-colors duration-300">

        {/* Cursor spotlight */}
        {spotPos.vis && (
          <div className="absolute pointer-events-none z-0 inset-0 overflow-hidden rounded-[28px]">
            <div style={{
              position: 'absolute', width: 400, height: 400, borderRadius: '50%',
              background: `radial-gradient(circle, ${accentSoft} 0%, transparent 70%)`,
              left: spotPos.x - 200, top: spotPos.y - 200, pointerEvents: 'none'
            }} />
          </div>
        )}

        <div className="p-7 relative z-10">
          <div className="flex items-start gap-6">

            {/* ── Left content ── */}
            <div className="flex-1 min-w-0">

              {/* Header row: title + action icons */}
              <div className="flex items-start justify-between gap-4 mb-4">
                <div className="flex-1 min-w-0">
                  {/* Category pill */}
                  <motion.span
                    animate={{ background: hov ? accentSoft : 'var(--secondary)', color: hov ? task.accentColor : 'var(--muted-foreground)' }}
                    className="inline-flex items-center gap-2 px-3 py-1 rounded-full text-[12px] font-bold tracking-tight mb-3">
                    <motion.span animate={{ background: hov ? task.accentColor : 'var(--muted-foreground)' }}
                      className="w-1.5 h-1.5 rounded-full flex-shrink-0" />
                    {task.category}
                  </motion.span>

                  {/* Title */}
                  <motion.h3
                    animate={{ color: hov ? task.accentColor : 'var(--foreground)' }}
                    className="text-[22px] font-black tracking-tight leading-tight mb-1.5">
                    {task.title}
                  </motion.h3>

                  {/* Company + location */}
                  <div className="flex items-center gap-2 text-[14px]">
                    <span className="font-bold text-foreground/80">{task.company}</span>
                    <span className="w-1 h-1 rounded-full bg-border" />
                    <span className="flex items-center gap-1 text-muted-foreground font-medium">
                      <MapPin size={13} className="text-primary/60" />
                      {task.location}
                    </span>
                  </div>
                </div>

                {/* Action icons: bookmark + arrow */}
                <div className="flex gap-2 flex-shrink-0 pt-1">
                  {/* Bookmark */}
                  <motion.button type="button" onClick={() => setSaved(p => !p)}
                    animate={{
                      background: saved ? accentSoft : 'var(--secondary)',
                      borderColor: saved ? accentBorder : 'var(--border)',
                    }}
                    whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}
                    className="w-10 h-10 rounded-xl border border-border flex items-center justify-center cursor-pointer transition-colors">
                    <motion.div animate={{ color: saved ? task.accentColor : 'var(--muted-foreground)' }}>
                      {saved ? <BookmarkCheck size={18} /> : <Bookmark size={18} />}
                    </motion.div>
                  </motion.button>

                  {/* Arrow */}
                  <motion.div
                    animate={{
                      background: hov ? accentSoft : 'var(--secondary)',
                      borderColor: hov ? accentBorder : 'var(--border)',
                      color: hov ? task.accentColor : 'var(--muted-foreground)',
                      rotate: hov ? -45 : 0,
                    }}
                    transition={{ duration: 0.22 }}
                    className="w-10 h-10 rounded-xl border border-border flex items-center justify-center cursor-pointer">
                    <ArrowUpRight size={18} />
                  </motion.div>
                </div>
              </div>

              {/* Live posted badge */}
              <div className="flex items-center gap-2 mb-4">
                <motion.span className="w-2 h-2 rounded-full bg-emerald-500"
                  animate={{ scale: [1, 1.4, 1], opacity: [1, 0.6, 1] }}
                  transition={{ duration: 2, repeat: Infinity }} />
                <span className="text-[13px] font-bold text-emerald-500">Posted {task.postedTime}</span>
              </div>

              {/* Description */}
              <p className="text-[14px] text-muted-foreground leading-relaxed mb-5 line-clamp-2">
                {task.description}
              </p>

              {/* Skill tags */}
              <div className="flex flex-wrap gap-2 mb-6">
                {task.skills.map((s, i) => (
                  <motion.span key={i}
                    whileHover={{ background: task.accentColor, color: '#fff', borderColor: task.accentColor, y: -2 }}
                    transition={{ duration: 0.2 }}
                    style={{ borderColor: accentBorder, color: task.accentColor }}
                    className="px-3 py-1 border rounded-lg text-[12px] font-bold bg-transparent cursor-default">
                    {s}
                  </motion.span>
                ))}
              </div>

              {/* Meta row: deadline + paid + level + applicants */}
              <div className="flex flex-wrap items-center gap-5">
                {/* Deadline */}
                <div className="flex items-center gap-2">
                  <Calendar size={16} className="text-primary/60" />
                  <span className="text-[13px] font-semibold text-foreground/70">{task.deadline}</span>
                </div>

                {/* Paid badge */}
                <span className="px-3 py-1 rounded-lg bg-emerald-500/10 text-emerald-500 text-[12px] font-black uppercase tracking-wider">
                  Paid
                </span>

                {/* Level badge */}
                <span className="px-3 py-1 rounded-lg text-[12px] font-black uppercase tracking-wider flex items-center gap-1.5"
                  style={{ background: `color-mix(in srgb, ${lvl.color} 10%, transparent)`, color: lvl.color, border: `1px solid color-mix(in srgb, ${lvl.color} 20%, transparent)` }}>
                  <Zap size={11} /> {lvl.label}
                </span>

                {/* Applicants */}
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
              {/* Company avatar */}
              <motion.div
                animate={{ scale: hov ? 1.05 : 1, boxShadow: hov ? `0 10px 30px ${accentGlow}` : 'var(--shadow-md)' }}
                transition={{ duration: 0.3 }}
                style={{ background: task.companyGradient }}
                className="w-24 h-24 rounded-[32px] flex items-center justify-center text-[28px] font-black text-white overflow-hidden shadow-xl">
                {task.logoUrl ? <img src={task.logoUrl} alt={task.company} className="w-full h-full object-cover" /> : task.companyInitials}
              </motion.div>

              {/* Apply / Applied button */}
              <AnimatePresence mode="wait">
                {applied ? (
                  <motion.div key="done"
                    initial={{ scale: 0.8, opacity: 0 }} animate={{ scale: 1, opacity: 1 }} exit={{ scale: 0.8, opacity: 0 }}
                    className="w-48 h-12 rounded-xl bg-emerald-500 text-white flex items-center justify-center gap-2 text-[14px] font-black shadow-lg shadow-emerald-500/20">
                    <CheckCircle size={18} /> Applied!
                  </motion.div>
                ) : (
                  <MagBtn key="apply" onClick={() => setApplied(true)}
                    style={{ background: task.accentColor }}
                    className="!w-48 !h-12 !rounded-xl text-white shadow-xl flex items-center justify-center gap-2 !border-none">
                    <span className="font-black text-[14px]">Apply Now</span>
                    <motion.div animate={{ x: hov ? 3 : 0, rotate: hov ? -45 : 0 }}>
                      <ArrowUpRight size={18} />
                    </motion.div>
                  </MagBtn>
                )}
              </AnimatePresence>
            </div>
          </div>
        </div>
      </motion.div>
    </motion.div>
  );
}

// ─── Stat Pill ────────────────────────────────────────────────────────────────

function StatPill({ icon, value, label }: { icon: React.ReactNode; value: string | number; label: string }) {
  return (
    <motion.div className="bg-secondary/40 border border-border/50 rounded-2xl p-4 flex items-center gap-3 backdrop-blur-md"
      whileHover={{ backgroundColor: 'var(--secondary)', borderColor: 'var(--border)', y: -2 }}
      transition={{ duration: 0.2 }}>
      <div className="w-10 h-10 rounded-xl bg-primary/10 flex items-center justify-center text-primary flex-shrink-0">
        {icon}
      </div>
      <div>
        <div className="text-[20px] font-black leading-none text-foreground">{value}</div>
        <div className="text-[11px] font-bold text-muted-foreground/60 uppercase tracking-wider mt-1">{label}</div>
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
    <div className="min-h-screen bg-background text-foreground transition-colors duration-500 font-inter">
      <style>{`
        input::placeholder{color:var(--muted-foreground)!important;opacity:0.5}
        select option{background:var(--card)}
      `}</style>

      {/* Animated blobs */}
      <div className="fixed inset-0 pointer-events-none z-0 overflow-hidden">
        <motion.div animate={{ scale: [1, 1.14, 1], opacity: isDark ? [0.15, 0.25, 0.15] : [0.05, 0.1, 0.05] }} transition={{ duration: 9, repeat: Infinity, ease: 'easeInOut' }}
          className="absolute w-[700px] h-[700px] rounded-full blur-[100px]"
          style={{ background: isDark ? 'radial-gradient(circle,rgba(132,45,255,0.3) 0%,transparent 70%)' : 'radial-gradient(circle,rgba(132,45,255,0.15) 0%,transparent 70%)', top: '-18%', left: '-10%' }} />
        <motion.div animate={{ scale: [1, 1.1, 1], opacity: isDark ? [0.1, 0.2, 0.1] : [0.03, 0.08, 0.03] }} transition={{ duration: 11, repeat: Infinity, ease: 'easeInOut', delay: 2 }}
          className="absolute w-[500px] h-[500px] rounded-full blur-[100px]"
          style={{ background: isDark ? 'radial-gradient(circle,rgba(14,165,233,0.2) 0%,transparent 70%)' : 'radial-gradient(circle,rgba(14,165,233,0.1) 0%,transparent 70%)', top: '-8%', right: '2%' }} />
        <div className="absolute inset-0"
          style={{
            backgroundImage: `radial-gradient(${isDark ? 'rgba(255,255,255,0.03)' : 'rgba(0,0,0,0.02)'} 1px,transparent 1px)`,
            backgroundSize: '32px 32px',
            WebkitMaskImage: 'radial-gradient(ellipse 80% 80% at 50% 50%,black 40%,transparent 100%)'
          }} />
      </div>

      {/* ── Hero ── */}
      <div className="relative z-10 border-b border-border/50">
        <div className="max-w-[1320px] mx-auto px-11 py-14">
          <motion.div initial={{ opacity: 0, y: -12 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5 }}
            className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full mb-7 bg-primary/10 border border-primary/20 text-primary text-[11px] font-bold tracking-widest uppercase">
            <Sparkles size={11} /> {filtered.length} Live Opportunities
          </motion.div>

          <div className="flex flex-wrap items-end justify-between gap-10">
            <motion.div initial={{ opacity: 0, x: -28 }} animate={{ opacity: 1, x: 0 }} transition={{ duration: 0.65, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}>
              <h1 className="text-[clamp(40px,5vw,64px)] font-black tracking-tight leading-[1.05] mb-4">
                <span className="text-foreground">Discover Your<br />Next </span>
                <span className="bg-gradient-to-r from-violet-400 via-primary to-sky-400 bg-clip-text text-transparent">Challenge.</span>
              </h1>
              <p className="text-base text-muted-foreground leading-relaxed max-w-[480px]">
                Curated tasks from top companies. Apply in seconds, grow your skills, and build the career you actually want.
              </p>
            </motion.div>

            <motion.div initial={{ opacity: 0, x: 28 }} animate={{ opacity: 1, x: 0 }} transition={{ duration: 0.65, delay: 0.15 }}
              className="relative flex-1 max-w-[380px] min-w-[260px]">
              <Search size={16} className="absolute left-4 top-1/2 -translate-y-1/2 text-muted-foreground pointer-events-none" />
              <input type="text" placeholder="Search tasks, skills, companies…" value={search} onChange={e => setSearch(e.target.value)}
                className="input-premium w-full pl-11 !h-14 !rounded-2xl" />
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
      <div className="max-w-[1320px] mx-auto px-11 py-8 flex gap-7 items-start relative z-10">

        {/* ── Sidebar ── */}
        <AnimatePresence mode="wait">
          {sidebar ? (
            <motion.aside key="open" initial={{ opacity: 0, x: -24 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -28 }}
              transition={{ duration: 0.28, ease: [0.4, 0, 0.2, 1] }}
              className="w-[260px] flex-shrink-0 sticky top-7 z-20">
              <div className="rounded-[28px] overflow-hidden bg-card/80 backdrop-blur-2xl border border-border shadow-xl">
                <div className="h-1 bg-gradient-to-r from-transparent via-primary/50 to-transparent" />
                <div className="p-4 max-h-[calc(100vh-200px)] overflow-y-auto custom-scrollbar">
                  <div className="flex items-center justify-between mb-4 pb-3 border-b border-border/50">
                    <div className="flex items-center gap-2">
                      <SlidersHorizontal size={14} className="text-primary" />
                      <span className="text-[11px] font-bold tracking-widest uppercase text-primary">Filters</span>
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
                <motion.div key={i} className="h-[200px] rounded-[28px] bg-secondary/40 border border-border/50 animate-pulse" />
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