'use client';

import React from 'react';
import { motion } from 'framer-motion';
import { Sparkles, ArrowRight, Building2 } from 'lucide-react';
import MagneticButton from '@/app/(marketing)/_components/magnetic-button';
import { useRouter } from 'next/navigation';
import { useSession } from 'next-auth/react';
import { playClick } from '@/utils/audio';
import { getDashboardRoute } from '@/lib/routes';

export default function BottomCTA() {
  const router = useRouter();
  const { data: session, status } = useSession();

  const handleStudentClick = () => {
    playClick();
    if (status === 'authenticated' && session?.user?.role !== 'company') {
      router.push(getDashboardRoute(session?.user?.role));
    } else {
      router.push('/login');
    }
  };

  const handleCompanyClick = () => {
    playClick();
    if (status === 'authenticated' && session?.user?.role === 'company') {
      router.push('/company/dashboard');
    } else {
      router.push('/login');
    }
  };

  return (
    <section className="relative w-full py-40 overflow-hidden" style={{ backgroundColor: 'var(--marketing-bg)' }}>
      {/* Dynamic Background */}
      <div className="absolute inset-0 z-0">
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-violet-600/10 blur-[150px] rounded-full pointer-events-none" />
        <div className="absolute bottom-[-20%] right-[-10%] w-[600px] h-[600px] bg-cyan-600/10 blur-[120px] rounded-full pointer-events-none" />
        <div
          className="absolute inset-0 opacity-[0.03]"
          style={{ backgroundImage: 'radial-gradient(circle, white 1px, transparent 1px)', backgroundSize: '40px 40px' }}
        />
      </div>

      <div className="relative z-10 max-w-5xl mx-auto px-6 text-center">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 1, ease: [0.16, 1, 0.3, 1] }}
          className="space-y-8"
        >
          {/* Badge */}
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/5 border border-white/10 backdrop-blur-xl mx-auto">
            <Sparkles size={14} className="text-violet-400 animate-pulse" />
            <span className="text-[10px] font-black uppercase tracking-[0.3em] text-white/70">
              Your future starts here
            </span>
          </div>

          {/* Headline */}
          <h2 className="text-6xl md:text-8xl font-black text-white tracking-tighter leading-[0.9]">
            Ready to unfold <br />
            <span className="text-transparent bg-clip-text bg-linear-to-r from-violet-400 to-cyan-400 italic">your career?</span>
          </h2>

          <p className="text-xl text-slate-400 font-medium max-w-2xl mx-auto leading-relaxed pt-4 pb-8">
            Join thousands of students building their verified portfolios and top companies discovering the next generation of engineering talent.
          </p>

          {/* Buttons */}
          <div className="flex flex-col sm:flex-row items-center justify-center gap-6">
            {status === 'authenticated' ? (
              <MagneticButton intensity={20}>
                <button
                  onClick={() => {
                    playClick();
                    if (session?.user?.role === 'company') {
                      router.push('/company/dashboard');
                    } else {
                      router.push(getDashboardRoute(session?.user?.role));
                    }
                  }}
                  className="group relative h-16 pl-8 pr-2 rounded-full bg-white text-black font-bold text-sm tracking-widest uppercase overflow-hidden transition-all duration-500 hover:scale-[1.02] active:scale-[0.98] shadow-[0_0_40px_rgba(255,255,255,0.15)] flex items-center gap-6"
                >
                  <span className="relative z-10">Visit Dashboard</span>
                  <div className="relative z-10 w-12 h-12 rounded-full bg-black text-white flex items-center justify-center group-hover:bg-violet-600 transition-colors duration-500">
                    <ArrowRight size={18} className="group-hover:translate-x-0.5 transition-transform" />
                  </div>
                </button>
              </MagneticButton>
            ) : (
              <>
                <MagneticButton intensity={20}>
                  <button
                    onClick={handleStudentClick}
                    className="group relative h-16 pl-8 pr-2 rounded-full bg-white text-black font-bold text-sm tracking-widest uppercase overflow-hidden transition-all duration-500 hover:scale-[1.02] active:scale-[0.98] shadow-[0_0_40px_rgba(255,255,255,0.15)] flex items-center gap-6"
                  >
                    <span className="relative z-10">Continue as Student</span>
                    <div className="relative z-10 w-12 h-12 rounded-full bg-black text-white flex items-center justify-center group-hover:bg-violet-600 transition-colors duration-500">
                      <ArrowRight size={18} className="group-hover:translate-x-0.5 transition-transform" />
                    </div>
                  </button>
                </MagneticButton>

                <MagneticButton intensity={15}>
                  <button
                    onClick={handleCompanyClick}
                    className="group h-16 px-8 rounded-full bg-transparent border border-white/20 text-white font-bold text-sm tracking-widest uppercase hover:bg-white/5 transition-all duration-300 flex items-center gap-3 active:scale-[0.98]"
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
