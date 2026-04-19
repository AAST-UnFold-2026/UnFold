'use client';

import React, { useRef, useState, useEffect } from 'react';
import { motion, useMotionValue, useSpring } from 'framer-motion';
import Image from 'next/image';
import Person1 from '@/assets/Person1.webp';
import Person2 from '@/assets/Person2.webp';
import { ArrowRight, Sparkles, Building2 } from 'lucide-react';

export default function Hero() {
  const [isLoaded, setIsLoaded] = useState(false);

  // Mouse tracking for the "Elite Glow" effect
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);

  const springConfig = { damping: 25, stiffness: 150 };
  const shadowX = useSpring(mouseX, springConfig);
  const shadowY = useSpring(mouseY, springConfig);

  useEffect(() => {
    setIsLoaded(true);
    const handleMouseMove = (e: MouseEvent) => {
      const { clientX, clientY } = e;
      mouseX.set(clientX);
      mouseY.set(clientY);
    };
    window.addEventListener('mousemove', handleMouseMove);
    return () => window.removeEventListener('mousemove', handleMouseMove);
  }, []);

  return (
    <section className="relative w-full min-h-screen flex items-center justify-center bg-[#020008] overflow-hidden pt-20">
      {/* ─── ELITE MOUSE TRACKING GLOW ────────────────────────────────────────── */}
      <motion.div
        className="pointer-events-none absolute inset-0 z-10 opacity-40"
        style={{
          background: `radial-gradient(600px circle at var(--x) var(--y), rgba(132, 45, 255, 0.15), transparent 80%)`,
        }}
        animate={{
          //@ts-ignore
          '--x': `${shadowX}px`,
          //@ts-ignore
          '--y': `${shadowY}px`,
        } as any}
      />

      {/* Background Polish */}
      <div className="absolute inset-0 z-0">
        <div className="absolute top-[-10%] left-[-10%] w-[600px] h-[600px] bg-violet-600/10 blur-[140px] rounded-full pointer-events-none" />
        <div className="absolute bottom-[10%] right-[-5%] w-[500px] h-[500px] bg-cyan-500/10 blur-[120px] rounded-full pointer-events-none" />

        <div
          className="absolute inset-0 opacity-[0.03]"
          style={{
            backgroundImage: 'radial-gradient(circle, white 1px, transparent 1px)',
            backgroundSize: '40px 40px'
          }}
        />
      </div>

      <div className="relative z-20 max-w-7xl mx-auto px-6 py-20 text-center">
        {/* Hero Badge */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={isLoaded ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
          className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/5 border border-white/10 text-violet-400 text-xs font-bold uppercase tracking-[0.25em] mb-10 shadow-2xl"
        >
          <Sparkles className="w-4 h-4 fill-current" />
          The future of professional growth
        </motion.div>

        {/* Main Heading */}
        <motion.h1
          initial={{ opacity: 0, y: 20 }}
          animate={isLoaded ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
          className="text-6xl md:text-8xl lg:text-9xl font-black tracking-tight text-white mb-8 leading-[0.9]"
        >
          Unfold Your <br />
          <span className="bg-linear-to-r from-violet-400 via-white to-cyan-400 bg-clip-text text-transparent italic">
            Career.
          </span>
        </motion.h1>

        {/* Subtitle */}
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={isLoaded ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8, delay: 0.2, ease: [0.16, 1, 0.3, 1] }}
          className="text-slate-400 text-lg md:text-xl max-w-3xl mx-auto leading-relaxed mb-12"
        >
          Gain Real-World Experience. Unfold connects university students with real companies
          through micro-internships guided by mentors, built on real tasks,
          and designed to prepare you for the professional world.
        </motion.p>

        {/* CTA Buttons */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={isLoaded ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8, delay: 0.3, ease: [0.16, 1, 0.3, 1] }}
          className="flex flex-col items-center justify-center gap-6"
        >
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4 w-full sm:w-auto">
            <button className="w-full sm:w-auto px-10 py-5 rounded-2xl bg-white text-black font-black text-xl hover:bg-slate-100 transition-all flex items-center justify-center gap-2 group shadow-[0_20px_50px_rgba(255,255,255,0.1)]">
              Join as Student
              <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
            </button>
          </div>

          <button className="flex items-center gap-2 text-slate-500 hover:text-white transition-colors text-sm font-semibold tracking-wide uppercase group">
            <Building2 size={16} className="group-hover:scale-110 transition-transform" />
            Join as a Company
          </button>
        </motion.div>

        {/* Social Proof / Avatars */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={isLoaded ? { opacity: 1 } : {}}
          transition={{ duration: 1, delay: 0.5 }}
          className="mt-20 flex flex-col items-center gap-6"
        >
          <div className="flex -space-x-4">
            {[Person1, Person2, Person1, Person2].map((img, i) => (
              <div key={i} className="w-12 h-12 rounded-full border-4 border-[#020008] overflow-hidden relative shadow-2xl">
                <Image src={img} alt="User" fill className="object-cover" />
              </div>
            ))}
            <div className="w-12 h-12 rounded-full border-4 border-[#020008] bg-violet-600 flex items-center justify-center text-white text-xs font-bold shadow-2xl">
              +5k
            </div>
          </div>
          <p className="text-slate-500 text-sm font-medium tracking-wide">
            Trusted by students and companies worldwide.
          </p>
        </motion.div>
      </div>

      {/* Decorative side elements */}
      <div className="absolute top-1/2 left-0 -translate-y-1/2 w-64 h-[600px] bg-linear-to-r from-violet-600/10 to-transparent blur-3xl opacity-30 pointer-events-none" />
      <div className="absolute top-1/2 right-0 -translate-y-1/2 w-64 h-[600px] bg-linear-to-l from-cyan-600/10 to-transparent blur-3xl opacity-30 pointer-events-none" />
    </section>
  );
}