'use client';

import React, { useState, useEffect, useMemo } from 'react';
import { motion, AnimatePresence, useScroll, useTransform } from 'framer-motion';
import Image from 'next/image';
import { useRouter } from 'next/navigation';
import { useSession } from 'next-auth/react';
import { ArrowRight, Sparkles, Building2, ChevronRight, CheckCircle2 } from 'lucide-react';

/**
 * STRIPE/VERCEL LEVEL DESIGN SYSTEM TOKENS
 */
const EASE = [0.16, 1, 0.3, 1]; // Industrial ease-out
const SPRING = { type: 'spring', stiffness: 260, damping: 20 };

/**
 * MAIN COMPONENT: Hero
 * A complete refactor focusing on architectural clarity and Stripe-level aesthetics.
 */
export default function Hero() {
  const { data: session, status } = useSession();
  const router = useRouter();
  const [isLoaded, setIsLoaded] = useState(false);

  useEffect(() => {
    setIsLoaded(true);
  }, []);

  const handleJoin = (targetRole: 'student' | 'company') => {
    if (status === 'unauthenticated') {
      router.push('/register');
      return;
    }

    if (status === 'authenticated') {
      const userRole = session?.user?.role;
      
      // If the user's role matches the target role, take them to their dashboard
      if (userRole === targetRole) {
        router.push(targetRole === 'student' ? '/dashboard' : '/company/dashboard');
      } else {
        // If there's a mismatch, take them to their actual dashboard since they are already logged in
        router.push(userRole === 'company' ? '/company/dashboard' : '/dashboard');
      }
    }
  };

  return (
    <section className="relative w-full min-h-screen flex flex-col items-center justify-center bg-[#020008] overflow-hidden pt-32 pb-20">
      {/* ─── ELITE BACKGROUND SYSTEM ──────────────────────────────────────────── */}
      <div className="absolute inset-0 z-0 pointer-events-none">
        {/* Dynamic Glows */}
        <div className="absolute top-[-10%] left-[-5%] w-[800px] h-[800px] bg-violet-600/10 blur-[160px] rounded-full opacity-60" />
        <div className="absolute bottom-[10%] right-[-5%] w-[600px] h-[600px] bg-cyan-500/10 blur-[140px] rounded-full opacity-40" />

        {/* Fine-grain Grid Pattern */}
        <div
          className="absolute inset-0 opacity-[0.02]"
          style={{
            backgroundImage: 'radial-gradient(circle, white 1px, transparent 1px)',
            backgroundSize: '40px 40px'
          }}
        />
      </div>

      <div className="relative z-20 container max-w-7xl mx-auto px-6 text-center">
        {/* Brand Badge */}
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={isLoaded ? { opacity: 1, scale: 1 } : {}}
          transition={{ duration: 1, ease: EASE }}
          className="inline-flex items-center gap-3 px-4 py-2 rounded-full bg-white/[0.03] border border-white/10 backdrop-blur-xl mb-12 shadow-2xl"
        >
          <div className="flex items-center justify-center w-5 h-5 rounded-full bg-violet-500/20">
            <Sparkles className="w-3 h-3 text-violet-400" />
          </div>
          <span className="text-[10px] font-black uppercase tracking-[0.3em] text-white/70">
            The Industry-Leading Career Platform
          </span>
          <ChevronRight className="w-3 h-3 text-white/30" />
        </motion.div>

        {/* Hero Title: Structured for maximum impact */}
        <motion.h1
          initial={{ opacity: 0, y: 30 }}
          animate={isLoaded ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 1, delay: 0.1, ease: EASE }}
          className="text-6xl md:text-8xl lg:text-9xl font-black text-white mb-8 tracking-tighter leading-[0.85]"
        >
          Unfold Your <br />
          <span className="bg-linear-to-r from-violet-400 via-white to-cyan-400 bg-clip-text text-transparent italic tracking-tight">
            Potential.
          </span>
        </motion.h1>

        {/* Value Proposition */}
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={isLoaded ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 1, delay: 0.2, ease: EASE }}
          className="max-w-2xl mx-auto text-slate-400 text-lg md:text-xl font-medium leading-relaxed mb-14"
        >
          Connect with world-class companies through micro-internships.
          Gain real-world experience, get mentor-backed feedback, and
          <span className="text-white"> bridge the gap </span>
          between university and career.
        </motion.p>

        {/* CTA Orchestration */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={isLoaded ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 1, delay: 0.3, ease: EASE }}
          className="flex flex-col sm:flex-row items-center justify-center gap-6"
        >
          {status === 'authenticated' ? (
            /* Logged In State: Role-aware navigation */
            <div className="flex flex-col sm:flex-row items-center justify-center gap-6">
              {session?.user?.role === 'admin' ? (
                <>
                  <button 
                    onClick={() => router.push('/dashboard')}
                    className="group relative w-full sm:w-auto px-10 py-5 rounded-2xl bg-white text-black font-black text-lg transition-all hover:bg-slate-100 hover:shadow-[0_20px_40px_rgba(255,255,255,0.15)] flex items-center justify-center gap-3 overflow-hidden"
                  >
                    <span className="relative z-10">View Student Workspace</span>
                    <ArrowRight className="relative z-10 w-5 h-5 group-hover:translate-x-1 transition-transform" />
                    <div className="absolute inset-0 bg-linear-to-tr from-transparent via-black/[0.02] to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />
                  </button>
                  <button 
                    onClick={() => router.push('/company/dashboard')}
                    className="flex items-center gap-3 px-8 py-5 rounded-2xl bg-white/[0.03] border border-white/10 text-white font-bold text-lg hover:bg-white/[0.08] transition-all group shadow-xl"
                  >
                    <Building2 className="w-5 h-5 text-slate-500 group-hover:text-cyan-400 transition-colors" />
                    <span>View Partner Dashboard</span>
                  </button>
                </>
              ) : (
                <button 
                  onClick={() => {
                    const role = session?.user?.role;
                    if (role === 'company') router.push('/company/dashboard');
                    else router.push('/dashboard');
                  }}
                  className="group relative w-full sm:w-auto px-12 py-5 rounded-2xl bg-white text-black font-black text-lg transition-all hover:bg-slate-100 hover:shadow-[0_20px_40px_rgba(255,255,255,0.15)] flex items-center justify-center gap-3 overflow-hidden"
                >
                  <span className="relative z-10">Go to {session?.user?.role === 'company' ? 'Dashboard' : 'Workspace'}</span>
                  <ArrowRight className="relative z-10 w-5 h-5 group-hover:translate-x-1 transition-transform" />
                  <div className="absolute inset-0 bg-linear-to-tr from-transparent via-black/[0.02] to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />
                </button>
              )}
            </div>
          ) : (
            /* Guest State: Role-specific acquisition */
            <>
              <button 
                onClick={() => handleJoin('student')}
                className="group relative w-full sm:w-auto px-10 py-5 rounded-2xl bg-white text-black font-black text-lg transition-all hover:bg-slate-100 hover:shadow-[0_20px_40px_rgba(255,255,255,0.15)] flex items-center justify-center gap-3 overflow-hidden"
              >
                <span className="relative z-10">Join as Student</span>
                <ArrowRight className="relative z-10 w-5 h-5 group-hover:translate-x-1 transition-transform" />
                <div className="absolute inset-0 bg-linear-to-tr from-transparent via-black/[0.02] to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />
              </button>

              <button 
                onClick={() => handleJoin('company')}
                className="flex items-center gap-3 px-8 py-5 rounded-2xl bg-white/[0.03] border border-white/10 text-white font-bold text-lg hover:bg-white/[0.08] transition-all group shadow-xl"
              >
                <Building2 className="w-5 h-5 text-slate-500 group-hover:text-cyan-400 transition-colors" />
                <span>Join as Company</span>
              </button>
            </>
          )}
        </motion.div>

        {/* Feature Highlights */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={isLoaded ? { opacity: 1 } : {}}
          transition={{ duration: 1, delay: 0.5 }}
          className="mt-12 flex flex-wrap items-center justify-center gap-8 text-[10px] font-black uppercase tracking-[0.2em] text-slate-600"
        >
          <div className="flex items-center gap-2">
            <CheckCircle2 className="w-4 h-4 text-emerald-500/50" />
            Verified Mentors
          </div>
          <div className="flex items-center gap-2">
            <CheckCircle2 className="w-4 h-4 text-emerald-500/50" />
            Real Industry Tasks
          </div>
          <div className="flex items-center gap-2">
            <CheckCircle2 className="w-4 h-4 text-emerald-500/50" />
            Fast-Track Hiring
          </div>
        </motion.div>

        {/* ─── ELITE SOCIAL PROOF ───────────────────────────────────────────── */}
        {/* Removed icons as requested */}
      </div>

      {/* Industrial Side Gradients */}
      <div className="absolute top-1/2 left-0 -translate-y-1/2 w-[30%] h-full bg-linear-to-r from-violet-600/5 to-transparent blur-3xl opacity-20 pointer-events-none" />
      <div className="absolute top-1/2 right-0 -translate-y-1/2 w-[30%] h-full bg-linear-to-l from-cyan-600/5 to-transparent blur-3xl opacity-20 pointer-events-none" />
    </section>
  );
}