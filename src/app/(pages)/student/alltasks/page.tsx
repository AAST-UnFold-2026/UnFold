'use client';
import React, { useState, useEffect, useRef, useCallback } from 'react';
import { motion, AnimatePresence, useMotionValue, useSpring } from 'framer-motion';
import {
  Search, SlidersHorizontal, MapPin, Users, Clock, Calendar,
  ChevronDown, PanelLeftClose, PanelLeftOpen, ArrowUpRight,
  Sparkles, Briefcase, TrendingUp, Star, X, Zap,
  CheckCircle, Bookmark, BookmarkCheck,
} from 'lucide-react';
import { apiGetTasks } from '@/services/task.services';

// ─── Types ───────────────────────────────────────────────────────────────────

interface RawTask {
  _id: string; title: string; careerField?: string; storyPoints?: number;
  deadline?: string; description?: string; tags?: string[];
  applicantsCount?: number; location?: string; createdAt?: string;
  companyName?: string;
}

interface Task {
  id: string; title: string; company: string; companyInitials: string;
  companyGradient: string; accentColor: string; accentSoft: string;
  accentBorder: string; accentGlow: string;
  location: string; category: string;
  level: 'Easy' | 'Medium' | 'Hard';
  postedTime: string; description: string;
  skills: string[]; applicants: number; deadline: string;
}

interface ExpandedSections {
  workspace: boolean; country: boolean; city: boolean;
  taskLevel: boolean; taskCategory: boolean; datePosted: boolean;
}

// ─── Accent Palettes (one per card slot) ─────────────────────────────────────

const ACCENTS = [
  { color:'#842DFF', soft:'#f2effe', border:'rgba(132,45,255,.22)', glow:'rgba(176,119,255,.55)', gradient:'linear-gradient(135deg,#7c3aed,#4c1d95)', textDark:'#5b12cc' },
  { color:'#0EA5E9', soft:'#eff9ff', border:'rgba(14,165,233,.22)',  glow:'rgba(14,165,233,.45)',  gradient:'linear-gradient(135deg,#0ea5e9,#0369a1)', textDark:'#0c2a40'  },
  { color:'#10B981', soft:'#ecfdf5', border:'rgba(16,185,129,.22)',  glow:'rgba(16,185,129,.45)',  gradient:'linear-gradient(135deg,#10b981,#065f46)', textDark:'#064e3b'  },
  { color:'#F43F5E', soft:'#fff1f2', border:'rgba(244,63,94,.22)',   glow:'rgba(244,63,94,.45)',   gradient:'linear-gradient(135deg,#f43f5e,#9f1239)', textDark:'#881337'  },
  { color:'#F59E0B', soft:'#fffbeb', border:'rgba(245,158,11,.22)',  glow:'rgba(245,158,11,.45)',  gradient:'linear-gradient(135deg,#f59e0b,#92400e)', textDark:'#78350f'  },
];

const LEVEL_CFG = {
  Easy:   { color:'#10B981', bg:'rgba(16,185,129,.1)',  border:'rgba(16,185,129,.25)', label:'Easy'   },
  Medium: { color:'#F59E0B', bg:'rgba(245,158,11,.1)',  border:'rgba(245,158,11,.25)', label:'Medium' },
  Hard:   { color:'#F43F5E', bg:'rgba(244,63,94,.1)',   border:'rgba(244,63,94,.25)',  label:'Hard'   },
};

// ─── Demo data ────────────────────────────────────────────────────────────────

const DEMO: Task[] = [
  { id:'1', title:'Operation Coordinator', company:'TechCorp', companyInitials:'TC',
    companyGradient:ACCENTS[0].gradient, accentColor:ACCENTS[0].color, accentSoft:ACCENTS[0].soft,
    accentBorder:ACCENTS[0].border, accentGlow:ACCENTS[0].glow,
    location:'Cairo, Egypt', category:'Management', level:'Medium',
    postedTime:'7 hours ago', applicants:280, deadline:'1 Week',
    description:'Create a modern landing page design for our new SaaS product. Should include hero section, features, pricing, and footer. Strong portfolio required.',
    skills:['Design','Figma','React','Tailwind'] },
  { id:'2', title:'Senior Full-Stack Engineer', company:'NovaTech', companyInitials:'NT',
    companyGradient:ACCENTS[1].gradient, accentColor:ACCENTS[1].color, accentSoft:ACCENTS[1].soft,
    accentBorder:ACCENTS[1].border, accentGlow:ACCENTS[1].glow,
    location:'Remote', category:'Engineering', level:'Hard',
    postedTime:'2 hours ago', applicants:143, deadline:'2 Weeks',
    description:'Build and maintain high-performance web apps using React and Node.js. Lead architecture decisions and mentor junior developers on the team.',
    skills:['React','Node.js','TypeScript','AWS'] },
  { id:'3', title:'UI/UX Product Designer', company:'PixelStudio', companyInitials:'PS',
    companyGradient:ACCENTS[2].gradient, accentColor:ACCENTS[2].color, accentSoft:ACCENTS[2].soft,
    accentBorder:ACCENTS[2].border, accentGlow:ACCENTS[2].glow,
    location:'Dubai, UAE', category:'Design', level:'Easy',
    postedTime:'1 day ago', applicants:97, deadline:'3 Days',
    description:'Shape the visual identity and user experience of a next-gen fintech product. Own the entire design process from research to final handoff.',
    skills:['Figma','Design Systems','Prototyping','WCAG'] },
  { id:'4', title:'Data Scientist & ML Engineer', company:'AILabs', companyInitials:'AI',
    companyGradient:ACCENTS[3].gradient, accentColor:ACCENTS[3].color, accentSoft:ACCENTS[3].soft,
    accentBorder:ACCENTS[3].border, accentGlow:ACCENTS[3].glow,
    location:'Riyadh, KSA', category:'Data Science', level:'Hard',
    postedTime:'5 hours ago', applicants:64, deadline:'1 Week',
    description:'Design and deploy machine learning models that power personalised recommendations, fraud detection, and real-time analytics at scale.',
    skills:['Python','TensorFlow','SQL','MLflow'] },
  { id:'5', title:'Growth Marketing Specialist', company:'ScaleUp', companyInitials:'SU',
    companyGradient:ACCENTS[4].gradient, accentColor:ACCENTS[4].color, accentSoft:ACCENTS[4].soft,
    accentBorder:ACCENTS[4].border, accentGlow:ACCENTS[4].glow,
    location:'Remote', category:'Marketing', level:'Medium',
    postedTime:'3 days ago', applicants:211, deadline:'2 Weeks',
    description:'Drive user acquisition and retention through data-driven campaigns across paid, organic, and referral channels for a fast-growing SaaS startup.',
    skills:['SEO','Paid Ads','Analytics','Copywriting'] },
];

// ─── Helpers ──────────────────────────────────────────────────────────────────

function deriveLevel(pts?: number): Task['level'] {
  if ((pts ?? 0) >= 8) return 'Hard';
  if ((pts ?? 0) >= 3) return 'Medium';
  return 'Easy';
}

function mapRaw(t: RawTask, i: number): Task {
  const idx = i % ACCENTS.length;
  const a   = ACCENTS[idx];
  const lvl = deriveLevel(t.storyPoints);
  const company = t.companyName ?? 'Company';
  const initials = company.split(' ').slice(0, 2).map(w => w[0]).join('').toUpperCase();
  return {
    id: t._id, title: t.title, company, companyInitials: initials,
    companyGradient: a.gradient, accentColor: a.color, accentSoft: a.soft,
    accentBorder: a.border, accentGlow: a.glow,
    location: t.location ?? 'Remote', category: t.careerField ?? 'General',
    level: lvl, postedTime: t.createdAt
      ? new Date(t.createdAt).toLocaleDateString('en-GB', { day: 'numeric', month: 'short' }) : '—',
    description: t.description ?? '', skills: t.tags ?? [],
    applicants: t.applicantsCount ?? 0,
    deadline: t.deadline
      ? new Date(t.deadline).toLocaleDateString('en-GB', { day: 'numeric', month: 'short' }) : '1 Week',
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
      style={{ x: sx, y: sy, ...style }} className={className}
      onMouseMove={onMove} onMouseLeave={() => { x.set(0); y.set(0); }}
      whileTap={{ scale: 0.95 }}>
      {children}
    </motion.button>
  );
}

// ─── Checkbox ─────────────────────────────────────────────────────────────────

function CB({ label, count }: { label: string; count?: number }) {
  const [on, setOn] = useState(false);
  return (
    <motion.label className="flex items-center gap-2.5 px-2 py-[7px] rounded-xl cursor-pointer select-none"
      onClick={() => setOn(p => !p)}
      whileHover={{ backgroundColor: 'rgba(132,45,255,0.06)' }}>
      <motion.div className="w-4 h-4 rounded-[5px] flex items-center justify-center flex-shrink-0"
        animate={on
          ? { background: '#842DFF', borderColor: '#842DFF', scale: 1.05 }
          : { background: 'transparent', borderColor: 'rgba(0,0,0,0.2)', scale: 1 }}
        style={{ border: '1.5px solid rgba(0,0,0,0.2)' }}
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
      <span style={{ fontSize: 13, color: on ? '#5b21b6' : 'rgba(0,0,0,0.58)', fontWeight: on ? 600 : 400 }}>
        {label}
      </span>
      {count !== undefined && (
        <span className="ml-auto" style={{ fontSize: 11, color: 'rgba(0,0,0,0.28)', fontFamily: 'monospace' }}>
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
    <div style={{ borderBottom: '1px solid rgba(0,0,0,0.07)' }}>
      <motion.button type="button" onClick={onToggle}
        className="w-full flex items-center justify-between py-3 px-2"
        whileHover={{ backgroundColor: 'rgba(132,45,255,0.04)' }}>
        <span style={{ fontSize: 10, fontWeight: 700, letterSpacing: '0.11em', textTransform: 'uppercase', color: 'rgba(0,0,0,0.4)' }}>
          {label}
        </span>
        <motion.span animate={{ rotate: expanded ? 180 : 0 }} transition={{ duration: 0.22 }}>
          <ChevronDown size={13} style={{ color: 'rgba(0,0,0,0.3)' }} />
        </motion.span>
      </motion.button>
      <AnimatePresence initial={false}>
        {expanded && (
          <motion.div initial={{ height: 0, opacity: 0 }} animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }} transition={{ duration: 0.22, ease: [0.4, 0, 0.2, 1] }}
            style={{ overflow: 'hidden' }}>
            <div style={{ paddingBottom: 8 }}>{children}</div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

// ─── Task Card ────────────────────────────────────────────────────────────────

function TaskCard({ task, index }: { task: Task; index: number }) {
  const lvl = LEVEL_CFG[task.level];
  const [hov, setHov]           = useState(false);
  const [applied, setApplied]   = useState(false);
  const [saved, setSaved]       = useState(false);
  const [spotPos, setSpotPos]   = useState({ x: 0, y: 0, vis: false });
  const cardRef = useRef<HTMLDivElement>(null);
  const rx = useMotionValue(0); const ry = useMotionValue(0);
  const srx = useSpring(rx, { stiffness: 180, damping: 22 });
  const sry = useSpring(ry, { stiffness: 180, damping: 22 });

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
      onMouseLeave={() => { setHov(false); rx.set(0); ry.set(0); setSpotPos(p => ({ ...p, vis: false })); }}>

      <motion.div
        animate={{
          boxShadow: hov
            ? `0 20px 56px ${task.accentGlow}, 0 4px 20px rgba(0,0,0,0.07), 0 0 0 1.5px ${task.accentBorder}`
            : '0 2px 16px rgba(0,0,0,0.06), 0 0 0 1px rgba(0,0,0,0.05)',
          y: hov ? -5 : 0,
        }}
        transition={{ duration: 0.3, ease: [0.4, 0, 0.2, 1] }}
        style={{ background: '#fff', borderRadius: 22, overflow: 'hidden', position: 'relative',
          border: '1px solid rgba(0,0,0,0.055)' }}>

        {/* Cursor spotlight */}
        {spotPos.vis && (
          <div style={{ position: 'absolute', pointerEvents: 'none', zIndex: 0, inset: 0, overflow: 'hidden', borderRadius: 22 }}>
            <div style={{ position: 'absolute', width: 300, height: 300, borderRadius: '50%',
              background: `radial-gradient(circle, ${task.accentSoft === '#f2effe' ? 'rgba(132,45,255,0.06)' : 'rgba(14,165,233,0.05)'} 0%, transparent 70%)`,
              left: spotPos.x - 150, top: spotPos.y - 150, pointerEvents: 'none' }} />
          </div>
        )}

        {/* Top shimmer */}
        <motion.div style={{ position: 'absolute', top: 0, left: 0, right: 0, height: 2.5, zIndex: 3,
          background: `linear-gradient(90deg, transparent, ${task.accentColor}88, transparent)` }}
          animate={{ opacity: hov ? 1 : 0.3 }} transition={{ duration: 0.3 }} />

        {/* Left accent bar */}
        <motion.div style={{ position: 'absolute', top: 0, left: 0, bottom: 0, width: 3.5, zIndex: 3,
          background: task.accentColor, borderRadius: '22px 0 0 22px' }}
          animate={{ opacity: hov ? 1 : 0 }} transition={{ duration: 0.28 }} />

        <div style={{ padding: '26px 28px 24px', position: 'relative', zIndex: 1 }}>
          <div style={{ display: 'flex', alignItems: 'flex-start', gap: 22 }}>

            {/* ── Left content ── */}
            <div style={{ flex: 1, minWidth: 0 }}>

              {/* Header row: title + action icons */}
              <div style={{ display: 'flex', alignItems: 'flex-start', justifyContent: 'space-between', gap: 14, marginBottom: 6 }}>
                <div style={{ flex: 1, minWidth: 0 }}>
                  {/* Category pill */}
                  <motion.span
                    animate={{ background: hov ? task.accentSoft : '#f8f5ff', color: hov ? task.accentColor : '#7c3aed' }}
                    style={{ display: 'inline-flex', alignItems: 'center', gap: 6, padding: '5px 13px',
                      borderRadius: 14, fontSize: 12, fontWeight: 700, letterSpacing: '0.02em', marginBottom: 9 }}>
                    <motion.span animate={{ background: hov ? task.accentColor : '#7c3aed' }}
                      style={{ width: 6, height: 6, borderRadius: '50%', flexShrink: 0 }} />
                    {task.category}
                  </motion.span>

                  {/* Title */}
                  <motion.h3
                    animate={{ color: hov ? task.accentColor : '#1a0a35' }}
                    style={{ fontSize: 21, fontWeight: 800, letterSpacing: '-0.03em', lineHeight: 1.22,
                      marginBottom: 5, transition: 'color 0.2s' }}>
                    {task.title}
                  </motion.h3>

                  {/* Company + location */}
                  <div style={{ display: 'flex', alignItems: 'center', gap: 7, fontSize: 14, marginBottom: 2 }}>
                    <span style={{ fontWeight: 700, color: '#111' }}>{task.company}</span>
                    <span style={{ width: 3, height: 3, borderRadius: '50%', background: '#ccc', flexShrink: 0 }} />
                    <span style={{ display: 'flex', alignItems: 'center', gap: 3, color: 'rgba(0,0,0,0.45)', fontWeight: 500 }}>
                      <MapPin size={12} style={{ color: task.accentColor, flexShrink: 0 }} />
                      {task.location}
                    </span>
                  </div>
                </div>

                {/* Action icons: bookmark + arrow */}
                <div style={{ display: 'flex', gap: 7, flexShrink: 0, paddingTop: 2 }}>
                  {/* Bookmark */}
                  <motion.button type="button" onClick={() => setSaved(p => !p)}
                    animate={{
                      background: saved ? task.accentSoft : '#fafafa',
                      borderColor: saved ? task.accentBorder : 'rgba(0,0,0,0.1)',
                    }}
                    whileHover={{ scale: 1.08 }} whileTap={{ scale: 0.93 }}
                    style={{ width: 38, height: 38, borderRadius: 11, border: '1.5px solid rgba(0,0,0,0.1)',
                      display: 'flex', alignItems: 'center', justifyContent: 'center', cursor: 'pointer' }}>
                    <motion.div animate={{ color: saved ? task.accentColor : 'rgba(0,0,0,0.38)' }}>
                      {saved ? <BookmarkCheck size={16} /> : <Bookmark size={16} />}
                    </motion.div>
                  </motion.button>

                  {/* Arrow */}
                  <motion.div
                    animate={{
                      background: hov ? task.accentSoft : '#faf8ff',
                      borderColor: hov ? task.accentBorder : 'rgba(132,45,255,0.2)',
                      color: hov ? task.accentColor : 'rgba(132,45,255,0.45)',
                      rotate: hov ? -45 : 0,
                    }}
                    transition={{ duration: 0.22 }}
                    style={{ width: 38, height: 38, borderRadius: 11, border: '1.5px solid rgba(132,45,255,0.2)',
                      display: 'flex', alignItems: 'center', justifyContent: 'center', cursor: 'pointer' }}>
                    <ArrowUpRight size={16} />
                  </motion.div>
                </div>
              </div>

              {/* Live posted badge */}
              <div style={{ display: 'flex', alignItems: 'center', gap: 6, marginBottom: 10 }}>
                <motion.span style={{ width: 7, height: 7, borderRadius: '50%', background: '#11C21A', flexShrink: 0 }}
                  animate={{ scale: [1, 1.4, 1], opacity: [1, 0.65, 1] }}
                  transition={{ duration: 2, repeat: Infinity }} />
                <span style={{ fontSize: 13, fontWeight: 500, color: '#11C21A' }}>Posted {task.postedTime}</span>
              </div>

              {/* Description */}
              <p style={{ fontSize: 13.5, fontWeight: 400, color: 'rgba(0,0,0,0.52)', lineHeight: 1.65,
                marginBottom: 16, display: '-webkit-box', WebkitLineClamp: 2, WebkitBoxOrient: 'vertical', overflow: 'hidden' }}>
                {task.description}
              </p>

              {/* Divider */}
              <div style={{ height: 1, background: 'rgba(0,0,0,0.06)', marginBottom: 14 }} />

              {/* Skill tags */}
              <div style={{ display: 'flex', flexWrap: 'wrap', gap: 6, marginBottom: 16 }}>
                {task.skills.map((s, i) => (
                  <motion.span key={i}
                    whileHover={{ background: task.accentColor, color: '#fff', borderColor: task.accentColor, y: -1 }}
                    transition={{ duration: 0.16 }}
                    style={{ padding: '5px 13px', border: `1.5px solid ${task.accentBorder}`,
                      borderRadius: 9, fontSize: 12, fontWeight: 600, color: task.accentColor.replace('FF', 'CC'),
                      background: 'transparent', cursor: 'default', display: 'inline-block' }}>
                    {s}
                  </motion.span>
                ))}
              </div>

              {/* Meta row: deadline + paid + level + applicants */}
              <div style={{ display: 'flex', alignItems: 'center', gap: 18, flexWrap: 'wrap' }}>
                {/* Deadline */}
                <div style={{ display: 'flex', alignItems: 'center', gap: 5 }}>
                  <Calendar size={17} style={{ color: task.accentColor, flexShrink: 0 }} />
                  <span style={{ fontSize: 13, fontWeight: 500, color: 'rgba(30,10,80,0.68)' }}>{task.deadline}</span>
                </div>

                {/* Paid badge */}
                <span style={{ padding: '5px 14px', borderRadius: 9, background: 'rgba(181,255,248,0.65)',
                  color: '#0f6e56', fontSize: 13, fontWeight: 700 }}>
                  Paid
                </span>

                {/* Level badge */}
                <span style={{ padding: '5px 12px', borderRadius: 9, fontSize: 12, fontWeight: 700,
                  background: lvl.bg, color: lvl.color, border: `1px solid ${lvl.border}`,
                  display: 'inline-flex', alignItems: 'center', gap: 4 }}>
                  <Zap size={11} /> {lvl.label}
                </span>

                {/* Applicants */}
                <div style={{ display: 'flex', alignItems: 'center', gap: 5 }}>
                  <Users size={17} style={{ color: task.accentColor, flexShrink: 0 }} />
                  <span style={{ fontSize: 13, fontWeight: 500, color: 'rgba(30,10,80,0.68)' }}>
                    {task.applicants} Applicants
                  </span>
                </div>
              </div>
            </div>

            {/* ── Right column: avatar + apply ── */}
            <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 18, flexShrink: 0, paddingTop: 2 }}>
              {/* Company avatar */}
              <motion.div
                animate={{ scale: hov ? 1.07 : 1, boxShadow: hov ? `0 10px 30px ${task.accentGlow}` : '0 3px 14px rgba(0,0,0,0.12)' }}
                transition={{ duration: 0.3 }}
                style={{ width: 90, height: 90, borderRadius: '50%', background: task.companyGradient,
                  display: 'flex', alignItems: 'center', justifyContent: 'center',
                  fontSize: 24, fontWeight: 900, color: '#fff', letterSpacing: '-0.03em', flexShrink: 0 }}>
                {task.companyInitials}
              </motion.div>

              {/* Apply / Applied button */}
              <AnimatePresence mode="wait">
                {applied ? (
                  <motion.div key="done"
                    initial={{ scale: 0.8, opacity: 0 }} animate={{ scale: 1, opacity: 1 }} exit={{ scale: 0.8, opacity: 0 }}
                    style={{ width: 196, height: 46, borderRadius: 18, background: '#10B981',
                      display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 8,
                      boxShadow: '0 6px 22px rgba(16,185,129,0.4)', color: '#fff', fontSize: 14, fontWeight: 700 }}>
                    <CheckCircle size={17} /> Applied!
                  </motion.div>
                ) : (
                  <MagBtn key="apply" onClick={() => setApplied(true)}
                    style={{ width: 196, height: 46, borderRadius: 18, background: task.accentColor,
                      boxShadow: `2px 4px 18px 4px ${task.accentGlow}`,
                      display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 7,
                      fontSize: 14, fontWeight: 700, color: '#fff', border: 'none', cursor: 'pointer',
                      letterSpacing: '0.02em' }}>
                    <motion.span animate={{ x: hov ? 2 : 0 }}>Apply Now</motion.span>
                    <motion.div animate={{ x: hov ? 3 : 0, rotate: hov ? -45 : 0 }} transition={{ duration: 0.2 }}>
                      <ArrowUpRight size={16} color="#fff" />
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
    <motion.div style={{ background: 'rgba(255,255,255,0.08)', border: '1px solid rgba(255,255,255,0.13)',
      borderRadius: 16, padding: '13px 20px', backdropFilter: 'blur(12px)',
      display: 'flex', alignItems: 'center', gap: 12 }}
      whileHover={{ background: 'rgba(255,255,255,0.13)', borderColor: 'rgba(255,255,255,0.22)' }}
      transition={{ duration: 0.2 }}>
      <div style={{ width: 36, height: 36, borderRadius: 10, background: 'rgba(255,255,255,0.14)',
        display: 'flex', alignItems: 'center', justifyContent: 'center', color: '#fff', flexShrink: 0 }}>
        {icon}
      </div>
      <div>
        <div style={{ fontSize: 21, fontWeight: 900, color: '#fff', lineHeight: 1 }}>{value}</div>
        <div style={{ fontSize: 11, color: 'rgba(255,255,255,0.5)', marginTop: 2 }}>{label}</div>
      </div>
    </motion.div>
  );
}

// ─── Page ─────────────────────────────────────────────────────────────────────

export default function AllTasksPage() {
  const [tasks, setTasks]           = useState<Task[]>(DEMO);
  const [loading, setLoading]       = useState(false);
  const [search, setSearch]         = useState('');
  const [sidebar, setSidebar]       = useState(true);
  const [showMoreC, setShowMoreC]   = useState(false);
  const [showMoreCi, setShowMoreCi] = useState(false);
  const [exp, setExp] = useState<ExpandedSections>({
    workspace: true, country: false, city: false,
    taskLevel: true, taskCategory: false, datePosted: false,
  });

  const WORKSPACE_OPTS = [{ name: 'On-Site', count: 40 }, { name: 'Remote', count: 25 }, { name: 'Hybrid', count: 10 }];
  const COUNTRIES = ['Egypt','Saudi Arabia','United Arab Emirates','Kuwait','Oman','Qatar','Lebanon','Turkey','France','Japan'].map((n,i) => ({ name: n, count: [15,12,10,8,6,5,4,7,5,4][i] }));
  const CITIES    = ['Cairo','Giza','Alexandria','Luxor','Aswan','Hurghada','Sharm El-Sheikh'].map((n,i) => ({ name: n, count: [12,8,6,4,3,5,7][i] }));
  const LEVELS: Task['level'][] = ['Easy', 'Medium', 'Hard'];

  useEffect(() => {
    (async () => {
      setLoading(true);
      try {
        const data: RawTask[] = await apiGetTasks();
        if (data?.length) setTasks(data.map(mapRaw));
      } catch {}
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

  return (
    <div style={{ minHeight: '100vh', background: 'linear-gradient(145deg,#0d0118 0%,#130a2a 42%,#0a0d1f 100%)', fontFamily: "'Inter',sans-serif" }}>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700;800;900&display=swap');
        *{box-sizing:border-box}
        body{font-family:'Inter',sans-serif!important}
        input::placeholder{color:rgba(255,255,255,0.25)!important}
        ::-webkit-scrollbar{width:4px}
        ::-webkit-scrollbar-track{background:transparent}
        ::-webkit-scrollbar-thumb{background:rgba(255,255,255,0.12);border-radius:4px}
        select option{background:#1a0a35}
      `}</style>

      {/* Animated blobs */}
      <div style={{ position: 'fixed', inset: 0, pointerEvents: 'none', zIndex: 0, overflow: 'hidden' }}>
        <motion.div animate={{ scale: [1,1.14,1], opacity: [0.5,0.7,0.5] }} transition={{ duration: 9, repeat: Infinity, ease: 'easeInOut' }}
          style={{ position: 'absolute', width: 700, height: 700, borderRadius: '50%', background: 'radial-gradient(circle,rgba(132,45,255,0.17) 0%,transparent 70%)', top: '-18%', left: '-10%' }} />
        <motion.div animate={{ scale: [1,1.1,1], opacity: [0.35,0.55,0.35] }} transition={{ duration: 11, repeat: Infinity, ease: 'easeInOut', delay: 2 }}
          style={{ position: 'absolute', width: 500, height: 500, borderRadius: '50%', background: 'radial-gradient(circle,rgba(14,165,233,0.11) 0%,transparent 70%)', top: '-8%', right: '2%' }} />
        <motion.div animate={{ scale: [1,1.2,1], opacity: [0.3,0.48,0.3] }} transition={{ duration: 13, repeat: Infinity, ease: 'easeInOut', delay: 4 }}
          style={{ position: 'absolute', width: 380, height: 380, borderRadius: '50%', background: 'radial-gradient(circle,rgba(244,63,94,0.09) 0%,transparent 70%)', bottom: '8%', right: '18%' }} />
        <div style={{ position: 'absolute', inset: 0,
          backgroundImage: 'radial-gradient(rgba(255,255,255,0.05) 1px,transparent 1px)',
          backgroundSize: '32px 32px',
          WebkitMaskImage: 'radial-gradient(ellipse 80% 80% at 50% 50%,black 40%,transparent 100%)' }} />
      </div>

      {/* ── Hero ── */}
      <div style={{ position: 'relative', zIndex: 10, borderBottom: '1px solid rgba(255,255,255,0.07)' }}>
        <div style={{ maxWidth: 1320, margin: '0 auto', padding: '52px 44px 44px' }}>
          <motion.div initial={{ opacity: 0, y: -12 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5 }}
            style={{ display: 'inline-flex', alignItems: 'center', gap: 8, padding: '7px 16px', borderRadius: 999,
              marginBottom: 28, background: 'rgba(132,45,255,0.14)', border: '1px solid rgba(132,45,255,0.32)',
              color: '#C4B5FD', fontSize: 11, fontWeight: 700, letterSpacing: '0.1em', textTransform: 'uppercase' }}>
            <Sparkles size={11} /> {filtered.length} Live Opportunities
          </motion.div>

          <div style={{ display: 'flex', alignItems: 'flex-end', justifyContent: 'space-between', gap: 40, flexWrap: 'wrap' }}>
            <motion.div initial={{ opacity: 0, x: -28 }} animate={{ opacity: 1, x: 0 }} transition={{ duration: 0.65, delay: 0.1, ease: [0.22,1,0.36,1] }}>
              <h1 style={{ fontSize: 'clamp(40px,5vw,64px)', fontWeight: 900, letterSpacing: '-0.04em', lineHeight: 1.05, marginBottom: 16 }}>
                <span style={{ color: '#fff' }}>Discover Your<br/>Next </span>
                <span style={{ background: 'linear-gradient(125deg,#C084FC,#842DFF 40%,#38BDF8)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent' }}>Challenge.</span>
              </h1>
              <p style={{ fontSize: 16, color: 'rgba(255,255,255,0.42)', lineHeight: 1.75, maxWidth: 480 }}>
                Curated tasks from top companies. Apply in seconds, grow your skills, and build the career you actually want.
              </p>
            </motion.div>

            <motion.div initial={{ opacity: 0, x: 28 }} animate={{ opacity: 1, x: 0 }} transition={{ duration: 0.65, delay: 0.15 }}
              style={{ position: 'relative', flex: 1, maxWidth: 380, minWidth: 260 }}>
              <Search size={16} style={{ position: 'absolute', left: 16, top: '50%', transform: 'translateY(-50%)', color: 'rgba(255,255,255,0.28)', pointerEvents: 'none' }} />
              <input type="text" placeholder="Search tasks, skills, companies…" value={search} onChange={e => setSearch(e.target.value)}
                style={{ width: '100%', paddingLeft: 44, paddingRight: 16, paddingTop: 14, paddingBottom: 14,
                  borderRadius: 18, background: 'rgba(255,255,255,0.07)', border: '1.5px solid rgba(255,255,255,0.11)',
                  color: '#fff', fontSize: 14, outline: 'none', letterSpacing: '-0.01em', backdropFilter: 'blur(12px)' }}
                onFocus={e => { e.currentTarget.style.borderColor = 'rgba(132,45,255,0.55)'; e.currentTarget.style.background = 'rgba(255,255,255,0.1)'; }}
                onBlur={e => { e.currentTarget.style.borderColor = 'rgba(255,255,255,0.11)'; e.currentTarget.style.background = 'rgba(255,255,255,0.07)'; }} />
            </motion.div>
          </div>

          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6, delay: 0.25 }}
            style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit,minmax(180px,1fr))', gap: 12, marginTop: 36, paddingTop: 36, borderTop: '1px solid rgba(255,255,255,0.07)' }}>
            <StatPill value={filtered.length} label="Active Tasks"      icon={<Briefcase size={15} />} />
            <StatPill value="12+"             label="Top Companies"     icon={<Star size={15} />} />
            <StatPill value="340+"            label="Total Applicants"  icon={<Users size={15} />} />
            <StatPill value="98%"             label="Satisfaction Rate" icon={<TrendingUp size={15} />} />
          </motion.div>
        </div>
      </div>

      {/* ── Body ── */}
      <div style={{ maxWidth: 1320, margin: '0 auto', padding: '32px 44px', display: 'flex', gap: 28, alignItems: 'flex-start', position: 'relative', zIndex: 10 }}>

        {/* ── Sidebar ── */}
        <AnimatePresence mode="wait">
          {sidebar ? (
            <motion.aside key="open" initial={{ opacity: 0, x: -24 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -28 }}
              transition={{ duration: 0.28, ease: [0.4,0,0.2,1] }}
              style={{ width: 240, flexShrink: 0, position: 'sticky', top: 28 }}>
              <div style={{ borderRadius: 24, overflow: 'hidden', background: 'rgba(255,255,255,0.97)',
                border: '1px solid rgba(132,45,255,0.12)', boxShadow: '0 8px 40px rgba(0,0,0,0.18)' }}>
                <div style={{ height: 2, background: 'linear-gradient(90deg,transparent,rgba(132,45,255,0.7),transparent)' }} />
                <div style={{ padding: '16px 14px', maxHeight: 'calc(100vh - 200px)', overflowY: 'auto' }}>
                  <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: 16, paddingBottom: 12, borderBottom: '1px solid rgba(0,0,0,0.07)' }}>
                    <div style={{ display: 'flex', alignItems: 'center', gap: 7 }}>
                      <SlidersHorizontal size={14} style={{ color: '#842DFF' }} />
                      <span style={{ fontSize: 11, fontWeight: 700, letterSpacing: '0.1em', textTransform: 'uppercase', color: '#5b21b6' }}>Filters</span>
                    </div>
                    <motion.button type="button" onClick={() => setSidebar(false)}
                      style={{ width: 28, height: 28, borderRadius: 8, display: 'flex', alignItems: 'center', justifyContent: 'center', color: 'rgba(0,0,0,0.35)', background: 'transparent', border: 'none', cursor: 'pointer' }}
                      whileHover={{ background: '#f2effe', color: '#842DFF' }}>
                      <PanelLeftClose size={14} />
                    </motion.button>
                  </div>
                  <FS label="Workspace"   expanded={exp.workspace}    onToggle={() => toggle('workspace')}>
                    {WORKSPACE_OPTS.map(o => <CB key={o.name} label={o.name} count={o.count} />)}
                  </FS>
                  <FS label="Country" expanded={exp.country} onToggle={() => toggle('country')}>
                    {COUNTRIES.slice(0, showMoreC ? COUNTRIES.length : 5).map(o => <CB key={o.name} label={o.name} count={o.count} />)}
                    {COUNTRIES.length > 5 && (
                      <button type="button" onClick={() => setShowMoreC(p => !p)}
                        style={{ fontSize: 12, fontWeight: 600, color: '#842DFF', padding: '4px 8px', background: 'none', border: 'none', cursor: 'pointer', width: '100%', textAlign: 'left' }}>
                        {showMoreC ? '↑ Show less' : `↓ +${COUNTRIES.length - 5} more`}
                      </button>
                    )}
                  </FS>
                  <FS label="City" expanded={exp.city} onToggle={() => toggle('city')}>
                    {CITIES.slice(0, showMoreCi ? CITIES.length : 4).map(o => <CB key={o.name} label={o.name} count={o.count} />)}
                    {CITIES.length > 4 && (
                      <button type="button" onClick={() => setShowMoreCi(p => !p)}
                        style={{ fontSize: 12, fontWeight: 600, color: '#842DFF', padding: '4px 8px', background: 'none', border: 'none', cursor: 'pointer', width: '100%', textAlign: 'left' }}>
                        {showMoreCi ? '↑ Show less' : `↓ +${CITIES.length - 4} more`}
                      </button>
                    )}
                  </FS>
                  <FS label="Task Level" expanded={exp.taskLevel} onToggle={() => toggle('taskLevel')}>
                    {LEVELS.map(l => <CB key={l} label={l} />)}
                  </FS>
                  <FS label="Category"    expanded={exp.taskCategory} onToggle={() => toggle('taskCategory')} />
                  <FS label="Date Posted" expanded={exp.datePosted}   onToggle={() => toggle('datePosted')} />
                </div>
              </div>
            </motion.aside>
          ) : (
            <motion.div key="closed" initial={{ opacity: 0 }} animate={{ opacity: 1 }} style={{ position: 'sticky', top: 28, flexShrink: 0 }}>
              <MagBtn onClick={() => setSidebar(true)}
                style={{ width: 44, height: 44, borderRadius: 14, display: 'flex', alignItems: 'center', justifyContent: 'center',
                  background: 'rgba(255,255,255,0.09)', border: '1px solid rgba(255,255,255,0.13)', color: 'rgba(255,255,255,0.55)', cursor: 'pointer' }}>
                <PanelLeftOpen size={17} />
              </MagBtn>
            </motion.div>
          )}
        </AnimatePresence>

        {/* ── Cards ── */}
        <main style={{ flex: 1, minWidth: 0 }}>
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.3 }}
            style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: 24 }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
              <span style={{ fontSize: 14, color: 'rgba(255,255,255,0.38)' }}>
                <span style={{ fontWeight: 700, color: '#fff' }}>{filtered.length}</span> tasks found
              </span>
              <AnimatePresence>
                {search && (
                  <motion.div initial={{ scale: 0.8, opacity: 0 }} animate={{ scale: 1, opacity: 1 }} exit={{ scale: 0.8, opacity: 0 }}
                    style={{ display: 'inline-flex', alignItems: 'center', gap: 6, padding: '5px 12px', borderRadius: 999,
                      background: 'rgba(132,45,255,0.15)', border: '1px solid rgba(132,45,255,0.3)', color: '#C4B5FD', fontSize: 12, fontWeight: 600 }}>
                    <Search size={10} /> "{search}"
                    <button type="button" onClick={() => setSearch('')}
                      style={{ opacity: 0.6, cursor: 'pointer', background: 'none', border: 'none', color: 'inherit', display: 'flex', alignItems: 'center', marginLeft: 2 }}>
                      <X size={10} />
                    </button>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
            <select style={{ fontSize: 13, borderRadius: 12, padding: '9px 14px', outline: 'none', cursor: 'pointer',
              background: 'rgba(255,255,255,0.08)', border: '1px solid rgba(255,255,255,0.11)', color: 'rgba(255,255,255,0.52)' }}>
              <option>Most Recent</option>
              <option>Most Applied</option>
              <option>Deadline Soon</option>
            </select>
          </motion.div>

          {loading ? (
            <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
              {[1,2,3].map(i => (
                <motion.div key={i} style={{ height: 220, borderRadius: 22, background: 'rgba(255,255,255,0.05)', border: '1px solid rgba(255,255,255,0.07)' }}
                  animate={{ opacity: [0.5, 0.75, 0.5] }} transition={{ duration: 1.8, repeat: Infinity, delay: i * 0.2 }} />
              ))}
            </div>
          ) : filtered.length === 0 ? (
            <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}
              style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', padding: '80px 0' }}>
              <Search size={48} style={{ marginBottom: 16, opacity: 0.25, color: 'rgba(255,255,255,0.6)' }} />
              <p style={{ fontSize: 18, fontWeight: 700, color: 'rgba(255,255,255,0.42)' }}>No tasks match</p>
              <p style={{ fontSize: 14, marginTop: 6, color: 'rgba(255,255,255,0.22)' }}>Try different keywords or clear your filters</p>
            </motion.div>
          ) : (
            <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
              {filtered.map((t, i) => <TaskCard key={t.id} task={t} index={i} />)}
            </div>
          )}

          {!loading && filtered.length > 0 && (
            <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.5 }}
              style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 8, marginTop: 48 }}>
              {['‹','1','2','3','…','›'].map((p, i) => (
                <motion.button key={i} type="button"
                  style={{ width: 38, height: 38, borderRadius: 12, fontSize: 14, fontWeight: 600, display: 'flex', alignItems: 'center', justifyContent: 'center', cursor: 'pointer', border: 'none',
                    ...(p === '1'
                      ? { background: 'linear-gradient(135deg,#842DFF,#5B21B6)', color: '#fff', boxShadow: '0 6px 24px rgba(132,45,255,0.5)' }
                      : { background: 'rgba(255,255,255,0.07)', border: '1px solid rgba(255,255,255,0.1)', color: 'rgba(255,255,255,0.4)' }) }}
                  whileHover={p !== '1' ? { background: 'rgba(255,255,255,0.13)', color: 'rgba(255,255,255,0.82)' } as any : {}}
                  whileTap={{ scale: 0.93 }}>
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