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
    <section className="relative w-full py-24 bg-[#020008] border-y border-white/5">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-12 lg:gap-8">
          {STATS.map((stat, i) => (
            <motion.div
              key={stat.label}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1, duration: 0.5 }}
              className="relative group flex flex-col items-center lg:items-start text-center lg:text-left"
            >
              <div className="mb-6 p-3 rounded-2xl bg-white/5 border border-white/10 group-hover:bg-white/10 transition-all duration-300">
                {stat.icon}
              </div>
              
              <Counter value={stat.value} suffix={stat.suffix} />
              
              <div className="text-slate-500 font-bold uppercase tracking-[0.2em] text-[10px] md:text-xs">
                {stat.label}
              </div>
              
              {i < STATS.length - 1 && (
                <div className="absolute right-[-24px] top-1/2 -translate-y-1/2 w-px h-12 bg-white/5 hidden lg:block" />
              )}
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}