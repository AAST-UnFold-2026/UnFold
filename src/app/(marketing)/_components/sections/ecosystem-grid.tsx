'use client';

import React, { useState } from 'react';
import { motion, AnimatePresence, useMotionValue, useSpring, useTransform } from 'framer-motion';
import Link from 'next/link';
import {
  ArrowUpRight,
  Github,
  Zap,
  Sparkles,
  Target,
  Award,
  Users,
  Building2,
  Search,
  ShieldCheck,
  GraduationCap,
  Cpu,
  Layers,
  ArrowRight
} from '@/lib/icons';
import { tokens } from '@/lib/design-tokens';
import { playClick, playTick } from '@/utils/audio';
import { useIsTouchDevice } from '@/lib/hooks/use-is-touch-device';

const EASE = tokens.motion.easing.default;

interface Feature {
  title: string;
  description: string;
  icon: any;
  badge: string;
  colSpan: string;
  rowSpan: string;
  href: string;
  color: string;
}

const STUDENT_FEATURES: Feature[] = [
  {
    title: "Career Roadmap",
    description: "Navigate your path from student to senior engineer with a visual, AI-driven roadmap based on industry demand.",
    icon: Target,
    badge: "Navigation",
    colSpan: "md:col-span-8",
    rowSpan: "md:row-span-2",
    href: "/student/career-roadmap",
    color: "from-accent/20 to-accent/5",
  },
  {
    title: "Production Tasks",
    description: "Ship actual code to leading engineering teams. No toy projects, just real tickets.",
    icon: Zap,
    badge: "Experience",
    colSpan: "md:col-span-4",
    rowSpan: "md:row-span-1",
    href: "/student/tasks",
    color: "from-accent/10 to-transparent",
  },
  {
    title: "Verified Proof",
    description: "Your work is verified by leads at Vercel, Linear, and Google. A record that never expires.",
    icon: ShieldCheck,
    badge: "Proof of Work",
    colSpan: "md:col-span-4",
    rowSpan: "md:row-span-1",
    href: "/student/profile",
    color: "from-accent/15 to-transparent",
  },
  {
    title: "Ranking System",
    description: "Climb the global leaderboard. The higher your rank, the more exclusive the opportunities.",
    icon: Award,
    badge: "Ranks",
    colSpan: "md:col-span-12",
    rowSpan: "md:row-span-1",
    href: "/student/dashboard",
    color: "from-accent/10 to-accent/5",
  }
];

const COMPANY_FEATURES: Feature[] = [
  {
    title: "Talent Sourcing",
    description: "Access a vetted pool of student engineers who have already proven they can ship in your stack.",
    icon: Search,
    badge: "Discovery",
    colSpan: "md:col-span-8",
    rowSpan: "md:row-span-2",
    href: "/company/find-talent",
    color: "from-accent/20 to-accent/5",
  },
  {
    title: "Backlog Offloading",
    description: "Scale your output instantly by offloading non-core tickets to motivated, verified students.",
    icon: Cpu,
    badge: "Efficiency",
    colSpan: "md:col-span-4",
    rowSpan: "md:row-span-1",
    href: "/company/post-task",
    color: "from-accent/10 to-transparent",
  },
  {
    title: "Performance Metrics",
    description: "Track candidate output, code quality, and engagement through our industrial dashboard.",
    icon: Layers,
    badge: "Intelligence",
    colSpan: "md:col-span-4",
    rowSpan: "md:row-span-1",
    href: "/company/dashboard",
    color: "from-accent/15 to-transparent",
  },
  {
    title: "ATS Sync",
    description: "Integrate UnFold with your existing ATS checkers in one click.",
    icon: Building2,
    badge: "Hiring",
    colSpan: "md:col-span-12",
    rowSpan: "md:row-span-1",
    href: "/company/profile",
    color: "from-accent/10 to-accent/5",
  }
];

function BentoCard({ feature, index, isTouch }: { feature: Feature, index: number, isTouch: boolean }) {
  const x = useMotionValue(0);
  const y = useMotionValue(0);

  const mouseXSpring = useSpring(x);
  const mouseYSpring = useSpring(y);

  const rotateX = useTransform(mouseYSpring, [-0.5, 0.5], ["7deg", "-7deg"]);
  const rotateY = useTransform(mouseXSpring, [-0.5, 0.5], ["-7deg", "7deg"]);

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (isTouch) return;
    const rect = e.currentTarget.getBoundingClientRect();
    const width = rect.width;
    const height = rect.height;
    const mouseX = e.clientX - rect.left;
    const mouseY = e.clientY - rect.top;
    const xPct = mouseX / width - 0.5;
    const yPct = mouseY / height - 0.5;
    x.set(xPct);
    y.set(yPct);

    e.currentTarget.style.setProperty('--mouse-x', `${mouseX}px`);
    e.currentTarget.style.setProperty('--mouse-y', `${mouseY}px`);
  };

  const handleMouseEnter = () => {
    if (isTouch) return;
    playTick();
  };

  const handleMouseLeave = () => {
    if (isTouch) return;
    x.set(0);
    y.set(0);
  };

  const handleClick = () => {
    playClick();
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, scale: 0.95 }}
      transition={{
        delay: index * 0.05,
        duration: 0.6,
        ease: EASE
      }}
      className={`relative ${feature.colSpan} ${feature.rowSpan} group`}
      style={{ perspective: "1000px" }}
    >
      <motion.div
        onMouseMove={handleMouseMove}
        onMouseEnter={handleMouseEnter}
        onMouseLeave={handleMouseLeave}
        onClick={handleClick}
        style={{
          rotateX: isTouch ? 0 : rotateX,
          rotateY: isTouch ? 0 : rotateY,
          transformStyle: "preserve-3d",
        }}
        className="w-full h-full p-px rounded-2xl md:rounded-3xl bg-white/10 transition-colors duration-500 group-hover:bg-violet-500/30 overflow-hidden relative"
      >
        {!isTouch && (
          <div
            className="pointer-events-none absolute inset-0 z-10 opacity-0 group-hover:opacity-100 transition-opacity duration-500"
            style={{
              background: `radial-gradient(600px circle at var(--mouse-x) var(--mouse-y), rgba(155, 77, 255, 0.12), transparent 40%)`
            }}
          />
        )}

        <div className="relative z-20 h-full w-full bg-marketing-bg rounded-[15px] md:rounded-[39px] p-5 md:p-8 flex flex-col justify-between overflow-hidden">
          <div className="absolute -right-4 -top-4 opacity-[0.03] group-hover:opacity-[0.06] transition-opacity duration-500 group-hover:scale-110">
            <feature.icon size={200} />
          </div>

          <div className="space-y-3 md:space-y-6 relative z-10">
            <div className={`w-10 h-10 md:w-12 md:h-12 rounded-lg md:rounded-xl bg-gradient-to-br ${feature.color} border border-white/10 flex items-center justify-center text-white group-hover:scale-110 transition-transform duration-500 shadow-xl`}>
              <feature.icon size={20} className="md:w-6 md:h-6" />
            </div>

            <div className="space-y-2 md:space-y-3">
              <span className="text-[9px] md:text-[10px] font-black uppercase tracking-[0.3em] md:tracking-[0.4em] text-zinc-500 group-hover:text-violet-400 transition-colors">
                {feature.badge}
              </span>
              <h3 className="text-lg md:text-2xl font-black font-display text-white tracking-tight leading-tight">
                {feature.title}
              </h3>
              <p className="text-zinc-400 leading-relaxed text-xs md:text-sm font-medium max-w-[320px]">
                {feature.description}
              </p>
            </div>
          </div>

          <Link
            href={feature.href}
            className={`mt-4 md:mt-8 pt-3 md:pt-6 border-t border-white/5 ${isTouch ? 'opacity-100' : 'opacity-0 translate-y-2 group-hover:opacity-100 group-hover:translate-y-0'} transition-all duration-500 relative z-10 flex items-center gap-2 text-[9px] md:text-[10px] font-black uppercase tracking-[0.3em] md:tracking-[0.4em] text-violet-400`}
          >
            Explore <ArrowUpRight size={14} />
          </Link>
        </div>
      </motion.div>
    </motion.div>
  );
}

export default function EcosystemGrid() {
  const [activeTab, setActiveTab] = useState<'student' | 'company'>('student');
  const features = activeTab === 'student' ? STUDENT_FEATURES : COMPANY_FEATURES;
  const isTouch = useIsTouchDevice();

  const handleTabToggle = (tab: 'student' | 'company') => {
    if (tab !== activeTab) {
      playClick();
      setActiveTab(tab);
    }
  };

  return (
    <section className="relative w-full py-16 md:py-24 bg-marketing-bg overflow-hidden">
      {/* Premium Divider */}
      <div className="absolute top-0 inset-x-0 h-px bg-linear-to-r from-transparent via-white/10 to-transparent" />

      {/* Dynamic Background Glow */}
      <AnimatePresence mode="wait">
        <motion.div
          key={activeTab}
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 0.1, scale: 1 }}
          exit={{ opacity: 0, scale: 1.1 }}
          transition={{ duration: 1, ease: EASE }}
          className={`absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[1200px] h-[800px] blur-[180px] rounded-full pointer-events-none bg-violet-600`}
        />
      </AnimatePresence>

      {/* Unified Dot Pattern */}
      <div
        className="absolute inset-0 opacity-[0.03] pointer-events-none"
        style={{
          backgroundImage: 'radial-gradient(circle, white 1px, transparent 1px)',
          backgroundSize: '48px 48px'
        }}
      />

      {/* Noise Layer */}
      <svg className="absolute inset-0 w-full h-full opacity-[0.02] mix-blend-overlay pointer-events-none">
        <filter id="noise">
          <feTurbulence type="fractalNoise" baseFrequency="0.65" numOctaves="3" stitchTiles="stitch" />
        </filter>
        <rect width="100%" height="100%" filter="url(#noise)" />
      </svg>

      <div className="max-w-7xl mx-auto px-4 md:px-6 relative z-10">
        {/* Canonical Header */}
        <div className="flex flex-col items-center text-center space-y-4 md:space-y-6 mb-10 md:mb-16">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="inline-flex items-center gap-2 md:gap-2.5 px-3 md:px-4 py-1.5 md:py-2 rounded-full bg-white/[0.03] border border-white/[0.08] backdrop-blur-md"
          >
            <Layers size={12} className="text-violet-400 md:w-3.5 md:h-3.5" />
            <span className="text-[9px] md:text-[10px] font-black uppercase tracking-[0.3em] md:tracking-[0.4em] text-zinc-400">Platform Architecture</span>
          </motion.div>

          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-black font-display tracking-[-0.03em] text-white leading-[1]"
          >
            One Ecosystem. <br /> <span className="bg-gradient-to-r from-violet-400 to-violet-200 bg-clip-text text-transparent">Infinite Growth.</span>
          </motion.h2>
        </div>

        {/* Toggle Switch */}
        <div className="flex justify-center mb-10 md:mb-24">
          <div className="inline-flex p-1 rounded-full bg-white/[0.03] border border-white/[0.08] backdrop-blur-3xl relative">
            <motion.div
              layoutId="activeTabGlow"
              transition={{ type: "spring", bounce: 0.2, duration: 0.6 }}
              className="absolute inset-y-1 rounded-full bg-white shadow-[0_0_20px_rgba(255,255,255,0.2)]"
              style={{
                width: 'calc(50% - 4px)',
                left: activeTab === 'student' ? '4px' : 'calc(50%)',
              }}
            />
            <button
              onClick={() => handleTabToggle('student')}
              className={`relative px-5 md:px-10 py-2.5 md:py-3 rounded-full text-[9px] md:text-[10px] font-black uppercase tracking-[0.3em] md:tracking-[0.4em] transition-colors duration-500 z-10 ${activeTab === 'student' ? 'text-black' : 'text-zinc-500 hover:text-white'
                }`}
            >
              For Students
            </button>
            <button
              onClick={() => handleTabToggle('company')}
              className={`relative px-5 md:px-10 py-2.5 md:py-3 rounded-full text-[9px] md:text-[10px] font-black uppercase tracking-[0.3em] md:tracking-[0.4em] transition-colors duration-500 z-10 ${activeTab === 'company' ? 'text-black' : 'text-zinc-500 hover:text-white'
                }`}
            >
              For Companies
            </button>
          </div>
        </div>


        <div className="grid grid-cols-1 md:grid-cols-12 gap-3 md:gap-4 md:auto-rows-[240px]">
          <AnimatePresence mode="popLayout">
            {features.map((feature, i) => (
              <BentoCard key={activeTab + feature.title} feature={feature} index={i} isTouch={isTouch} />
            ))}
          </AnimatePresence>
        </div>
      </div>
    </section>
  );
}
