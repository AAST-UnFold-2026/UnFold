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
  ArrowRight,
  Figma,
  AlignLeft,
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
    title: "Free AI Detector",
    description: "Paste text, drop a GitHub repo, or share a Figma link. Get an AI probability score with a full signal breakdown — instantly, for free.",
    icon: ShieldCheck,
    badge: "Free Tool",
    colSpan: "md:col-span-8",
    rowSpan: "md:row-span-2",
    href: "/ai-checker",
    color: "from-violet-500/20 to-violet-500/5",
  },
  {
    title: "Career Roadmap",
    description: "Navigate your path from student to senior engineer with a visual, AI-driven roadmap.",
    icon: Target,
    badge: "Navigation",
    colSpan: "md:col-span-4",
    rowSpan: "md:row-span-1",
    href: "/student/career-roadmap",
    color: "from-accent/20 to-accent/5",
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
    title: "AI Code Checker",
    description: "Every submission is automatically scanned for AI-generated content. Verify authenticity with ML-powered analysis before you hire.",
    icon: ShieldCheck,
    badge: "Integrity",
    colSpan: "md:col-span-4",
    rowSpan: "md:row-span-1",
    href: "/company/applicants",
    color: "from-violet-500/15 to-transparent",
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

function AIDetectorCard({ index, isTouch }: { index: number; isTouch: boolean }) {
  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const mouseXSpring = useSpring(x);
  const mouseYSpring = useSpring(y);
  const rotateX = useTransform(mouseYSpring, [-0.5, 0.5], ['7deg', '-7deg']);
  const rotateY = useTransform(mouseXSpring, [-0.5, 0.5], ['-7deg', '7deg']);

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (isTouch) return;
    const rect = e.currentTarget.getBoundingClientRect();
    x.set((e.clientX - rect.left) / rect.width - 0.5);
    y.set((e.clientY - rect.top) / rect.height - 0.5);
    e.currentTarget.style.setProperty('--mouse-x', `${e.clientX - rect.left}px`);
    e.currentTarget.style.setProperty('--mouse-y', `${e.clientY - rect.top}px`);
  };

  const capabilities = [
    {
      icon: Github,
      title: 'Full repo scanning',
      detail: 'Reads every code file across an entire GitHub repository — not just a single snippet.',
    },
    {
      icon: Figma,
      title: 'Figma design analysis',
      detail: 'Extracts all text layers, component names, and style tokens from any shared Figma file.',
    },
    {
      icon: AlignLeft,
      title: 'Plain text & code',
      detail: 'Paste any essay, code block, or mixed content and get an instant probability score.',
    },
  ];

  const insights = [
    'AI signal phrase detection',
    'Sentence rhythm analysis',
    'Code comment density check',
    'Vocabulary diversity score',
    'Full signal breakdown',
  ];

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, scale: 0.95 }}
      transition={{ delay: index * 0.05, duration: 0.6, ease: EASE }}
      className="relative md:col-span-8 md:row-span-2 group"
      style={{ perspective: '1000px' }}
    >
      <motion.div
        onMouseMove={handleMouseMove}
        onMouseEnter={() => !isTouch && playTick()}
        onMouseLeave={() => { if (!isTouch) { x.set(0); y.set(0); } }}
        style={{
          rotateX: isTouch ? 0 : rotateX,
          rotateY: isTouch ? 0 : rotateY,
          transformStyle: 'preserve-3d',
        }}
        className="w-full h-full p-px rounded-2xl md:rounded-3xl bg-violet-500/20 transition-colors duration-500 group-hover:bg-violet-500/40 overflow-hidden relative"
      >
        {!isTouch && (
          <div
            className="pointer-events-none absolute inset-0 z-10 opacity-0 group-hover:opacity-100 transition-opacity duration-500"
            style={{ background: `radial-gradient(600px circle at var(--mouse-x) var(--mouse-y), rgba(155, 77, 255, 0.15), transparent 40%)` }}
          />
        )}

        <div className="relative z-20 h-full w-full bg-marketing-bg rounded-[15px] md:rounded-[39px] p-5 md:p-8 flex flex-col gap-6 overflow-hidden">
          {/* Large background icon */}
          <div className="absolute -right-8 -bottom-8 opacity-[0.04] group-hover:opacity-[0.07] transition-opacity duration-500 pointer-events-none">
            <ShieldCheck size={280} />
          </div>

          {/* Header */}
          <div className="relative z-10 space-y-3">
            <div className="flex items-start justify-between gap-4">
              <div className="w-10 h-10 md:w-12 md:h-12 rounded-lg md:rounded-xl bg-gradient-to-br from-violet-500/20 to-violet-500/5 border border-violet-500/20 flex items-center justify-center text-violet-400 group-hover:scale-110 transition-transform duration-500 shadow-xl shrink-0">
                <ShieldCheck size={20} className="md:w-6 md:h-6" aria-hidden="true" />
              </div>
              <span className="text-[9px] md:text-[10px] font-black uppercase tracking-[0.3em] md:tracking-[0.4em] text-zinc-500 group-hover:text-violet-400 transition-colors pt-1">
                Free Tool
              </span>
            </div>

            <div>
              <h3 className="text-xl md:text-3xl font-black font-display text-white tracking-tight leading-tight mb-2">
                Free AI Detector
              </h3>
              <p className="text-zinc-400 text-xs md:text-sm leading-relaxed max-w-lg">
                Drop a GitHub link and we scan every file in the repo. Share a Figma URL and we extract your design content. Paste any text and get an instant AI probability score — with a full signal breakdown and actionable recommendations.
              </p>
            </div>
          </div>

          {/* Capabilities */}
          <div className="relative z-10 grid grid-cols-1 sm:grid-cols-3 gap-3">
            {capabilities.map(({ icon: Icon, title, detail }) => (
              <div
                key={title}
                className="flex flex-col gap-2 p-3 md:p-4 rounded-xl bg-white/[0.03] border border-white/[0.06] group-hover:border-violet-500/20 transition-colors duration-500"
              >
                <div className="flex items-center gap-2">
                  <Icon size={13} className="text-violet-400 shrink-0" aria-hidden="true" />
                  <span className="text-[10px] md:text-xs font-black text-white">{title}</span>
                </div>
                <p className="text-[10px] md:text-[11px] text-zinc-500 leading-relaxed">{detail}</p>
              </div>
            ))}
          </div>

          {/* Insight tags + CTA */}
          <div className="relative z-10 flex flex-col sm:flex-row sm:items-end justify-between gap-4 pt-4 border-t border-white/[0.05]">
            <div className="space-y-2">
              <span className="text-[9px] font-black uppercase tracking-[0.3em] text-zinc-600">
                Insights included
              </span>
              <div className="flex flex-wrap gap-1.5">
                {insights.map((tag) => (
                  <span
                    key={tag}
                    className="inline-flex items-center px-2 py-0.5 rounded-full bg-white/[0.04] border border-white/[0.08] text-[9px] font-bold text-zinc-400"
                  >
                    {tag}
                  </span>
                ))}
              </div>
            </div>

            {/* Bouncing CTA */}
            <Link
              href="/ai-checker"
              onClick={() => playClick()}
              aria-label="Try the AI Detector"
              className="inline-flex shrink-0"
            >
              <motion.span
                animate={{ y: [0, -5, 0] }}
                transition={{ repeat: Infinity, duration: 1.8, ease: 'easeInOut' }}
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-violet-500 text-white text-[10px] font-black uppercase tracking-[0.3em] shadow-lg shadow-violet-500/30 hover:bg-violet-400 hover:shadow-violet-400/40 transition-colors"
              >
                Try it free <ArrowRight size={12} aria-hidden="true" />
              </motion.span>
            </Link>
          </div>
        </div>
      </motion.div>
    </motion.div>
  );
}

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
            {features.map((feature, i) =>
              activeTab === 'student' && feature.title === 'Free AI Detector' ? (
                <AIDetectorCard key={activeTab + feature.title} index={i} isTouch={isTouch} />
              ) : (
                <BentoCard key={activeTab + feature.title} feature={feature} index={i} isTouch={isTouch} />
              )
            )}
          </AnimatePresence>
        </div>
      </div>
    </section>
  );
}
