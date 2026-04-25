"use client";

import React from 'react';
import Link from 'next/link';
import { motion } from 'framer-motion';
import { Home, ArrowLeft, Search } from 'lucide-react';

export default function NotFound() {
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

      {/* Floating Particles */}
      {[...Array(8)].map((_, i) => (
        <motion.div
          key={i}
          className="absolute w-1 h-1 bg-primary/30 rounded-full"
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

