"use client";

import React from 'react';
import Link from 'next/link';
import { motion } from 'framer-motion';
import { Home, ArrowLeft, Search } from 'lucide-react';

export default function NotFound() {
  return (
    <div className="relative min-h-screen w-full bg-[#020008] flex items-center justify-center overflow-hidden">
      {/* ─── PREMIUM BACKGROUND ACCENTS ────────────────────────────────────────── */}
      <div className="absolute inset-0 z-0">
        <div className="absolute top-[-10%] left-[-10%] w-[600px] h-[600px] bg-violet-600/10 blur-[140px] rounded-full pointer-events-none" />
        <div className="absolute bottom-[10%] right-[-5%] w-[500px] h-[500px] bg-cyan-500/10 blur-[120px] rounded-full pointer-events-none" />
        
        {/* Animated Grid */}
        <motion.div 
          className="absolute inset-0 opacity-[0.03]"
          style={{ 
            backgroundImage: 'radial-gradient(circle, white 1px, transparent 1px)',
            backgroundSize: '40px 40px' 
          }}
          animate={{ opacity: [0.03, 0.05, 0.03] }}
          transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
        />
      </div>

      {/* ─── CONTENT ─────────────────────────────────────────────────────────── */}
      <div className="relative z-10 text-center px-6">
        <motion.div
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1, ease: [0.16, 1, 0.3, 1] }}
          className="relative mb-8"
        >
          {/* Large Ghost 404 */}
          <h1 className="text-[12rem] md:text-[20rem] font-black leading-none tracking-tighter text-white/[0.03] select-none pointer-events-none">
            404
          </h1>
          
          <div className="absolute inset-0 flex items-center justify-center">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3, duration: 0.8 }}
              className="bg-linear-to-b from-white to-slate-400 bg-clip-text text-transparent"
            >
              <Search className="w-16 h-16 mx-auto mb-6 text-violet-500/50" />
              <h2 className="text-4xl md:text-5xl font-black tracking-tight">Lost in the UnFold.</h2>
            </motion.div>
          </div>
        </motion.div>

        <motion.p
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.5, duration: 0.8 }}
          className="text-slate-500 text-lg md:text-xl max-w-md mx-auto mb-12 leading-relaxed font-medium"
        >
          The page you're looking for has unfolded into another dimension. 
          Let's get you back to your professional journey.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.7, duration: 0.8 }}
          className="flex flex-col sm:flex-row items-center justify-center gap-4"
        >
          <Link href="/">
            <button className="px-8 py-4 rounded-2xl bg-white text-black font-black text-lg hover:bg-slate-100 transition-all flex items-center gap-2 group shadow-[0_20px_40px_rgba(255,255,255,0.1)] active:scale-95">
              <Home size={20} />
              Return Home
            </button>
          </Link>
          
          <button 
            onClick={() => window.history.back()}
            className="px-8 py-4 rounded-2xl bg-white/5 border border-white/10 text-white font-bold text-lg hover:bg-white/10 transition-all flex items-center gap-2 active:scale-95"
          >
            <ArrowLeft size={20} />
            Go Back
          </button>
        </motion.div>
      </div>

      {/* Floating Particles */}
      {[...Array(8)].map((_, i) => (
        <motion.div
          key={i}
          className="absolute w-1 h-1 bg-violet-500/30 rounded-full"
          animate={{
            y: [-20, -100],
            x: Math.sin(i) * 50,
            opacity: [0, 0.5, 0],
          }}
          transition={{
            duration: 3 + Math.random() * 2,
            repeat: Infinity,
            delay: Math.random() * 2,
          }}
          style={{
            left: `${Math.random() * 100}%`,
            top: `${Math.random() * 100}%`,
          }}
        />
      ))}
    </div>
  );
}

