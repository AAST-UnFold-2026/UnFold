'use client';

import React, { useEffect, useState, useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import { ArrowRight, Sparkles, MoveRight } from 'lucide-react';
import ParticleCanvas from "./_components/particle-canvas";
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
    <section
      ref={containerRef}
      className="relative min-h-[80vh] flex flex-col items-center justify-center pt-[calc(72px+6rem)] pb-12 overflow-x-clip"
    >
      {/* Background Ambience & Canvas */}
      <ParticleCanvas />

      <div className="absolute inset-0 z-0 pointer-events-none">
        {/* Dashed Grid Overlay */}
        <div
          className="absolute inset-0 border-dashed border-white/[0.02] opacity-50"
          style={{
            backgroundImage: 'linear-gradient(rgba(255,255,255,0.03) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.03) 1px, transparent 1px)',
            backgroundSize: '100px 100px',
          }}
        />

        {/* Subtle radial glows using tokens */}
        <div 
          className="absolute top-0 left-1/2 -translate-x-1/2 w-full h-[800px] max-w-[1200px]" 
          style={{ background: 'var(--marketing-glow-hero)' }} 
        />
        <div 
          className="absolute bottom-[-10%] left-[-10%] w-[500px] h-[500px] rounded-full blur-[120px]" 
          style={{ background: 'var(--marketing-glow-side-left)' }}
        />
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-6 text-center">
        {/* Floating Badge */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={isLoaded ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 1.2, ease: EASE }}
          className="inline-flex items-center gap-2.5 px-4 py-1.5 rounded-full bg-white/5 border border-white/10 backdrop-blur-md mb-12"
        >
          <Sparkles size={14} className="text-[var(--marketing-primary)]" />
          <span className="text-[11px] font-bold uppercase tracking-widest text-zinc-300">
            Micro-Internships. Evolved.
          </span>
        </motion.div>

        {/* HyperSaaS Headline */}
        <motion.h1
          style={{ y: y1, opacity, scale }}
          className="text-5xl md:text-7xl lg:text-8xl font-bold tracking-tight text-zinc-100 leading-tight mb-8"
        >
          <div className="overflow-hidden">
            <motion.div
              initial={{ y: "100%" }}
              animate={isLoaded ? { y: 0 } : {}}
              transition={{ duration: 1, ease: EASE }}
            >
              Your career,
            </motion.div>
          </div>
          <div className="overflow-hidden">
            <motion.div
              initial={{ y: "100%" }}
              animate={isLoaded ? { y: 0 } : {}}
              transition={{ duration: 1, delay: 0.1, ease: EASE }}
              className="text-transparent bg-clip-text bg-gradient-to-r from-zinc-300 via-zinc-400 to-zinc-600 font-bold tracking-tight"
            >
              unfolded.
            </motion.div>
          </div>
        </motion.h1>

        {/* Highly Readable Subheadline */}
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={isLoaded ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 1, delay: 0.3, ease: EASE }}
          className="max-w-3xl mx-auto text-xl text-zinc-100 font-semibold leading-relaxed mb-12"
        >
          The bridge between <span className="text-white">"Student"</span> and <span className="text-white">"Senior."</span> Tackle real-world tasks from the world’s best engineering teams and turn your potential into a <span className="text-transparent bg-clip-text font-bold" style={{ backgroundImage: 'var(--marketing-gradient-text)' }}>living portfolio.</span>
        </motion.p>

        {/* CTAs */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={isLoaded ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 1, delay: 0.5, ease: EASE }}
          className="flex flex-col sm:flex-row items-center justify-center gap-4"
        >
          <MagneticButton intensity={25}>
            <button
              onClick={() => {
                playClick();
                document.getElementById('latest-tasks')?.scrollIntoView({ behavior: 'smooth' });
              }}
              className="group h-14 pl-8 pr-3 rounded-full bg-white text-black font-semibold text-[13px] tracking-wide overflow-hidden transition-all duration-300 hover:scale-[1.02] shadow-[0_0_30px_rgba(255,255,255,0.1)] flex items-center gap-4"
            >
              <span>Start Exploring</span>
              <div className="w-9 h-9 rounded-full bg-black text-white flex items-center justify-center group-hover:bg-[#6D28D9] transition-colors">
                <ArrowRight size={16} className="group-hover:translate-x-0.5 transition-transform" />
              </div>
            </button>
          </MagneticButton>

          <MagneticButton intensity={15}>
            <button
              onClick={() => {
                playClick();
                document.getElementById('how-it-works')?.scrollIntoView({ behavior: 'smooth' });
              }}
              className="h-14 px-8 rounded-full bg-white/5 backdrop-blur-md border border-white/10 text-white font-semibold text-[13px] tracking-wide hover:bg-white/10 transition-all flex items-center gap-2"
            >
              How it Works
            </button>
          </MagneticButton>
        </motion.div>
      </div>
    </section>
  );
}
