'use client';

import React from 'react';
import { motion } from 'framer-motion';
import { Sparkles, ArrowRight, Building2 } from '@/lib/icons';
import MagneticButton from '@/app/(marketing)/_components/magnetic-button';
import { useRouter } from 'next/navigation';
import { useSession } from 'next-auth/react';
import { playClick } from '@/utils/audio';
import { getDashboardRoute } from '@/lib/routes';
import { tokens } from '@/lib/design-tokens';

const EASE = tokens.motion.easing.default;

export default function BottomCTA() {
  const router = useRouter();
  const { data: session, status } = useSession();

  const handleStudentClick = () => {
    playClick();
    router.push('/register?role=student');
  };

  const handleCompanyClick = () => {
    playClick();
    router.push('/register?role=company');
  };

  return (
    <section className="relative w-full py-24 bg-marketing-bg overflow-hidden flex items-center min-h-[60vh]">
      {/* Dynamic Background */}
      <div className="absolute inset-0 z-0">
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-violet-600/10 blur-[180px] rounded-full pointer-events-none" />
        <div className="absolute bottom-[-20%] right-[-10%] w-[600px] h-[600px] bg-violet-600/10 blur-[120px] rounded-full pointer-events-none" />
        <div
          className="absolute inset-0 opacity-[0.03]"
          style={{ backgroundImage: 'radial-gradient(circle, white 1px, transparent 1px)', backgroundSize: '48px 48px' }}
        />
      </div>

      <div className="relative z-10 max-w-5xl mx-auto px-6 text-center">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 1, ease: EASE }}
          className="flex flex-col items-center text-center space-y-8"
        >
          {/* Overline Badge */}
          <div className="inline-flex items-center gap-2.5 px-4 py-2 rounded-full bg-white/[0.03] border border-white/[0.08] mx-auto">
            <Sparkles size={14} style={{ color: tokens.colors.accent.DEFAULT }} />
            <span className="text-[10px] font-black uppercase tracking-[0.4em]" style={{ color: tokens.colors.marketing.text.secondary }}>
              Your future starts here.
            </span>
          </div>

          {/* Headline */}
          <h2 
            className="text-4xl md:text-6xl font-black font-display tracking-[-0.03em] leading-[1]"
            style={{ color: tokens.colors.marketing.text.primary }}
          >
            Stop applying. <br />
            <span className="bg-gradient-to-r from-violet-400 to-violet-200 bg-clip-text text-transparent">Start working.</span>
          </h2>

          <p 
            className="text-lg md:text-xl font-medium max-w-2xl mx-auto leading-relaxed pt-2"
            style={{ color: tokens.colors.marketing.text.secondary }}
          >
            The era of the resume is over. Build your verified portfolio, solve actual production tickets, and earn your place in the world’s best engineering teams.
          </p>

          {/* Buttons */}
          <div className="flex flex-col sm:flex-row items-center justify-center gap-6 pt-4">
            {status === 'authenticated' ? (
              <MagneticButton intensity={15}>
                <button
                  onClick={() => {
                    playClick();
                    router.push(getDashboardRoute(session?.user?.role));
                  }}
                  className="group relative h-14 pl-8 pr-2 rounded-full bg-white text-black font-black text-sm tracking-widest uppercase overflow-hidden transition-all duration-500 hover:scale-[1.02] active:scale-[0.98] shadow-[0_8px_24px_rgba(255,255,255,0.10)] flex items-center gap-6"
                >
                  <span className="relative z-10">Dashboard</span>
                  <div className="relative z-10 w-10 h-10 rounded-full bg-black text-white flex items-center justify-center group-hover:bg-violet-600 transition-colors duration-500">
                    <ArrowRight size={16} className="group-hover:translate-x-0.5 transition-transform" />
                  </div>
                </button>
              </MagneticButton>
            ) : (
              <>
                <MagneticButton intensity={15}>
                  <button
                    onClick={handleStudentClick}
                    className="group relative h-14 pl-8 pr-2 rounded-full bg-white text-black font-black text-sm tracking-widest uppercase overflow-hidden transition-all duration-500 hover:scale-[1.02] active:scale-[0.98] shadow-[0_8px_24px_rgba(255,255,255,0.10)] flex items-center gap-6"
                  >
                    <span className="relative z-10">Continue as Student</span>
                    <div className="relative z-10 w-10 h-10 rounded-full bg-black text-white flex items-center justify-center group-hover:bg-violet-600 transition-colors duration-500">
                      <ArrowRight size={16} className="group-hover:translate-x-0.5 transition-transform" />
                    </div>
                  </button>
                </MagneticButton>

                <MagneticButton intensity={15}>
                  <button
                    onClick={handleCompanyClick}
                    className="group h-14 px-8 rounded-full bg-transparent border border-white/20 text-white font-black text-sm tracking-widest uppercase hover:bg-white/5 hover:border-white/40 transition-all duration-300 flex items-center gap-3 active:scale-[0.98]"
                  >
                    <Building2 size={18} className="text-white/50 group-hover:text-white transition-colors" />
                    Continue as Company
                  </button>
                </MagneticButton>
              </>
            )}
          </div>
        </motion.div>
      </div>

      {/* Top Border */}
      <div className="absolute top-0 inset-x-0 h-px bg-linear-to-r from-transparent via-white/10 to-transparent" />
    </section>
  );
}
