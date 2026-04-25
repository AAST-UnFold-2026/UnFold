'use client';
import React, { useState, useRef, useCallback, useEffect } from 'react';
import { motion, AnimatePresence, useMotionValue, useSpring } from 'framer-motion';
import {
  Search, MapPin, Users, Calendar,
  ChevronDown, ArrowUpRight,
  Briefcase, Star, Zap, Clock,
  Bookmark, BookmarkCheck,
  Home, LayoutGrid, Menu, Settings,
  CheckCircle, ArrowLeft, Send
} from 'lucide-react';
import Image from 'next/image';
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
  id: string;
  title: string;
  company: string;
  companyInitials: string;
  companyGradient: string;
  accentColor: string;
  accentSoft: string;
  accentBorder: string;
  accentGlow: string;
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

// ─── Accent Palettes (one per card slot) ─────────────────────────────────────

const ACCENTS = [
  { color: '#842DFF', soft: '#f2effe', border: 'rgba(132,45,255,.22)', glow: 'rgba(176,119,255,.55)', gradient: 'linear-gradient(135deg,#7c3aed,#4c1d95)' },
  { color: '#0EA5E9', soft: '#eff9ff', border: 'rgba(14,165,233,.22)', glow: 'rgba(14,165,233,.45)', gradient: 'linear-gradient(135deg,#0ea5e9,#0369a1)' },
  { color: '#10B981', soft: '#ecfdf5', border: 'rgba(16,185,129,.22)', glow: 'rgba(16,185,129,.45)', gradient: 'linear-gradient(135deg,#10b981,#065f46)' },
  { color: '#F43F5E', soft: '#fff1f2', border: 'rgba(244,63,94,.22)', glow: 'rgba(244,63,94,.45)', gradient: 'linear-gradient(135deg,#f43f5e,#9f1239)' },
  { color: '#F59E0B', soft: '#fffbeb', border: 'rgba(245,158,11,.22)', glow: 'rgba(245,158,11,.45)', gradient: 'linear-gradient(135deg,#f59e0b,#92400e)' },
];

const LEVEL_CFG = {
  Easy: { color: '#10B981', bg: 'rgba(16,185,129,.1)', border: 'rgba(16,185,129,.25)', label: 'Easy' },
  Medium: { color: '#F59E0B', bg: 'rgba(245,158,11,.1)', border: 'rgba(245,158,11,.25)', label: 'Medium' },
  Hard: { color: '#F43F5E', bg: 'rgba(244,63,94,.1)', border: 'rgba(244,63,94,.25)', label: 'Hard' },
};

// ─── Data Fetching Helpers ────────────────────────────────────────────────────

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
    companyGradient: a.gradient, accentColor: a.color, accentSoft: a.soft,
    accentBorder: a.border, accentGlow: a.glow,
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
      style={{ x: sx, y: sy, ...style }} className={className}
      onMouseMove={onMove} onMouseLeave={() => { x.set(0); y.set(0); }}
      whileTap={{ scale: 0.95 }}>
      {children}
    </motion.button>
  );
}

// ─── Page Component ───────────────────────────────────────────────────────────

export default function StudentTasksPage() {
  const [tasksData, setTasksData] = useState<Task[]>([]);
  const [loading, setLoading] = useState(true);
  const [selectedTaskId, setSelectedTaskId] = useState<string | null>(null);
  const [isAboutFlipped, setIsAboutFlipped] = useState(false);
  const [search, setSearch] = useState('');
  const [applied, setApplied] = useState(false);
  const [saved, setSaved] = useState(false);

  useEffect(() => {
    (async () => {
      setLoading(true);
      try {
        const data: RawTask[] = await apiGetTasks();
        if (data?.length) {
          const mapped = data.map(mapRaw);
          setTasksData(mapped);
          setSelectedTaskId(mapped[0].id);
        }
      } catch { }
      finally { setLoading(false); }
    })();
  }, []);

  const selectedTask = tasksData.find(task => task.id === selectedTaskId) || tasksData[0];

  if (loading) {
    return (
      <div style={{ minHeight: '100vh', background: '#0d0118', display: 'flex', alignItems: 'center', justifyContent: 'center', color: '#fff', fontFamily: "'Inter',sans-serif" }}>
        Loading tasks...
      </div>
    );
  }

  if (tasksData.length === 0 || !selectedTask) {
    return (
      <div style={{ minHeight: '100vh', background: '#0d0118', display: 'flex', alignItems: 'center', justifyContent: 'center', color: '#fff', fontFamily: "'Inter',sans-serif" }}>
        No tasks available.
      </div>
    );
  }

  const lvl = LEVEL_CFG[selectedTask.level];

  return (
    <div style={{ minHeight: '100vh', background: 'linear-gradient(145deg,#0d0118 0%,#130a2a 42%,#0a0d1f 100%)', fontFamily: "'Inter',sans-serif", paddingBottom: 64 }}>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700;800;900&display=swap');
        *{box-sizing:border-box}
        body{font-family:'Inter',sans-serif!important}
        input::placeholder{color:rgba(255,255,255,0.25)!important}
        ::-webkit-scrollbar{width:4px}
        ::-webkit-scrollbar-track{background:transparent}
        ::-webkit-scrollbar-thumb{background:rgba(255,255,255,0.12);border-radius:4px}
      `}</style>

      {/* Animated blobs */}
      <div style={{ position: 'fixed', inset: 0, pointerEvents: 'none', zIndex: 0, overflow: 'hidden' }}>
        <motion.div animate={{ scale: [1, 1.14, 1], opacity: [0.5, 0.7, 0.5] }} transition={{ duration: 9, repeat: Infinity, ease: 'easeInOut' }}
          style={{ position: 'absolute', width: 700, height: 700, borderRadius: '50%', background: 'radial-gradient(circle,rgba(132,45,255,0.17) 0%,transparent 70%)', top: '-18%', left: '-10%' }} />
        <motion.div animate={{ scale: [1, 1.1, 1], opacity: [0.35, 0.55, 0.35] }} transition={{ duration: 11, repeat: Infinity, ease: 'easeInOut', delay: 2 }}
          style={{ position: 'absolute', width: 500, height: 500, borderRadius: '50%', background: 'radial-gradient(circle,rgba(14,165,233,0.11) 0%,transparent 70%)', top: '-8%', right: '2%' }} />
        <div style={{
          position: 'absolute', inset: 0,
          backgroundImage: 'radial-gradient(rgba(255,255,255,0.05) 1px,transparent 1px)',
          backgroundSize: '32px 32px',
          WebkitMaskImage: 'radial-gradient(ellipse 80% 80% at 50% 50%,black 40%,transparent 100%)'
        }} />
      </div>



      {/* ── Main Layout ── */}
      <div style={{ maxWidth: 1400, margin: '0 auto', padding: '32px 28px', display: 'flex', gap: 24, position: 'relative', zIndex: 10, alignItems: 'flex-start' }}>

        {/* Left Sidebar: More Tasks */}
        <div style={{ width: 340, flexShrink: 0, position: 'sticky', top: 32, maxHeight: 'calc(100vh - 64px)', display: 'flex', flexDirection: 'column' }}>
          <h2 style={{ fontSize: 16, fontWeight: 700, color: '#fff', marginBottom: 16, letterSpacing: '-0.01em' }}>More Tasks</h2>
          <div style={{ display: 'flex', flexDirection: 'column', gap: 12, overflowY: 'auto', paddingRight: 8 }}>
            {tasksData.filter(t => t.title.toLowerCase().includes(search.toLowerCase()) || t.company.toLowerCase().includes(search.toLowerCase())).map((task, idx) => {
              const isSel = selectedTaskId === task.id;
              return (
                <motion.div key={task.id} onClick={() => { setSelectedTaskId(task.id); setApplied(false); setSaved(false); setIsAboutFlipped(false); }}
                  initial={{ opacity: 0, x: -20 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: idx * 0.05 }}
                  style={{
                    padding: 16, borderRadius: 16, cursor: 'pointer', position: 'relative', overflow: 'hidden',
                    background: isSel ? 'rgba(255,255,255,0.08)' : 'rgba(255,255,255,0.03)',
                    border: `1px solid ${isSel ? task.accentColor : 'rgba(255,255,255,0.06)'}`,
                  }}
                  whileHover={{ background: 'rgba(255,255,255,0.06)', borderColor: isSel ? task.accentColor : 'rgba(255,255,255,0.15)' }}>

                  {isSel && (
                    <motion.div layoutId="activeTaskBg" style={{ position: 'absolute', left: 0, top: 0, bottom: 0, width: 3, background: task.accentColor }} />
                  )}

                  <div style={{ display: 'flex', gap: 14, alignItems: 'center' }}>
                    <div style={{ width: 44, height: 44, borderRadius: 12, background: task.companyGradient, display: 'flex', alignItems: 'center', justifyContent: 'center', color: '#fff', fontWeight: 800, fontSize: 14, flexShrink: 0, overflow: 'hidden' }}>
                      {task.logoUrl ? <img src={task.logoUrl} alt={task.company} style={{ width: '100%', height: '100%', objectFit: 'cover' }} /> : task.companyInitials}
                    </div>
                    <div style={{ flex: 1, minWidth: 0 }}>
                      <h4 style={{ fontSize: 14, fontWeight: 600, color: '#fff', whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis', marginBottom: 4 }}>{task.title}</h4>
                      <div style={{ display: 'flex', alignItems: 'center', gap: 6, fontSize: 12, color: 'rgba(255,255,255,0.5)' }}>
                        <span>{task.company}</span>
                        <span style={{ width: 3, height: 3, borderRadius: '50%', background: 'rgba(255,255,255,0.3)' }} />
                        <span>{task.postedTime}</span>
                      </div>
                    </div>
                  </div>
                </motion.div>
              );
            })}
          </div>
        </div>

        {/* Center: Featured Task Detail */}
        <motion.div
          key={selectedTaskId}
          initial={{ opacity: 0, y: 15 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.4 }}
          style={{ flex: 1, minWidth: 0, background: 'rgba(255,255,255,0.03)', border: '1px solid rgba(255,255,255,0.08)', borderRadius: 24, padding: 40, backdropFilter: 'blur(16px)', position: 'relative', overflow: 'hidden' }}>

          {/* Subtle top gradient glow based on accent */}
          <div style={{ position: 'absolute', top: 0, left: '20%', right: '20%', height: 150, background: selectedTask.accentColor, filter: 'blur(100px)', opacity: 0.15, pointerEvents: 'none' }} />

          {/* Header Row */}
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: 24 }}>
            <div style={{ display: 'flex', gap: 10 }}>
              <span style={{ padding: '6px 14px', borderRadius: 99, background: 'rgba(132,45,255,0.15)', color: '#C4B5FD', fontSize: 12, fontWeight: 700, border: '1px solid rgba(132,45,255,0.3)' }}>
                FEATURED
              </span>
              <span style={{ padding: '6px 14px', borderRadius: 99, background: 'rgba(255,255,255,0.05)', color: 'rgba(255,255,255,0.8)', fontSize: 12, fontWeight: 600, border: '1px solid rgba(255,255,255,0.1)' }}>
                Internship
              </span>
            </div>
            <div style={{ display: 'flex', gap: 8 }}>
              <button onClick={() => setSaved(!saved)} style={{ width: 40, height: 40, borderRadius: 12, background: saved ? selectedTask.accentSoft : 'rgba(255,255,255,0.05)', border: `1px solid ${saved ? selectedTask.accentBorder : 'rgba(255,255,255,0.1)'}`, display: 'flex', alignItems: 'center', justifyContent: 'center', color: saved ? selectedTask.accentColor : 'rgba(255,255,255,0.6)', cursor: 'pointer', transition: 'all 0.2s' }}>
                {saved ? <BookmarkCheck size={18} /> : <Bookmark size={18} />}
              </button>
            </div>
          </div>

          <h1 style={{ fontSize: 36, fontWeight: 900, color: '#fff', letterSpacing: '-0.03em', lineHeight: 1.1, marginBottom: 24 }}>{selectedTask.title}</h1>

          {/* Company + Meta row */}
          <div style={{ display: 'flex', alignItems: 'center', gap: 20, marginBottom: 32, paddingBottom: 32, borderBottom: '1px solid rgba(255,255,255,0.08)' }}>
            <div style={{ width: 64, height: 64, borderRadius: '50%', background: selectedTask.companyGradient, display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 22, fontWeight: 800, color: '#fff', overflow: 'hidden' }}>
              {selectedTask.logoUrl ? <img src={selectedTask.logoUrl} alt={selectedTask.company} style={{ width: '100%', height: '100%', objectFit: 'cover' }} /> : selectedTask.companyInitials}
            </div>
            <div>
              <div style={{ fontSize: 18, fontWeight: 700, color: '#fff', marginBottom: 4 }}>{selectedTask.company}</div>
              <div style={{ display: 'flex', alignItems: 'center', gap: 6, fontSize: 14, color: 'rgba(255,255,255,0.5)' }}>
                <MapPin size={14} /> {selectedTask.location}
              </div>
            </div>
          </div>

          {/* Stats Grid */}
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 16, marginBottom: 32, paddingBottom: 32, borderBottom: '1px solid rgba(255,255,255,0.08)' }}>
            <div style={{ background: 'rgba(255,255,255,0.03)', padding: 20, borderRadius: 16, border: '1px solid rgba(255,255,255,0.05)' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: 8, color: 'rgba(255,255,255,0.5)', fontSize: 13, marginBottom: 8 }}>
                <Clock size={16} /> Duration
              </div>
              <div style={{ fontSize: 18, fontWeight: 700, color: '#fff' }}>1 Week</div>
            </div>
            <div style={{ background: 'rgba(255,255,255,0.03)', padding: 20, borderRadius: 16, border: '1px solid rgba(255,255,255,0.05)' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: 8, color: 'rgba(255,255,255,0.5)', fontSize: 13, marginBottom: 8 }}>
                <Users size={16} /> Applicants
              </div>
              <div style={{ fontSize: 18, fontWeight: 700, color: '#fff' }}>{selectedTask.applicants}</div>
            </div>
            <div style={{ background: 'rgba(255,255,255,0.03)', padding: 20, borderRadius: 16, border: '1px solid rgba(255,255,255,0.05)' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: 8, color: 'rgba(255,255,255,0.5)', fontSize: 13, marginBottom: 8 }}>
                <Calendar size={16} /> Deadline
              </div>
              <div style={{ fontSize: 18, fontWeight: 700, color: '#fff' }}>{selectedTask.deadline}</div>
            </div>
          </div>

          {/* Apply Button */}
          <AnimatePresence mode="wait">
            {applied ? (
              <motion.div key="done"
                initial={{ scale: 0.95, opacity: 0 }} animate={{ scale: 1, opacity: 1 }}
                style={{ width: '100%', padding: '18px', borderRadius: 16, background: 'rgba(16,185,129,0.15)', border: '1px solid rgba(16,185,129,0.3)', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 10, color: '#10B981', fontSize: 16, fontWeight: 700, marginBottom: 32 }}>
                <CheckCircle size={20} /> Application Submitted Successfully!
              </motion.div>
            ) : (
              <MagBtn key="apply" onClick={() => setApplied(true)}
                style={{ width: '100%', padding: '18px', borderRadius: 16, background: selectedTask.accentColor, boxShadow: `0 8px 32px ${selectedTask.accentGlow}`, display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 10, color: '#fff', fontSize: 16, fontWeight: 700, border: 'none', cursor: 'pointer', marginBottom: 32 }}>
                Apply For Task <Send size={18} />
              </MagBtn>
            )}
          </AnimatePresence>

          {/* Description & Details */}
          <div style={{ marginBottom: 32 }}>
            <h3 style={{ fontSize: 18, fontWeight: 700, color: '#fff', marginBottom: 16 }}>Task Description</h3>
            <p style={{ fontSize: 15, color: 'rgba(255,255,255,0.6)', lineHeight: 1.7 }}>
              {selectedTask.description}
            </p>
          </div>

          <div style={{ marginBottom: 32 }}>
            <h3 style={{ fontSize: 18, fontWeight: 700, color: '#fff', marginBottom: 16 }}>Skills Required</h3>
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: 10 }}>
              {selectedTask.skills.map((skill, i) => (
                <span key={i} style={{ padding: '8px 16px', borderRadius: 99, background: 'rgba(255,255,255,0.05)', border: '1px solid rgba(255,255,255,0.1)', color: 'rgba(255,255,255,0.8)', fontSize: 13, fontWeight: 600 }}>
                  {skill}
                </span>
              ))}
            </div>
          </div>

          {/* Footer Highlights */}
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 20 }}>
            <div style={{ background: 'rgba(132,45,255,0.05)', border: '1px solid rgba(132,45,255,0.15)', padding: 24, borderRadius: 16 }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: 10, marginBottom: 12 }}>
                <span style={{ fontSize: 20 }}>📦</span>
                <h4 style={{ fontSize: 16, fontWeight: 700, color: '#C4B5FD' }}>Deliverables</h4>
              </div>
              <ul style={{ paddingLeft: 20, color: 'rgba(255,255,255,0.6)', fontSize: 14, lineHeight: 1.6, margin: 0 }}>
                <li>Cleaned and well-structured dataset</li>
                <li>Python preprocessing scripts</li>
              </ul>
            </div>
            <div style={{ background: 'rgba(16,185,129,0.05)', border: '1px solid rgba(16,185,129,0.15)', padding: 24, borderRadius: 16 }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: 10, marginBottom: 12 }}>
                <span style={{ fontSize: 20 }}>💳</span>
                <h4 style={{ fontSize: 16, fontWeight: 700, color: '#6EE7B7' }}>Payment</h4>
              </div>
              <p style={{ color: 'rgba(255,255,255,0.6)', fontSize: 14, lineHeight: 1.6, margin: 0 }}>
                Compensation: $400-$600 based on quality.<br />Processed upon task approval.
              </p>
            </div>
          </div>

        </motion.div>

        {/* Right Sidebar: About Company */}
        <div style={{ width: 340, flexShrink: 0, position: 'sticky', top: 32 }}>
          <div style={{ perspective: 1000 }}>
            <motion.div
              animate={{ rotateY: isAboutFlipped ? 180 : 0 }}
              transition={{ duration: 0.6, ease: [0.23, 1, 0.32, 1] }}
              style={{ transformStyle: 'preserve-3d', position: 'relative', height: 480 }}>

              {/* Front side (Info) */}
              <div style={{ backfaceVisibility: 'hidden', position: 'absolute', inset: 0, background: 'rgba(255,255,255,0.03)', border: '1px solid rgba(255,255,255,0.08)', borderRadius: 24, padding: 32, backdropFilter: 'blur(16px)' }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: 24 }}>
                  <h3 style={{ fontSize: 18, fontWeight: 700, color: '#fff' }}>About {selectedTask.company}</h3>
                  <button onClick={() => setIsAboutFlipped(true)} style={{ width: 36, height: 36, borderRadius: 10, background: 'rgba(255,255,255,0.05)', border: '1px solid rgba(255,255,255,0.1)', display: 'flex', alignItems: 'center', justifyContent: 'center', color: '#fff', cursor: 'pointer' }} title="View Map">
                    <MapPin size={16} />
                  </button>
                </div>

                <div style={{ width: 80, height: 80, borderRadius: 20, background: selectedTask.companyGradient, display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 28, fontWeight: 900, color: '#fff', marginBottom: 20, overflow: 'hidden' }}>
                  {selectedTask.logoUrl ? <img src={selectedTask.logoUrl} alt={selectedTask.company} style={{ width: '100%', height: '100%', objectFit: 'cover' }} /> : selectedTask.companyInitials}
                </div>

                <p style={{ fontSize: 14, color: 'rgba(255,255,255,0.6)', lineHeight: 1.6, marginBottom: 24 }}>
                  {selectedTask.company} is a global leader providing innovative technologies for a sustainable future in their industry.
                </p>

                <div style={{ display: 'flex', flexDirection: 'column', gap: 16, marginBottom: 32 }}>
                  <div style={{ display: 'flex', justifyContent: 'space-between', paddingBottom: 16, borderBottom: '1px solid rgba(255,255,255,0.08)' }}>
                    <span style={{ color: 'rgba(255,255,255,0.5)', fontSize: 13 }}>Company Size</span>
                    <span style={{ color: '#fff', fontSize: 13, fontWeight: 600 }}>10,000+</span>
                  </div>
                  <div style={{ display: 'flex', justifyContent: 'space-between', paddingBottom: 16, borderBottom: '1px solid rgba(255,255,255,0.08)' }}>
                    <span style={{ color: 'rgba(255,255,255,0.5)', fontSize: 13 }}>Industry</span>
                    <span style={{ color: '#fff', fontSize: 13, fontWeight: 600 }}>Technology</span>
                  </div>
                </div>

                <button style={{ width: '100%', padding: '14px', borderRadius: 12, background: 'transparent', border: `1px solid ${selectedTask.accentColor}`, color: selectedTask.accentColor, fontSize: 14, fontWeight: 600, cursor: 'pointer' }}>
                  View Full Profile
                </button>
              </div>

              {/* Back side (Map) */}
              <div style={{ backfaceVisibility: 'hidden', position: 'absolute', inset: 0, transform: 'rotateY(180deg)', background: 'rgba(255,255,255,0.03)', border: '1px solid rgba(255,255,255,0.08)', borderRadius: 24, padding: 32, backdropFilter: 'blur(16px)' }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: 24 }}>
                  <h3 style={{ fontSize: 18, fontWeight: 700, color: '#fff' }}>Location</h3>
                  <button onClick={() => setIsAboutFlipped(false)} style={{ width: 36, height: 36, borderRadius: 10, background: 'rgba(255,255,255,0.05)', border: '1px solid rgba(255,255,255,0.1)', display: 'flex', alignItems: 'center', justifyContent: 'center', color: '#fff', cursor: 'pointer' }}>
                    <ArrowLeft size={16} />
                  </button>
                </div>

                <div style={{ width: '100%', height: 200, borderRadius: 16, overflow: 'hidden', marginBottom: 24, border: '1px solid rgba(255,255,255,0.1)' }}>
                  <iframe
                    width="100%" height="100%" frameBorder="0"
                    src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3454.1234567890123!2d30.0444!3d31.2357!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1sEgypt!5e0!3m2!1sen!2s"
                    allowFullScreen={false} loading="lazy" referrerPolicy="no-referrer-when-downgrade"
                  ></iframe>
                </div>

                <div style={{ color: 'rgba(255,255,255,0.6)', fontSize: 14, lineHeight: 1.6 }}>
                  <strong style={{ color: '#fff', display: 'block', marginBottom: 4 }}>Headquarters</strong>
                  Cairo, Egypt<br />
                  Smart Village, Building A2
                </div>
              </div>

            </motion.div>
          </div>
        </div>

      </div>
    </div>
  );
}