'use client';

import React, { useEffect, useRef, useState } from 'react';
import { motion, animate, useInView } from 'framer-motion';
import { RotateCcw } from 'lucide-react';

const STATS = [
  {
    label: 'Active Students',
    value: 5400,
    suffix: '+',
    decimals: 0,
  },
  {
    label: 'Verified Companies',
    value: 120,
    suffix: '+',
    decimals: 0,
  },
  {
    label: 'Tasks Completed',
    value: 12400,
    suffix: '+',
    decimals: 0,
  },
  {
    label: 'Success Rate',
    value: 99.9,
    suffix: '%',
    decimals: 1,
  },
];

const EASE = [0.16, 1, 0.3, 1] as const;

function Counter({ 
  value, 
  prefix, 
  suffix, 
  decimals = 0, 
  playCount 
}: { 
  value: number; 
  prefix?: string; 
  suffix?: string; 
  decimals?: number; 
  playCount: number;
}) {
  const ref = useRef<HTMLSpanElement>(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  useEffect(() => {
    // Only animate if it's in view, or if playCount has been incremented (Replay clicked)
    if (!isInView && playCount === 0) return;
    
    const controls = animate(0, value, {
      duration: 1.8, // Snappy 1.8s duration like the demo
      ease: EASE,
      onUpdate(current) {
        if (ref.current) {
          if (value >= 1000) {
            ref.current.textContent = Math.floor(current).toLocaleString();
          } else {
            ref.current.textContent = current.toFixed(decimals);
          }
        }
      },
    });
    
    return () => controls.stop();
  }, [value, isInView, playCount, decimals]);

  return (
    <div className="flex items-baseline justify-center text-5xl md:text-6xl font-semibold tracking-[-0.04em] text-white">
      {prefix && <span className="text-violet-400/80 mr-1 text-4xl">{prefix}</span>}
      {/* tabular-nums prevents horizontal jumping when digits change */}
      <span ref={ref} className="tabular-nums">0</span>
      {suffix && <span className="text-cyan-400/80 ml-1 tracking-normal">{suffix}</span>}
    </div>
  );
}

export default function StatsSection() {
  const [playCount, setPlayCount] = useState(0);

  const handleReplay = () => {
    setPlayCount(prev => prev + 1);
  };

  return (
    <section className="relative w-full py-16 overflow-hidden" style={{ backgroundColor: 'var(--marketing-bg)' }}>
      {/* Background Ambience */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-full max-w-5xl h-full z-0 opacity-20 pointer-events-none">
        <div className="absolute top-0 left-1/4 w-[400px] h-[400px] bg-violet-600/20 blur-[150px] rounded-full" />
        <div className="absolute bottom-0 right-1/4 w-[400px] h-[400px] bg-cyan-600/20 blur-[150px] rounded-full" />
      </div>

      <div className="max-w-6xl mx-auto px-6 relative z-10 flex flex-col items-center">
        
        {/* Animated Counters Row */}
        <div className="flex flex-wrap justify-center gap-16 md:gap-24 mb-12">
          {STATS.map((stat, i) => (
            <motion.div
              key={stat.label}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ delay: i * 0.1, duration: 0.8, ease: EASE }}
              className="flex flex-col items-center text-center"
            >
              <Counter 
                value={stat.value} 
                suffix={stat.suffix} 
                decimals={stat.decimals} 
                playCount={playCount} 
              />
              <div className="text-zinc-500 font-mono font-bold uppercase tracking-[0.2em] text-[10px] md:text-xs mt-3">
                {stat.label}
              </div>
            </motion.div>
          ))}
        </div>

        {/* Replay Button (HyperSaaS Polish) */}
        <motion.button 
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ delay: 0.5, duration: 0.8 }}
          onClick={handleReplay}
          className="group flex items-center gap-2 px-4 py-2 rounded-full border border-white/10 hover:border-white/20 bg-white/5 hover:bg-white/10 transition-all text-xs font-bold uppercase tracking-widest text-zinc-400 hover:text-white"
        >
          <RotateCcw size={14} className="group-hover:-rotate-180 transition-transform duration-500 ease-out" />
          Replay
        </motion.button>

      </div>
    </section>
  );
}
