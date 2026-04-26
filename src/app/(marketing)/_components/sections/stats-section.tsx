'use client';

import React, { useEffect, useRef, useState } from 'react';
import { motion, animate, useInView } from 'framer-motion';
import { Users, Building2, Briefcase, TrendingUp } from '@/lib/icons';

const STATS = [
  {
    label: 'Active Students',
    value: 5000,
    suffix: '+',
    icon: <Users className="w-6 h-6 text-violet-400" />,
  },
  {
    label: 'Verified Companies',
    value: 500,
    suffix: '+',
    icon: <Building2 className="w-6 h-6 text-violet-400" />,
  },
  {
    label: 'Tasks Completed',
    value: 12000,
    suffix: '+',
    icon: <Briefcase className="w-6 h-6 text-violet-400" />,
  },
  {
    label: 'Success Rate',
    value: 85,
    suffix: '%',
    icon: <TrendingUp className="w-6 h-6 text-violet-500" />,
  },
];

const EASE = [0.16, 1, 0.3, 1] as const;

function Counter({ value, suffix }: { value: number; suffix: string }) {
  const ref = useRef<HTMLSpanElement>(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  useEffect(() => {
    if (!isInView) return;
    
    const controls = animate(0, value, {
      duration: 2.5,
      ease: EASE,
      onUpdate(current) {
        if (ref.current) {
          ref.current.textContent = Math.round(current).toLocaleString();
        }
      },
    });
    return () => controls.stop();
  }, [value, isInView]);

  return (
    <div className="text-4xl md:text-5xl font-black font-display text-white tracking-[-0.03em] mb-2">
      <span ref={ref}>0</span>
      {suffix}
    </div>
  );
}

export default function StatsSection() {
  return (
    <section className="relative w-full py-16 bg-marketing-bg overflow-hidden">
      {/* Background Ambience */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-full max-w-7xl h-full z-0 opacity-20 pointer-events-none">
        <div className="absolute top-0 left-1/4 w-[500px] h-[500px] bg-violet-600/20 blur-[180px] rounded-full" />
        <div className="absolute bottom-0 right-1/4 w-[500px] h-[500px] bg-violet-600/10 blur-[180px] rounded-full" />
      </div>

      <div className="max-w-7xl mx-auto px-4 md:px-6 relative z-10">
        <div className="flex flex-col items-center text-center space-y-4 md:space-y-6 mb-12 md:mb-20">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, ease: EASE }}
            className="inline-flex items-center gap-2.5 px-4 py-2 rounded-full bg-white/[0.03] border border-white/[0.08]"
          >
            <TrendingUp size={14} className="text-accent" />
            <span className="text-[10px] font-black uppercase tracking-[0.4em] text-zinc-500">
              By the numbers
            </span>
          </motion.div>

          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: 0.1, ease: EASE }}
            className="text-4xl sm:text-5xl md:text-7xl lg:text-8xl font-black font-display text-white leading-[0.9] tracking-[-0.03em]"
          >
            Exponential <br />
            <span className="text-zinc-500">Growth.</span>
          </motion.h2>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: 0.2, ease: EASE }}
            className="text-zinc-400 font-medium text-sm md:text-xl max-w-2xl leading-relaxed"
          >
            A global community of high-performing engineers and the world's most innovative companies.
          </motion.p>
        </div>

        <div className="grid grid-cols-2 lg:grid-cols-4 gap-8 md:gap-16 lg:gap-8">
          {STATS.map((stat, i) => (
            <motion.div
              key={stat.label}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ delay: i * 0.1, duration: 1, ease: EASE }}
              className="group flex flex-col items-center text-center"
            >
              {/* Icon Container */}
              <div className="mb-10 relative">
                <motion.div 
                  initial={{ scale: 0.8, opacity: 0 }}
                  whileInView={{ scale: 1, opacity: 1 }}
                  transition={{ delay: i * 0.1 + 0.3, duration: 0.8, ease: EASE }}
                  className="absolute inset-x-0 -bottom-4 h-px bg-linear-to-r from-transparent via-white/20 to-transparent" 
                />
                <div className="relative p-5 rounded-[24px] bg-white/[0.03] border border-white/10 group-hover:bg-white/[0.06] group-hover:border-white/20 group-hover:scale-110 transition-all duration-500 shadow-2xl backdrop-blur-xl">
                  {stat.icon}
                </div>
              </div>
              
              <Counter value={stat.value} suffix={stat.suffix} />
              
              <div className="text-slate-500 font-black uppercase tracking-[0.4em] text-[10px] mt-2">
                {stat.label}
              </div>

              {/* Decorative side border for large screens with energy pulse */}
              {i < STATS.length - 1 && (
                <div className="absolute right-[calc(-2rem-1px)] lg:right-[-4px] xl:right-[calc(-2rem-1px)] top-1/2 -translate-y-1/2 w-[1px] h-24 bg-linear-to-b from-transparent via-white/5 to-transparent hidden lg:block overflow-hidden">
                  <motion.div
                    animate={{ y: ['-100%', '200%'] }}
                    transition={{ duration: 2, repeat: Infinity, ease: 'linear', delay: i * 0.4 }}
                    className="w-full h-1/2 bg-linear-to-b from-transparent via-white/40 to-transparent"
                  />
                </div>
              )}
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
