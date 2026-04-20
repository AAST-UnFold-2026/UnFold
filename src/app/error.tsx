"use client";

import React, { useEffect } from 'react';
import { motion } from 'framer-motion';
import { AlertTriangle, RefreshCcw, Home } from 'lucide-react';
import Link from 'next/link';

export default function Error({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  useEffect(() => {
    // Log the error to an error reporting service
    console.error(error);
  }, [error]);

  return (
    <div className="relative min-h-screen w-full bg-[#020008] flex items-center justify-center overflow-hidden">
      {/* ─── PREMIUM BACKGROUND ACCENTS ────────────────────────────────────────── */}
      <div className="absolute inset-0 z-0">
        <div className="absolute top-[-10%] left-[-10%] w-[600px] h-[600px] bg-red-600/10 blur-[140px] rounded-full pointer-events-none" />
        <div className="absolute bottom-[10%] right-[-5%] w-[500px] h-[500px] bg-amber-500/10 blur-[120px] rounded-full pointer-events-none" />
        
        {/* Subtle Grid */}
        <div 
          className="absolute inset-0 opacity-[0.03]"
          style={{ 
            backgroundImage: 'radial-gradient(circle, white 1px, transparent 1px)',
            backgroundSize: '40px 40px' 
          }}
        />
      </div>

      <div className="relative z-10 text-center px-6">
        <motion.div
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1, ease: [0.16, 1, 0.3, 1] }}
          className="relative mb-8"
        >
          {/* Large Ghost ERROR */}
          <h1 className="text-[10rem] md:text-[16rem] font-black leading-none tracking-tighter text-red-500/[0.05] select-none pointer-events-none uppercase">
            Error
          </h1>
          
          <div className="absolute inset-0 flex items-center justify-center">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3, duration: 0.8 }}
            >
              <AlertTriangle className="w-20 h-20 mx-auto mb-6 text-red-500/50" />
              <h2 className="text-4xl md:text-5xl font-black tracking-tight text-white">Something went wrong.</h2>
            </motion.div>
          </div>
        </motion.div>

        <motion.p
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.5, duration: 0.8 }}
          className="text-slate-500 text-lg md:text-xl max-w-md mx-auto mb-12 leading-relaxed font-medium"
        >
          We encountered an unexpected fold in the system. 
          Our engineers are already smoothing it out.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.7, duration: 0.8 }}
          className="flex flex-col sm:flex-row items-center justify-center gap-4"
        >
          <button 
            onClick={() => reset()}
            className="px-8 py-4 rounded-2xl bg-white text-black font-black text-lg hover:bg-slate-100 transition-all flex items-center gap-2 group shadow-[0_20px_40px_rgba(255,0,0,0.1)] active:scale-95"
          >
            <RefreshCcw size={20} className="group-hover:rotate-180 transition-transform duration-500" />
            Try Again
          </button>
          
          <Link href="/">
            <button className="px-8 py-4 rounded-2xl bg-white/5 border border-white/10 text-white font-bold text-lg hover:bg-white/10 transition-all flex items-center gap-2 active:scale-95">
              <Home size={20} />
              Return Home
            </button>
          </Link>
        </motion.div>
      </div>
    </div>
  );
}
