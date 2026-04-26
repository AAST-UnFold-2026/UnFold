'use client';

import React, { useEffect, useState, useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import { tokens } from '@/lib/design-tokens';
import { ArrowRight, Sparkles, Star, Briefcase, MoveRight } from '@/lib/icons';
import { playClick } from "@/utils/audio";
import ParticleCanvas from "../particle-canvas";
import MagneticButton from "@/app/(marketing)/_components/magnetic-button";
import { useIsTouchDevice } from "@/lib/hooks/use-is-touch-device";

// --- Constants & Config ---

const EASE = tokens.motion.easing.default;

// --- Sub-components ---

/**
 * Layered spatial background
 */
const HeroBackground = ({ opacity: scrollOpacity }: { opacity: any }) => {
  return (
    <motion.div style={{ opacity: scrollOpacity }} className="absolute inset-0 z-0 pointer-events-none overflow-hidden">
      {/* Layer 1: Base */}
      <div className="absolute inset-0 bg-marketing-bg" style={{ backgroundColor: tokens.colors.marketing.base.background }} />

      {/* Layer 1.5: Interactive Particles */}
      <ParticleCanvas />

      {/* Layer 2: Primary Bloom */}
      <div
        className="absolute inset-0 z-10"
        style={{
          background: tokens.colors.gradient.heroBg,
        }}
      />

      {/* Layer 3: Orthogonal Dot Grid */}
      <div
        className="absolute inset-0 z-20 hidden md:block"
        style={{
          backgroundImage: 'radial-gradient(circle, rgba(255,255,255,0.07) 0.75px, transparent 0.75px)',
          backgroundSize: '32px 32px',
          maskImage: 'radial-gradient(ellipse 80% 60% at 50% 40%, black 30%, transparent 100%)',
          WebkitMaskImage: 'radial-gradient(ellipse 80% 60% at 50% 40%, black 30%, transparent 100%)',
        }}
      />

      {/* Layer 4: Noise Texture */}
      <div
        className="absolute inset-0 z-30 opacity-[0.025]"
        style={{
          backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 200 200' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noiseFilter'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.65' numOctaves='3' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noiseFilter)'/%3E%3C/svg%3E")`,
        }}
      />

      {/* Light Source (Ceiling Light) */}
      <div
        className="absolute z-40 blur-[80px]"
        style={{
          width: '600px',
          height: '600px',
          borderRadius: '50%',
          background: 'radial-gradient(circle, rgba(155,77,255,0.15) 0%, transparent 70%)',
          top: '-100px',
          left: '50%',
          transform: 'translateX(-50%)',
        }}
      />
    </motion.div>
  );
};

// --- Main Hero Component ---

export default function Hero() {
  const [isLoaded, setIsLoaded] = useState(false);
  const containerRef = useRef<HTMLElement>(null);
  const isTouch = useIsTouchDevice();

  // Scroll Transforms
  const { scrollY } = useScroll({
    target: containerRef,
    offset: ["start start", "end start"]
  });

  const scrollScale = useTransform(scrollY, [0, 300], [1, 0.95]);
  const scrollOpacity = useTransform(scrollY, [0, 300], [1, 0]);
  const scrollYMove = useTransform(scrollY, [0, 500], [0, 200]);

  useEffect(() => {
    setIsLoaded(true);
  }, []);

  return (
    <section
      ref={containerRef}
      className="relative min-h-[100vh] flex flex-col items-center justify-center pt-24 pb-12 overflow-hidden select-none"
    >
      {/* --- PHASE 1: SPATIAL ENVIRONMENT --- */}
      <HeroBackground opacity={scrollOpacity} />

      <div className="relative z-50 max-w-7xl mx-auto px-4 md:px-6 text-center flex flex-col items-center">
        {/* Direct Action Badge */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={isLoaded ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 1.2, ease: EASE }}
          className="inline-flex items-center gap-2 md:gap-2.5 px-3 md:px-4 py-1.5 md:py-2 rounded-full bg-white/[0.03] border border-white/[0.08] mb-6 md:mb-12 shadow-[0_8px_32px_rgba(0,0,0,0.4)] cursor-default group"
        >
          <Sparkles size={12} className="text-[#9B4DFF] md:w-3.5 md:h-3.5" />
          <span className="text-[9px] md:text-[10px] font-black uppercase tracking-[0.3em] md:tracking-[0.4em] text-zinc-500 group-hover:text-white transition-colors duration-500">
            Micro-Internships. Evolved.
          </span>
        </motion.div>

        {/* Display Headline */}
        <motion.h1
          style={{ y: scrollYMove, opacity: scrollOpacity, scale: scrollScale }}
          className="text-5xl sm:text-6xl md:text-8xl lg:text-[11rem] font-black font-display text-white tracking-[-0.04em] leading-[0.85] mb-6 md:mb-12 select-none flex flex-col items-center origin-center"
        >
          <div className="overflow-hidden pb-4">
            <motion.div
              initial={{ y: "100%" }}
              animate={isLoaded ? { y: 0 } : {}}
              transition={{ duration: 1, ease: EASE }}
            >
              Your career,
            </motion.div>
          </div>
          <div className="overflow-hidden pb-4">
            <motion.div
              initial={{ y: "100%" }}
              animate={isLoaded ? { y: 0 } : {}}
              transition={{ duration: 1, delay: 0.15, ease: EASE }}
              className="text-white relative"
            >
              unfolded<span style={{ color: tokens.colors.accent.DEFAULT }}>.</span>
            </motion.div>
          </div>
        </motion.h1>

        {/* Lead Paragraph */}
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={isLoaded ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 1, delay: 0.4, ease: EASE }}
          className="max-w-3xl mx-auto text-base sm:text-lg md:text-2xl text-zinc-400 font-medium leading-relaxed mb-10 md:mb-20"
        >
          The bridge between "student" and "Senior."
        </motion.p>

        {/* Reverted Primary CTAs */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={isLoaded ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 1, delay: 0.6, ease: EASE }}
          className="flex flex-col sm:flex-row items-stretch sm:items-center justify-center gap-3 md:gap-6 w-full sm:w-auto px-2 sm:px-0"
        >
          {isTouch ? (
            <button
              onClick={() => {
                playClick();
                document.getElementById('latest-tasks')?.scrollIntoView({ behavior: 'smooth' });
              }}
              className="group relative h-12 md:h-14 pl-6 md:pl-8 pr-2 rounded-full bg-white text-black font-black uppercase tracking-widest text-xs md:text-sm overflow-hidden transition-all duration-300 active:scale-[0.98] shadow-[0_8px_24px_rgba(255,255,255,0.1)] flex items-center justify-between gap-4 md:gap-6"
            >
              <span className="relative z-10">Explore Tasks</span>
              <div className="relative z-10 w-9 h-9 md:w-10 md:h-10 rounded-full bg-black text-white flex items-center justify-center">
                <ArrowRight size={16} className="md:w-[18px] md:h-[18px]" />
              </div>
            </button>
          ) : (
            <MagneticButton intensity={25}>
              <button
                onClick={() => {
                  playClick();
                  document.getElementById('latest-tasks')?.scrollIntoView({ behavior: 'smooth' });
                }}
                className="group relative h-14 pl-8 pr-2 rounded-full bg-white text-black font-black uppercase tracking-widest text-sm overflow-hidden transition-all duration-300 hover:scale-[1.02] active:scale-[0.98] shadow-[0_8px_24px_rgba(255,255,255,0.1)] flex items-center gap-6"
              >
                <span className="relative z-10 flex items-center gap-2">
                  Explore Tasks
                </span>
                <div className="relative z-10 w-10 h-10 rounded-full bg-black text-white flex items-center justify-center group-hover:bg-[#9B4DFF] transition-colors duration-300">
                  <ArrowRight size={18} className="group-hover:translate-x-0.5 transition-transform" />
                </div>
              </button>
            </MagneticButton>
          )}

          {isTouch ? (
            <button
              onClick={() => {
                playClick();
                document.getElementById('unified-features')?.scrollIntoView({ behavior: 'smooth' });
              }}
              className="h-12 md:h-14 px-6 md:px-8 rounded-full bg-transparent border border-white/20 text-white font-black uppercase tracking-widest text-xs md:text-sm transition-all duration-300 flex items-center justify-center active:scale-[0.98]"
            >
              How it works
            </button>
          ) : (
            <MagneticButton intensity={15}>
              <button
                onClick={() => {
                  playClick();
                  document.getElementById('unified-features')?.scrollIntoView({ behavior: 'smooth' });
                }}
                className="group h-14 px-8 rounded-full bg-transparent border border-white/20 text-white font-black uppercase tracking-widest text-sm hover:bg-white/5 hover:border-white/40 transition-all duration-300 flex items-center gap-3 active:scale-[0.98]"
              >
                How it works
              </button>
            </MagneticButton>
          )}
        </motion.div>

        {/* Footer Metrics Social Proof */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={isLoaded ? { opacity: 1 } : {}}
          transition={{ duration: 2, delay: 1 }}
          className="mt-16 md:mt-40 pt-12 md:pt-24 border-t border-white/5 grid grid-cols-1 md:grid-cols-3 gap-8 md:gap-16 w-full"
        >
          {[
            { label: 'Discover opportunities that match your skills', icon: Star, pulseColor: 'bg-violet-500' },
            { label: 'Learn from real company experiences', icon: Briefcase, pulseColor: 'bg-violet-400' },
            { label: 'Apply easily and track your progress', icon: MoveRight, pulseColor: 'bg-violet-600' },
          ].map((item, idx) => (
            <div key={idx} className="flex flex-col items-center md:items-start gap-3 md:gap-6 group text-center md:text-left">
              <div className="relative">
                {!isTouch && <div className={`absolute inset-0 ${item.pulseColor} opacity-0 group-hover:opacity-20 blur-xl rounded-full transition-opacity duration-700`} />}
                <div className="w-11 h-11 md:w-14 md:h-14 rounded-xl md:rounded-2xl bg-white/[0.03] border border-white/5 flex items-center justify-center text-slate-500 group-hover:text-white group-hover:border-white/20 group-hover:rotate-12 transition-all duration-700">
                  <item.icon size={20} strokeWidth={1.5} className="md:w-[26px] md:h-[26px]" />
                </div>
              </div>
              <span className="text-[9px] md:text-[10px] font-black uppercase tracking-[0.3em] md:tracking-[0.4em] text-slate-500 group-hover:text-slate-300 leading-relaxed transition-colors duration-500">
                {item.label}
              </span>
            </div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
