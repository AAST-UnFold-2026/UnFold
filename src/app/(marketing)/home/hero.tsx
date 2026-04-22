'use client';

import React, { useEffect, useState, useRef } from 'react';
import { motion, useScroll, useTransform, useSpring, useVelocity } from 'framer-motion';
import { ArrowRight, Play, Sparkles, Star, Briefcase, MoveRight } from 'lucide-react';
import ParticleCanvas from "./particle-canvas";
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
    <section ref={containerRef} className="relative min-h-[100vh] flex flex-col items-center justify-center pt-32 pb-20 overflow-hidden" style={{ backgroundColor: 'var(--marketing-bg)' }}>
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
          className="absolute bottom-[-20%] right-[-10%] w-[900px] h-[900px] bg-cyan-600/20 blur-[180px] rounded-full"
        />
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-6 text-center">
        {/* Floating "Why" Badge */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={isLoaded ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 1.2, ease: EASE }}
          className="inline-flex items-center gap-2.5 px-5 py-2 rounded-full bg-white/[0.03] border border-white/10 backdrop-blur-3xl mb-12 shadow-[0_0_40px_rgba(255,255,255,0.05)] cursor-default group"
        >
          <Sparkles size={14} className="text-violet-400 animate-pulse" />
          <span className="text-[10px] font-black uppercase tracking-[0.5em] text-slate-400 group-hover:text-white transition-colors duration-500">
            Micro-Internships. Evolved.
          </span>
        </motion.div>

        {/* Billion Dollar Headline - Kinetic Reveal */}
        <motion.h1
          style={{ y: y1, opacity, scale }}
          className="text-6xl md:text-8xl lg:text-[9rem] font-black text-white tracking-tight leading-[0.85] mb-8 select-none flex flex-col items-center origin-center"
        >
          <div className="overflow-hidden pb-4">
            <motion.div
              initial={{ y: "100%" }}
              animate={isLoaded ? { y: 0 } : {}}
              transition={{ duration: 1, ease: [0.16, 1, 0.3, 1] }}
            >
              Your career,
            </motion.div>
          </div>
          <div className="overflow-hidden pb-4">
            <motion.div
              initial={{ y: "100%" }}
              animate={isLoaded ? { y: 0 } : {}}
              transition={{ duration: 1, delay: 0.15, ease: [0.16, 1, 0.3, 1] }}
              className="text-transparent bg-clip-text bg-linear-to-r from-violet-400 via-white to-cyan-400 italic font-black tracking-tighter"
            >
              unfolded.
            </motion.div>
          </div>
        </motion.h1>

        {/* Enterprise-Level Subheadline */}
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={isLoaded ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 1, delay: 0.4, ease: EASE }}
          className="max-w-4xl mx-auto text-xl md:text-2xl text-slate-400 font-medium leading-[1.6] mb-20"
        >
          The bridge between <span className="text-white">"Student"</span> and <span className="text-white">"Senior."</span> Tackle real-world tasks from the world’s best engineering teams and turn your potential into a <span className="text-transparent bg-clip-text bg-linear-to-r from-violet-300 to-cyan-300 font-bold italic">living portfolio.</span>
        </motion.p>

        {/* Primary CTAs with Magnetic Buttons & Audio */}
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
              className="group relative h-14 pl-8 pr-2 rounded-full bg-white text-black font-bold text-sm tracking-widest uppercase overflow-hidden transition-all duration-500 hover:scale-[1.02] active:scale-[0.98] shadow-[0_0_40px_rgba(255,255,255,0.1)] flex items-center gap-6"
            >
              <span className="relative z-10 flex items-center gap-2">
                Start Exploring <Sparkles size={16} />
              </span>
              <div className="relative z-10 w-10 h-10 rounded-full bg-black text-white flex items-center justify-center group-hover:bg-violet-600 transition-colors duration-500">
                <ArrowRight size={18} className="group-hover:translate-x-0.5 transition-transform" />
              </div>
            </button>
          </MagneticButton>

          <MagneticButton intensity={15}>
            <button
              onClick={() => {
                playClick();
                document.getElementById('how-it-works')?.scrollIntoView({ behavior: 'smooth' });
              }}
              className="group h-14 px-8 rounded-full bg-transparent border border-white/20 text-white font-bold text-sm tracking-widest uppercase hover:bg-white/5 transition-all duration-300 flex items-center gap-3 active:scale-[0.98]"
            >
              How it Works
            </button>
          </MagneticButton>
        </motion.div>

        {/* Footer Metrics Social Proof */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={isLoaded ? { opacity: 1 } : {}}
          transition={{ duration: 2, delay: 1 }}
          className="mt-40 pt-24 border-t border-white/5 grid grid-cols-1 md:grid-cols-3 gap-16"
        >
          {[
            { label: 'Discover opportunities that match your skills', icon: Star, pulseColor: 'bg-violet-500' },
            { label: 'Learn from real company experiences', icon: Briefcase, pulseColor: 'bg-cyan-500' },
            { label: 'Apply easily and track your progress', icon: MoveRight, pulseColor: 'bg-emerald-500' },
          ].map((item, idx) => (
            <div key={idx} className="flex flex-col items-center md:items-start gap-6 group text-center md:text-left">
              <div className="relative">
                <div className={`absolute inset-0 ${item.pulseColor} opacity-0 group-hover:opacity-20 blur-xl rounded-full transition-opacity duration-700`} />
                <div className="w-14 h-14 rounded-2xl bg-white/[0.03] border border-white/5 flex items-center justify-center text-slate-500 group-hover:text-white group-hover:border-white/20 group-hover:rotate-12 transition-all duration-700">
                  <item.icon size={26} strokeWidth={1.5} />
                </div>
              </div>
              <span className="text-xs font-black uppercase tracking-[0.3em] text-slate-500 group-hover:text-slate-300 leading-relaxed transition-colors duration-500">
                {item.label}
              </span>
            </div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
