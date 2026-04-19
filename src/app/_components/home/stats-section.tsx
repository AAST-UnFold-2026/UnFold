'use client';

import React, { useEffect, useRef, useState } from 'react';
import { motion, useScroll, useSpring, useTransform, animate } from 'framer-motion';
import { Users, Building2, Briefcase, TrendingUp } from 'lucide-react';

const STATS = [
  {
    label: 'Active Students',
    value: 5000,
    suffix: '+',
    icon: <Users className="w-6 h-6 text-violet-400" />,
  },
  {
    label: 'Partner Companies',
    value: 500,
    suffix: '+',
    icon: <Building2 className="w-6 h-6 text-cyan-400" />,
  },
  {
    label: 'Tasks Completed',
    value: 12000,
    suffix: '+',
    icon: <Briefcase className="w-6 h-6 text-emerald-400" />,
  },
  {
    label: 'Success Rate',
    value: 85,
    suffix: '%',
    icon: <TrendingUp className="w-6 h-6 text-amber-400" />,
  },
];

function Counter({ value, suffix }: { value: number; suffix: string }) {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const controls = animate(0, value, {
      duration: 2,
      ease: [0.16, 1, 0.3, 1],
      onUpdate(value) {
        if (ref.current) {
          ref.current.textContent = Math.round(value).toLocaleString() + suffix;
        }
      },
    });
    return () => controls.stop();
  }, [value, suffix]);

  return <div ref={ref} className="text-4xl md:text-5xl font-black text-white mb-2" />;
}

export default function StatsSection() {
  return (
    <section className="relative w-full py-32 bg-[#020008] border-y border-white/5 overflow-hidden">
      {/* Background Accents */}
      <div className="absolute inset-0 z-0 pointer-events-none">
        <div className="absolute top-1/2 left-1/4 -translate-y-1/2 w-[400px] h-[400px] bg-violet-600/5 blur-[120px] rounded-full" />
        <div className="absolute top-1/2 right-1/4 -translate-y-1/2 w-[400px] h-[400px] bg-cyan-600/5 blur-[120px] rounded-full" />
      </div>

      <div className="max-w-7xl mx-auto px-6 relative z-10">
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-12 lg:gap-8">
          {STATS.map((stat, i) => (
            <motion.div
              key={stat.label}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1, duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
              className="relative group flex flex-col items-center lg:items-start text-center lg:text-left"
            >
              <div className="mb-8 relative">
                <div className="absolute inset-0 rounded-2xl bg-white/10 blur-xl opacity-0 group-hover:opacity-100 transition-opacity" />
                <div className="relative p-4 rounded-2xl bg-white/[0.03] border border-white/10 group-hover:bg-white/[0.08] group-hover:border-white/20 transition-all duration-300 backdrop-blur-md">
                  {stat.icon}
                </div>
              </div>
              
              <div className="space-y-1">
                <Counter value={stat.value} suffix={stat.suffix} />
                
                <div className="text-slate-500 font-black uppercase tracking-[0.3em] text-[10px] md:text-[11px]">
                  {stat.label}
                </div>
              </div>
              
              {i < STATS.length - 1 && (
                <div className="absolute right-[-24px] top-1/2 -translate-y-1/2 w-px h-16 bg-white/[0.03] hidden lg:block" />
              )}
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}