'use client';

import React, { useEffect, useState } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import { Star, Briefcase, MousePointer2, ChevronRight, Sparkles, MoveRight } from 'lucide-react';
import Link from 'next/link';

const EASE = [0.16, 1, 0.3, 1] as const;

export default function Hero() {
  const [isLoaded, setIsLoaded] = useState(false);
  const { scrollY } = useScroll();
  
  const y1 = useTransform(scrollY, [0, 500], [0, 200]);
  const opacity = useTransform(scrollY, [0, 300], [1, 0]);
  const scale = useTransform(scrollY, [0, 300], [1, 0.95]);

  useEffect(() => {
    setIsLoaded(true);
  }, []);

  return (
    <section className="relative min-h-[100vh] flex flex-col items-center justify-center pt-32 pb-20 overflow-hidden bg-[#020008]">
      {/* ── Background: Billion-Dollar SaaS Mesh ── */}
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

        {/* Billion Dollar Headline */}
        <motion.h1
          initial={{ opacity: 0, y: 40 }}
          animate={isLoaded ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 1, delay: 0.2, ease: EASE }}
          style={{ y: y1, opacity, scale }}
          className="text-7xl md:text-[11rem] font-black text-white tracking-tight leading-[0.8] mb-12 select-none"
        >
          Your career,<br />
          <span className="text-transparent bg-clip-text bg-linear-to-r from-violet-400 via-white to-cyan-400 italic font-medium tracking-tighter">unfolded.</span>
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

        {/* Global Level CTAs */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={isLoaded ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 1, delay: 0.6, ease: EASE }}
          className="flex flex-col sm:flex-row items-center justify-center gap-6"
        >
          {/* Join as Student - The "Stripe" Primary */}
          <Link href="/register?role=student" className="w-full sm:w-auto">
            <button className="group relative w-full sm:w-auto h-16 md:h-20 px-12 rounded-full bg-white text-black font-black text-sm uppercase tracking-widest overflow-hidden transition-all duration-500 hover:scale-[1.03] active:scale-[0.97] shadow-[0_0_60px_rgba(255,255,255,0.1)]">
              <div className="absolute inset-0 bg-linear-to-tr from-violet-500/20 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-700" />
              <div className="flex items-center justify-center gap-3 relative z-10">
                Join as Student
                <MoveRight size={20} className="group-hover:translate-x-2 transition-transform duration-500" />
              </div>
            </button>
          </Link>
          
          {/* Join as Company - The "Vercel" Bordered */}
          <Link href="/register?role=company" className="w-full sm:w-auto">
            <button className="group relative w-full sm:w-auto h-16 md:h-20 px-12 rounded-full bg-black border border-white/10 text-white font-black text-sm uppercase tracking-widest transition-all duration-500 hover:bg-white/[0.08] hover:border-white/40 hover:scale-[1.03] active:scale-[0.97]">
              <div className="flex items-center justify-center gap-3">
                Join as Company
                <MousePointer2 size={18} className="text-cyan-400 group-hover:rotate-[15deg] group-hover:scale-110 transition-all duration-500" />
              </div>
            </button>
          </Link>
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
