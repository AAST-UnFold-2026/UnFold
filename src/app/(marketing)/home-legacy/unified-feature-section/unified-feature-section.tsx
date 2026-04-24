'use client';

import React, { useState, useRef } from 'react';
import { motion, AnimatePresence, useMotionValue, useSpring, useTransform, useMotionTemplate } from 'framer-motion';
import { Target, Users, Award, Zap, Search, ShieldCheck, ArrowRight, GraduationCap, Building2 } from 'lucide-react';

const EASE = [0.16, 1, 0.3, 1] as const;

const STUDENT_DATA = {
  cards: [
    {
      title: 'Real-World Tasks',
      description: 'Work on actual projects from leading companies. Solve real problems and gain practical skills that employers value.',
      icon: <Target className="w-5 h-5 text-violet-400" />,
      color: 'rgba(139,92,246,0.12)',
    },
    {
      title: '1-on-1 Mentorship',
      description: 'Get direct guidance and feedback from industry professionals. Learn the ropes from those who are already there.',
      icon: <Users className="w-5 h-5 text-violet-400" />,
      color: 'rgba(139,92,246,0.1)',
    },
    {
      title: 'Badges & Portfolio',
      description: 'Earn verified credentials and build a professional portfolio that showcases your real-world achievements.',
      icon: <Award className="w-5 h-5 text-violet-400" />,
      color: 'rgba(139,92,246,0.08)',
    },
  ],
};

const COMPANY_DATA = {
  cards: [
    {
      title: 'Save Time & Resources',
      description: 'Offload micro-tasks to motivated students. Get work done efficiently while focusing on your core business objectives.',
      icon: <Zap className="w-5 h-5 text-cyan-400" />,
      color: 'rgba(6,182,212,0.12)',
    },
    {
      title: 'Discover Students Early',
      description: 'Identify high-potential candidates through real work. Build a pipeline of talent already familiar with your company.',
      icon: <Search className="w-5 h-5 text-cyan-400" />,
      color: 'rgba(6,182,212,0.1)',
    },
    {
      title: 'Low Risk Collaboration',
      description: 'Trial micro-internships with zero long-term commitment. Test the waters before making full-time hiring decisions.',
      icon: <ShieldCheck className="w-5 h-5 text-cyan-400" />,
      color: 'rgba(6,182,212,0.08)',
    },
  ],
};

/* ──────────────────────── Feature Card with tilt ──────────────────────── */
function FeatureCard({ card, index, accentColor }: { card: typeof STUDENT_DATA.cards[0]; index: number; accentColor: string }) {
  const ref = useRef<HTMLDivElement>(null);
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);
  const [isHovered, setIsHovered] = useState(false);

  const handleMouseMove = (e: React.MouseEvent) => {
    if (!ref.current) return;
    const rect = ref.current.getBoundingClientRect();
    mouseX.set(e.clientX - rect.left);
    mouseY.set(e.clientY - rect.top);
  };

  const glow = useMotionTemplate`radial-gradient(300px circle at ${mouseX}px ${mouseY}px, ${accentColor}, transparent 70%)`;

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 20, scale: 0.98 }}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      exit={{ opacity: 0, y: -10, scale: 1.01 }}
      transition={{ delay: index * 0.08, duration: 0.5, ease: EASE }}
      onMouseMove={handleMouseMove}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      className="group relative p-7 rounded-2xl bg-white/[0.03] border border-white/[0.06] hover:bg-white/[0.05] hover:border-white/[0.1] transition-all duration-500 flex flex-col h-full overflow-hidden"
    >
      {/* Mouse-reactive glow */}
      <motion.div
        className="absolute inset-0 pointer-events-none transition-opacity duration-500"
        style={{ background: glow, opacity: isHovered ? 1 : 0 }}
      />

      {/* Icon */}
      <div className="relative z-10 mb-6 p-3 rounded-xl bg-white/[0.04] border border-white/[0.06] w-fit">
        {card.icon}
      </div>

      <h3 className="relative z-10 text-xl font-bold text-white mb-2.5 tracking-tight">
        {card.title}
      </h3>
      <p className="relative z-10 text-base text-zinc-400 leading-relaxed mb-6 flex-grow">
        {card.description}
      </p>

      <motion.div
        className="relative z-10 flex items-center gap-2 text-white/60 group-hover:text-white font-semibold text-[13px] uppercase tracking-wide transition-colors duration-500 w-fit"
        whileHover={{ x: 4 }}
      >
        <span>Learn more</span>
        <ArrowRight className="w-3.5 h-3.5" />
      </motion.div>
    </motion.div>
  );
}

/* ──────────────────────── Feature Section ──────────────────────── */
export default function UnifiedFeatureSection() {
  const [activeTab, setActiveTab] = useState<'student' | 'company'>('student');
  const data = activeTab === 'student' ? STUDENT_DATA : COMPANY_DATA;
  const accentColor = activeTab === 'student' ? 'rgba(139,92,246,0.15)' : 'rgba(6,182,212,0.15)';

  return (
    <section className="relative w-full py-24 overflow-hidden" style={{ backgroundColor: 'var(--marketing-bg)' }}>
      {/* Top border */}
      <div className="absolute top-0 inset-x-0 h-px bg-gradient-to-r from-transparent via-white/[0.04] to-transparent" />

      {/* Ambient glow */}
      <div
        className={`absolute top-[-10%] left-1/2 -translate-x-1/2 w-[700px] h-[500px] blur-[160px] rounded-full pointer-events-none opacity-[0.15] transition-colors duration-1000 ${
          activeTab === 'student' ? 'bg-violet-600' : 'bg-cyan-600'
        }`}
      />

      <div className="relative z-10 max-w-7xl mx-auto px-6">
        {/* Header */}
        <div className="text-center mb-16 space-y-8">
          {/* Toggle */}
          <div className="flex justify-center">
            <div className="relative inline-flex p-1 rounded-full bg-white/[0.04] border border-white/[0.06]">
              <motion.div
                layoutId="featureTabIndicator"
                transition={{ type: 'spring', bounce: 0.15, duration: 0.6 }}
                className="absolute inset-y-1 rounded-full bg-white"
                style={{
                  width: 'calc(50% - 4px)',
                  left: activeTab === 'student' ? '4px' : 'calc(50%)',
                }}
              />
              <button
                onClick={() => setActiveTab('student')}
                className={`relative px-7 py-2.5 rounded-full text-xs font-bold uppercase tracking-[0.15em] transition-colors duration-300 z-10 flex items-center gap-2 ${
                  activeTab === 'student' ? 'text-black' : 'text-zinc-500 hover:text-white'
                }`}
              >
                <GraduationCap size={14} />
                For Students
              </button>
              <button
                onClick={() => setActiveTab('company')}
                className={`relative px-7 py-2.5 rounded-full text-xs font-bold uppercase tracking-[0.15em] transition-colors duration-300 z-10 flex items-center gap-2 ${
                  activeTab === 'company' ? 'text-black' : 'text-zinc-500 hover:text-white'
                }`}
              >
                <Building2 size={14} />
                For Companies
              </button>
            </div>
          </div>

          {/* Title */}
          <AnimatePresence mode="wait">
            <motion.h2
              key={activeTab + 'title'}
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -12 }}
              transition={{ duration: 0.4, ease: EASE }}
              className="text-4xl md:text-5xl font-bold tracking-[-0.02em] text-white leading-tight max-w-3xl mx-auto"
            >
              {activeTab === 'student' ? (
                <>Jumpstart your <span className="text-violet-400">career</span> with verified expertise.</>
              ) : (
                <>Scale your <span className="text-cyan-400">productivity</span> with top-tier talent.</>
              )}
            </motion.h2>
          </AnimatePresence>
        </div>

        {/* Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
          <AnimatePresence mode="popLayout">
            {data.cards.map((card, i) => (
              <FeatureCard
                key={activeTab + card.title}
                card={card}
                index={i}
                accentColor={accentColor}
              />
            ))}
          </AnimatePresence>
        </div>
      </div>
    </section>
  );
}
