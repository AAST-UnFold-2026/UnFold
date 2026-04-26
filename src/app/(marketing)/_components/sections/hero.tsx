'use client';

import React, { useEffect, useState, useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import { ArrowRight, Play, Sparkles, Star, Briefcase, MoveRight } from '@/lib/icons';
import ParticleCanvas from "../particle-canvas";
import MagneticButton from "@/app/(marketing)/_components/magnetic-button";
import { playClick } from "@/utils/audio";

const EASE = [0.16, 1, 0.3, 1] as const;

export default function Hero() {
  const [isLoaded, setIsLoaded] = useState(false);
  const containerRef = useRef(null);
  const { scrollYProgress, scrollY } = useScroll({
    target: containerRef,
    offset: ["start start", "end start"]
  });

  const scale = useTransform(scrollY, [0, 300], [1, 0.95]);
  const opacity = useTransform(scrollY, [0, 300], [1, 0]);
  const y1 = useTransform(scrollY, [0, 500], [0, 200]);

  useEffect(() => {
    setIsLoaded(true);
  }, []);

  return (
    <section ref={containerRef} className="relative min-h-[100vh] flex flex-col items-center justify-center pt-24 pb-12 overflow-hidden bg-marketing-bg">
      {/* Background Ambience & Canvas */}
      <ParticleCanvas />
      <div className="absolute inset-0 z-0">
        <div
          className="absolute inset-0 opacity-[0.05]"
          style={{
            backgroundImage: 'radial-gradient(circle, white 1px, transparent 1px)',
            backgroundSize: '48px 48px'
          }}
        />

        {/* Prime Glows */}
        <motion.div
          animate={{
            scale: [1, 1.2, 1],
            opacity: [0.1, 0.2, 0.1],
          }}
          transition={{ duration: 10, repeat: Infinity, ease: 'easeInOut' }}
          className="absolute top-[-20%] left-[-10%] w-[1000px] h-[1000px] bg-violet-600/30 blur-[180px] rounded-full"
        />
        <motion.div
          animate={{
            scale: [1, 1.1, 1],
            opacity: [0.08, 0.15, 0.08],
          }}
          transition={{ duration: 12, repeat: Infinity, ease: 'easeInOut' }}
          className="absolute bottom-[-20%] right-[-10%] w-[900px] h-[900px] bg-violet-600/10 blur-[180px] rounded-full"
        />
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-6 text-center">
        {/* Direct Action Badge */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={isLoaded ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 1.2, ease: EASE }}
          className="inline-flex items-center gap-2.5 px-4 py-2 rounded-full bg-white/[0.03] border border-white/[0.08] mb-12 shadow-[0_8px_32px_rgba(0,0,0,0.4)] cursor-default group"
        >
          <Sparkles size={14} className="text-accent" />
          <span className="text-[10px] font-black uppercase tracking-[0.4em] text-zinc-500 group-hover:text-white transition-colors duration-500">
            Micro-Internships. Evolved.
          </span>
        </motion.div>

        {/* Display Headline — Aggressive Scale */}
        <motion.h1
          style={{ y: y1, opacity, scale }}
          className="text-6xl md:text-8xl lg:text-[11rem] font-black font-display text-white tracking-[-0.04em] leading-[0.85] mb-12 select-none flex flex-col items-center origin-center"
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
              className="text-white"
            >
              unfolded.
            </motion.div>
          </div>
        </motion.h1>

        {/* Lead Paragraph — Confident & Direct */}
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={isLoaded ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 1, delay: 0.4, ease: EASE }}
          className="max-w-3xl mx-auto text-xl md:text-2xl text-zinc-400 font-medium leading-relaxed mb-20"
        >
          The bridge between "student" and "Senior."
        </motion.p>

        {/* Standardized Primary CTAs */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={isLoaded ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 1, delay: 0.6, ease: EASE }}
          className="flex flex-col sm:flex-row items-center justify-center gap-6"
        >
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
              <div className="relative z-10 w-10 h-10 rounded-full bg-black text-white flex items-center justify-center group-hover:bg-accent transition-colors duration-300">
                <ArrowRight size={18} className="group-hover:translate-x-0.5 transition-transform" />
              </div>
            </button>
          </MagneticButton>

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
        </motion.div>

        {/* Specific Social Proof */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={isLoaded ? { opacity: 1 } : {}}
          transition={{ duration: 2, delay: 1 }}
          className="mt-40 pt-24 border-t border-white/[0.08] grid grid-cols-1 md:grid-cols-3 gap-16"
        >
          {[
            {
              label: 'Discover opportunities that match your skills', icon: Star
            },
            { label: 'Learn from real company experiences', icon: Briefcase },
            {
              label: 'Apply easily and track your progress', icon: MoveRight
            },
          ].map((item, idx) => (
            <div key={idx} className="flex flex-col items-center md:items-start gap-6 group text-center md:text-left">
              <div className="relative">
                <div className="w-14 h-14 rounded-2xl bg-white/[0.03] border border-white/[0.08] flex items-center justify-center text-zinc-500 group-hover:text-accent group-hover:border-accent/30 transition-all duration-500">
                  <item.icon size={26} strokeWidth={1.5} />
                </div>
              </div>
              <span className="text-[10px] font-black uppercase tracking-[0.4em] text-zinc-500 group-hover:text-zinc-300 leading-relaxed transition-colors duration-500">
                {item.label}
              </span>
            </div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
