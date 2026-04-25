'use client';

import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Sparkles, BrainCircuit, Rocket, ArrowRight, Bot } from 'lucide-react';
import { useTheme } from 'next-themes';
import Link from 'next/link';

export default function RecommendedTasksPage() {
  const { resolvedTheme } = useTheme();
  const [mounted, setMounted] = useState(false);
  useEffect(() => setMounted(true), []);

  if (!mounted) return <div className="min-h-screen bg-background" />;

  const isDark = resolvedTheme === 'dark';

  return (
    <div className="min-h-screen bg-background flex items-center justify-center p-6 relative overflow-hidden font-inter transition-colors duration-500">
      
      {/* Animated blobs */}
      <div className="fixed inset-0 pointer-events-none z-0 overflow-hidden">
        <motion.div animate={{ scale: [1, 1.14, 1], opacity: isDark ? [0.1, 0.15, 0.1] : [0.03, 0.06, 0.03] }} transition={{ duration: 9, repeat: Infinity, ease: 'easeInOut' }}
          className="absolute w-[800px] h-[800px] rounded-full blur-[120px]"
          style={{ background: 'radial-gradient(circle, var(--primary) 0%, transparent 70%)', top: '-20%', left: '-10%' }} />
        <motion.div animate={{ scale: [1, 1.1, 1], opacity: isDark ? [0.08, 0.12, 0.08] : [0.02, 0.05, 0.02] }} transition={{ duration: 11, repeat: Infinity, ease: 'easeInOut', delay: 2 }}
          className="absolute w-[600px] h-[600px] rounded-full blur-[120px]"
          style={{ background: 'radial-gradient(circle, var(--primary) 0%, transparent 70%)', bottom: '-10%', right: '-5%' }} />
      </div>

      {/* Grid pattern */}
      <div className="absolute inset-0 pointer-events-none" 
        style={{ 
          backgroundImage: `radial-gradient(${isDark ? 'rgba(255,255,255,0.03)' : 'rgba(0,0,0,0.02)'} 1px, transparent 1px)`,
          backgroundSize: '32px 32px',
          WebkitMaskImage: 'radial-gradient(ellipse 60% 60% at 50% 50%, black 70%, transparent 100%)'
        }} />
      
      <div className="max-w-3xl w-full text-center relative z-10">
        <motion.div
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
          className="mb-14 inline-block"
        >
          <div className="relative group">
            {/* Outer glow */}
            <div className="absolute inset-0 bg-primary blur-[80px] opacity-20 animate-pulse group-hover:opacity-30 transition-opacity" />
            
            {/* Bot container */}
            <div className="bg-card p-10 rounded-3xl shadow-2xl border border-border/50 relative overflow-hidden">
              <div className="absolute inset-0 bg-gradient-to-br from-primary/5 via-transparent to-primary/10" />
              <Bot className="w-24 h-24 text-primary relative z-10" strokeWidth={1.2} />
              
              {/* Floating brain icon */}
              <motion.div 
                animate={{ 
                  y: [0, -8, 0],
                  rotate: [0, 5, -5, 0]
                }}
                transition={{ duration: 5, repeat: Infinity, ease: "easeInOut" }}
                className="absolute -top-1 -right-1 bg-primary text-white p-4 rounded-[22px] shadow-xl z-20"
              >
                <BrainCircuit className="w-7 h-7" />
              </motion.div>

              {/* Orbital rings */}
              <div className="absolute inset-0 border-[1px] border-primary/10 rounded-3xl scale-90 animate-[spin_20s_linear_infinite]" />
              <div className="absolute inset-0 border-[1px] border-primary/5 rounded-3xl scale-110 animate-[spin_15s_linear_infinite_reverse]" />
            </div>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2, duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
        >
          <div className="inline-flex items-center gap-2.5 px-5 py-2 rounded-full bg-secondary border border-border text-primary text-[10px] font-black uppercase tracking-[0.4em] mb-10 shadow-sm">
            <Sparkles size={13} />
            AI-Powered Matching
          </div>
          
          <h1 className="font-display text-h1 font-black text-foreground tracking-tighter leading-h1 mb-8">
            Recommended <br />
            <span className="bg-gradient-to-r from-primary via-primary/80 to-primary/60 bg-clip-text text-transparent">Just for You</span>
          </h1>
          
          <p className="text-muted-foreground text-[18px] font-medium mb-14 leading-relaxed max-w-xl mx-auto">
            Our AI is currently analyzing your profile, skills, and preferences to curate a personalized selection of high-impact tasks. 
            <br className="hidden md:block" />
            Check back soon for opportunities tailored to your growth.
          </p>

          <div className="flex flex-col sm:flex-row items-center justify-center gap-6">
            <Link 
              href="/student/tasks"
              className="h-14 px-10 rounded-full bg-primary text-white flex items-center gap-3 group shadow-lg shadow-primary/25 hover:brightness-105 hover:scale-[1.02] active:scale-[0.98] transition-all"
            >
              <span className="font-black uppercase tracking-[0.4em] text-[12px]">Browse All Tasks</span>
              <ArrowRight size={18} className="group-hover:translate-x-1 transition-transform" />
            </Link>
            
            <Link 
              href="/student/profile"
              className="h-14 px-10 rounded-full bg-card border border-border text-foreground font-black uppercase tracking-[0.4em] text-[12px] hover:border-primary/40 hover:bg-secondary/50 transition-all shadow-raised flex items-center gap-3"
            >
              <span>Complete Profile</span>
              <Rocket size={18} />
            </Link>
          </div>
        </motion.div>

        {/* Feature list */}
        <motion.div 
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.5, duration: 1, ease: [0.22, 1, 0.36, 1] }}
          className="mt-28 grid grid-cols-1 md:grid-cols-3 gap-6"
        >
          {[
            { label: "Skill-Based", sub: "Matches your tech stack", icon: <Sparkles size={14} /> },
            { label: "Career Path", sub: "Aligned with your goals", icon: <Rocket size={14} /> },
            { label: "High Growth", sub: "Maximum learning impact", icon: <TrendingUp size={14} /> }
          ].map((f, i) => (
            <div key={i} className="text-left p-8 rounded-xl bg-card border border-border hover:border-primary/30 transition-all duration-normal group hover:shadow-floating">
              <div className="flex items-center gap-3 mb-4">
                <div className="w-10 h-10 rounded-xl bg-secondary flex items-center justify-center text-primary group-hover:bg-primary/10 transition-colors">
                  {f.label === "Skill-Based" ? <Sparkles size={16} /> : f.label === "Career Path" ? <Rocket size={16} /> : <BrainCircuit size={16} />}
                </div>
                <div className="text-[10px] font-black uppercase tracking-[0.4em] text-muted-foreground/60 group-hover:text-primary transition-colors">{f.label}</div>
              </div>
              <div className="text-foreground font-bold text-lg leading-tight tracking-tight">{f.sub}</div>
            </div>
          ))}
        </motion.div>
      </div>
    </div>
  );
}

function TrendingUp({ size, className }: { size?: number, className?: string }) {
  return (
    <svg 
      width={size || 24} 
      height={size || 24} 
      viewBox="0 0 24 24" 
      fill="none" 
      stroke="currentColor" 
      strokeWidth="2" 
      strokeLinecap="round" 
      strokeLinejoin="round" 
      className={className}
    >
      <polyline points="23 6 13.5 15.5 8.5 10.5 1 18" />
      <polyline points="17 6 23 6 23 12" />
    </svg>
  );
}
