'use client';

import React, { useRef, useState } from 'react';
import { motion, useMotionValue, useSpring, useTransform, useMotionTemplate } from 'framer-motion';
import { Github, Briefcase, Zap, ArrowUpRight, Cpu, Users2, ShieldCheck } from 'lucide-react';

/* ──────────────────────── 3D Tilt Bento Card ──────────────────────── */
function BentoCard({ children, className, glowColor = 'rgba(139,92,246,0.15)' }: { children: React.ReactNode; className?: string; glowColor?: string }) {
  const ref = useRef<HTMLDivElement>(null);
  const [isHovered, setIsHovered] = useState(false);
  
  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);

  const springConfig = { stiffness: 350, damping: 30, mass: 0.8 };
  
  const rotateX = useSpring(useTransform(y, [-0.5, 0.5], [8, -8]), springConfig);
  const rotateY = useSpring(useTransform(x, [-0.5, 0.5], [-8, 8]), springConfig);

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!ref.current) return;
    const rect = ref.current.getBoundingClientRect();
    x.set((e.clientX - rect.left) / rect.width - 0.5);
    y.set((e.clientY - rect.top) / rect.height - 0.5);
    mouseX.set(e.clientX - rect.left);
    mouseY.set(e.clientY - rect.top);
  };

  const handleMouseLeave = () => {
    setIsHovered(false);
    x.set(0);
    y.set(0);
  };

  const background = useMotionTemplate`radial-gradient(circle 400px at ${mouseX}px ${mouseY}px, ${glowColor}, transparent 70%)`;
  const borderGlow = useMotionTemplate`radial-gradient(circle 300px at ${mouseX}px ${mouseY}px, rgba(255,255,255,0.12), transparent 70%)`;

  return (
    <motion.div
      ref={ref}
      onMouseMove={handleMouseMove}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={handleMouseLeave}
      style={{
        rotateX,
        rotateY,
        transformStyle: 'preserve-3d',
      }}
      className={`relative rounded-2xl overflow-hidden transition-all duration-500 group ${className}`}
    >
      {/* Glowing border layer */}
      <motion.div
        className="absolute inset-0 rounded-2xl z-0 transition-opacity duration-700"
        style={{
          opacity: isHovered ? 1 : 0,
          background: borderGlow,
        }}
      />

      {/* Card body */}
      <div className="absolute inset-[1px] rounded-2xl bg-gradient-to-br from-[#111114] to-[#0C0C0E] z-[1]" />

      {/* Interactive glow */}
      <motion.div
        className="absolute inset-0 z-[2] transition-opacity duration-500 pointer-events-none"
        style={{
          opacity: isHovered ? 1 : 0,
          background,
        }}
      />

      {/* Border */}
      <div className="absolute inset-0 rounded-2xl border border-white/[0.06] group-hover:border-white/[0.12] transition-colors duration-500 z-[3] pointer-events-none" />

      {/* Content */}
      <div 
        className="relative z-[4] h-full p-7 flex flex-col"
        style={{ transform: 'translateZ(20px)', transformStyle: 'preserve-3d' }}
      >
        {children}
      </div>
    </motion.div>
  );
}

/* ──────────────────────── Icon Wrapper ──────────────────────── */
function FeatureIcon({ children, color }: { children: React.ReactNode; color: string }) {
  return (
    <div className={`w-12 h-12 rounded-xl flex items-center justify-center border shadow-lg ${color}`}>
      {children}
    </div>
  );
}

/* ──────────────────────── Why UnFold ──────────────────────── */
export default function WhyUnfold() {
  return (
    <section className="relative w-full py-24 overflow-hidden" style={{ backgroundColor: 'var(--marketing-bg)' }}>
      {/* Background */}
      <div className="absolute top-[-10%] left-[30%] w-[600px] h-[600px] bg-violet-600/[0.06] rounded-full blur-[160px] pointer-events-none" />

      <div className="max-w-6xl mx-auto px-6 relative z-10">
        {/* Header */}
        <div className="text-center mb-20 space-y-6">
          <motion.div
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
            className="inline-flex items-center gap-2.5 px-5 py-2 rounded-full bg-violet-500/[0.06] border border-violet-500/[0.1] backdrop-blur-xl"
          >
            <div className="w-1.5 h-1.5 rounded-full bg-violet-400 animate-pulse" />
            <span className="text-[10px] font-bold uppercase tracking-[0.35em] text-violet-400">
              Why UnFold
            </span>
          </motion.div>

          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 1, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
            className="text-4xl md:text-6xl font-black text-white tracking-[-0.03em] leading-[1.05]"
          >
            Bridging the gap between <br />
            <span
              className="bg-clip-text text-transparent"
              style={{
                backgroundImage: 'linear-gradient(135deg, #a78bfa 0%, #67e8f9 50%, #a78bfa 100%)',
                backgroundSize: '200% 100%',
                animation: 'shimmer-text 5s ease-in-out infinite',
              }}
            >
              Students & Companies.
            </span>
          </motion.h2>
        </div>

        {/* Bento Grid */}
        <div style={{ perspective: '1200px' }} className="w-full">
          <div className="grid grid-cols-1 md:grid-cols-6 gap-4 w-full auto-rows-auto">
            
            {/* Card 1: GitHub to ATS CV — Large (spans 4) */}
            <BentoCard className="md:col-span-4 min-h-[340px]" glowColor="rgba(139,92,246,0.12)">
              <FeatureIcon color="bg-violet-500/[0.12] border-violet-500/[0.15] text-violet-400">
                <Github size={22} />
              </FeatureIcon>
              <div className="mt-auto pt-8">
                <span className="text-[10px] font-bold uppercase tracking-[0.25em] text-violet-400 mb-3 block">
                  Automation
                </span>
                <h3 className="text-2xl md:text-3xl font-bold text-white tracking-tight mb-3">
                  GitHub to ATS CV
                </h3>
                <p className="text-zinc-400 leading-relaxed max-w-md text-base">
                  Connect your GitHub and watch as we instantly extract your projects, contributions, and skills into a professional, ATS-optimized CV.
                </p>
              </div>
            </BentoCard>

            {/* Card 2: Task-Based Growth — Small (spans 2) */}
            <BentoCard className="md:col-span-2 min-h-[340px]" glowColor="rgba(6,182,212,0.12)">
              <div className="flex justify-between items-start">
                <FeatureIcon color="bg-cyan-500/[0.12] border-cyan-500/[0.15] text-cyan-400">
                  <Zap size={22} />
                </FeatureIcon>
                <ArrowUpRight size={18} className="text-zinc-700 group-hover:text-zinc-400 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-all duration-500" />
              </div>
              <div className="mt-auto pt-6">
                <h3 className="text-xl font-bold text-white tracking-tight mb-2">
                  Task-Based Growth
                </h3>
                <p className="text-zinc-500 text-sm leading-relaxed">
                  Bridge the gap between theory and practice. Work on real-world micro-internships guided by industry mentors.
                </p>
              </div>
            </BentoCard>

            {/* Card 3: Verified Portfolio — Small (spans 2) */}
            <BentoCard className="md:col-span-2 min-h-[280px]" glowColor="rgba(16,185,129,0.12)">
              <div className="flex justify-between items-start">
                <FeatureIcon color="bg-emerald-500/[0.12] border-emerald-500/[0.15] text-emerald-400">
                  <Briefcase size={22} />
                </FeatureIcon>
                <ArrowUpRight size={18} className="text-zinc-700 group-hover:text-zinc-400 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-all duration-500" />
              </div>
              <div className="mt-auto pt-6">
                <h3 className="text-xl font-bold text-white tracking-tight mb-2">
                  Verified Portfolio
                </h3>
                <p className="text-zinc-500 text-sm leading-relaxed">
                  Every task you complete adds a verified project to your UnFold profile, showing companies exactly what you&apos;re capable of.
                </p>
              </div>
            </BentoCard>

            {/* Card 4: AI Matching — Medium (spans 2) */}
            <BentoCard className="md:col-span-2 min-h-[280px]" glowColor="rgba(251,191,36,0.1)">
              <div className="flex justify-between items-start">
                <FeatureIcon color="bg-amber-500/[0.12] border-amber-500/[0.15] text-amber-400">
                  <Cpu size={22} />
                </FeatureIcon>
                <ArrowUpRight size={18} className="text-zinc-700 group-hover:text-zinc-400 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-all duration-500" />
              </div>
              <div className="mt-auto pt-6">
                <h3 className="text-xl font-bold text-white tracking-tight mb-2">
                  Smart Matching
                </h3>
                <p className="text-zinc-500 text-sm leading-relaxed">
                  Our algorithm matches students with tasks that align with their skills and career goals for maximum growth.
                </p>
              </div>
            </BentoCard>

            {/* Card 5: Community — Medium (spans 2) */}
            <BentoCard className="md:col-span-2 min-h-[280px]" glowColor="rgba(236,72,153,0.1)">
              <div className="flex justify-between items-start">
                <FeatureIcon color="bg-pink-500/[0.12] border-pink-500/[0.15] text-pink-400">
                  <Users2 size={22} />
                </FeatureIcon>
                <ArrowUpRight size={18} className="text-zinc-700 group-hover:text-zinc-400 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-all duration-500" />
              </div>
              <div className="mt-auto pt-6">
                <h3 className="text-xl font-bold text-white tracking-tight mb-2">
                  Mentor Network
                </h3>
                <p className="text-zinc-500 text-sm leading-relaxed">
                  Connect with senior professionals who guide you through tasks and share actionable career advice.
                </p>
              </div>
            </BentoCard>

          </div>
        </div>
      </div>

      {/* Shimmer animation (shared with hero) */}
      <style dangerouslySetInnerHTML={{ __html: `
        @keyframes shimmer-text {
          0%, 100% { background-position: 0% 50%; }
          50% { background-position: 100% 50%; }
        }
      `}} />
    </section>
  );
}
