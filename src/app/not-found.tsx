"use client";

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import { motion } from 'framer-motion';
import { Home, ArrowLeft, Search } from '@/lib/icons';

/** Pre-computed particle positions — deterministic so SSR and client render identically. */
const PARTICLES = [
  { left: 12.5,  top: 23.4,  duration: 3.8, delay: 0.2 },
  { left: 34.1,  top: 67.8,  duration: 4.3, delay: 0.7 },
  { left: 58.9,  top: 11.2,  duration: 3.2, delay: 1.1 },
  { left: 75.3,  top: 88.5,  duration: 4.8, delay: 0.4 },
  { left: 22.7,  top: 45.6,  duration: 3.5, delay: 1.6 },
  { left: 47.6,  top: 72.3,  duration: 4.1, delay: 0.9 },
  { left: 83.2,  top: 33.1,  duration: 3.9, delay: 0.3 },
  { left: 61.4,  top: 55.9,  duration: 4.6, delay: 1.4 },
];

export default function NotFound() {
  const [isMounted, setIsMounted] = useState(false);

  useEffect(() => {
    setIsMounted(true);
  }, []);

  return (
    <div className="relative min-h-screen w-full bg-background flex items-center justify-center overflow-hidden">
      {/* ─── PREMIUM BACKGROUND ACCENTS ────────────────────────────────────────── */}
      <div className="absolute inset-0 z-0">
        <div className="absolute top-[-10%] left-[-10%] w-[600px] h-[600px] bg-primary/10 blur-[140px] rounded-full pointer-events-none" />
        <div className="absolute bottom-[10%] right-[-5%] w-[500px] h-[500px] bg-primary/5 blur-[120px] rounded-full pointer-events-none opacity-50" />
        
        {/* Animated Grid */}
        <motion.div 
          className="absolute inset-0 opacity-[0.03] dark:opacity-[0.05]"
          style={{ 
            backgroundImage: 'radial-gradient(circle, currentColor 1px, transparent 1px)',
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
          <h1 className="text-[12rem] md:text-[20rem] font-black leading-none tracking-tighter text-foreground/[0.03] select-none pointer-events-none font-display">
            404
          </h1>
          
          <div className="absolute inset-0 flex items-center justify-center">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3, duration: 0.8 }}
              className="text-foreground"
            >
              <Search className="w-16 h-16 mx-auto mb-6 text-primary/50" />
              <h2 className="text-4xl md:text-5xl font-black tracking-tight font-display">Did you make a typo?</h2>
            </motion.div>
          </div>
        </motion.div>

        <motion.p
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.5, duration: 0.8 }}
          className="text-muted-foreground text-lg md:text-xl max-w-md mx-auto mb-12 leading-relaxed font-medium"
        >
          The page you're looking for is not found.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.7, duration: 0.8 }}
          className="flex flex-col sm:flex-row items-center justify-center gap-4"
        >
          <Link href="/">
            <button className="px-8 py-4 rounded-full bg-foreground text-background font-black text-lg hover:opacity-90 transition-all flex items-center gap-2 group shadow-xl active:scale-95">
              <Home size={20} />
              Return Home
            </button>
          </Link>
          
          <button 
            onClick={() => window.history.back()}
            className="px-8 py-4 rounded-full bg-surface-raised border border-border text-foreground font-bold text-lg hover:bg-surface-sunken transition-all flex items-center gap-2 active:scale-95"
          >
            <ArrowLeft size={20} />
            Go Back
          </button>
        </motion.div>
      </div>

      {/* Floating Particles — rendered client-side only to avoid SSR/hydration mismatch */}
      {isMounted && PARTICLES.map((p, i) => (
        <motion.div
          key={i}
          className="absolute w-1 h-1 bg-primary/30 rounded-full"
          animate={{
            y: [-20, -100],
            x: Math.sin(i) * 50,
            opacity: [0, 0.5, 0],
          }}
          transition={{
            duration: p.duration,
            repeat: Infinity,
            delay: p.delay,
          }}
          style={{
            left: `${p.left}%`,
            top: `${p.top}%`,
          }}
        />
      ))}
    </div>
  );
}
