'use client';

import React, { useRef, useEffect } from 'react';
import { gsap, ScrollTrigger } from '../_lib/gsap-init';

const STATS = [
  { label: 'Active Students', value: 1200, suffix: '+', color: 'from-violet-500 to-purple-600' },
  { label: 'Micro-tasks Done', value: 8500, suffix: '+', color: 'from-blue-500 to-cyan-500' },
  { label: 'Partner Companies', value: 150, suffix: '+', color: 'from-emerald-500 to-teal-500' },
  { label: 'Average Payout', value: 450, prefix: '$', color: 'from-orange-500 to-amber-500' },
];

function Counter({ stat }: { stat: typeof STATS[0] }) {
  const numberRef = useRef<HTMLSpanElement>(null);
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      const obj = { val: 0 };
      gsap.to(obj, {
        val: stat.value,
        duration: 2,
        ease: 'power3.out',
        scrollTrigger: {
          trigger: containerRef.current,
          start: 'top 85%',
        },
        onUpdate: () => {
          if (numberRef.current) {
            numberRef.current.textContent = Math.floor(obj.val).toLocaleString();
          }
        }
      });

      // 3D Tilt on the counter card
      gsap.fromTo(containerRef.current,
        { opacity: 0, y: 30, rotateX: 20 },
        {
          opacity: 1, y: 0, rotateX: 0,
          duration: 1,
          ease: 'power4.out',
          scrollTrigger: {
            trigger: containerRef.current,
            start: 'top 90%',
          }
        }
      );
    }, containerRef);

    return () => ctx.revert();
  }, [stat.value]);

  return (
    <div
      ref={containerRef}
      className="relative p-8 rounded-3xl bg-white/[0.02] border border-white/[0.04] overflow-hidden group hover:border-white/[0.12] transition-all duration-500 preserve-3d"
    >
      <div className="absolute inset-0 bg-gradient-to-br from-white/[0.02] to-transparent pointer-events-none" />
      <div className={`absolute -bottom-10 -right-10 w-32 h-32 bg-gradient-to-br ${stat.color} opacity-[0.03] blur-[40px] group-hover:opacity-[0.08] transition-opacity duration-700`} />

      <div className="relative z-10 flex flex-col items-center">
        <div className="text-[10px] font-bold uppercase tracking-[0.4em] text-zinc-500 mb-4">{stat.label}</div>
        <div className="flex items-baseline gap-1">
          {stat.prefix && <span className="text-3xl font-black text-white/40">{stat.prefix}</span>}
          <span
            ref={numberRef}
            className={`text-5xl md:text-6xl font-black tracking-tight bg-clip-text text-transparent bg-gradient-to-r ${stat.color}`}
          >
            0
          </span>
          {stat.suffix && <span className="text-3xl font-black text-white/40">{stat.suffix}</span>}
        </div>
      </div>

      {/* Decorative pulse ripple */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-40 h-40 border border-white/[0.03] rounded-full scale-0 group-hover:animate-[ripple-pulse_2s_infinite]" />
    </div>
  );
}

export default function StatsCounter() {
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      // Parallax background elements
      gsap.to('.stats-blob', {
        y: -50,
        scrollTrigger: {
          trigger: sectionRef.current,
          scrub: true
        }
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={sectionRef}
      className="relative py-32 overflow-hidden"
      style={{ backgroundColor: 'var(--marketing-bg)' }}
    >
      <div className="absolute top-0 left-1/4 w-[500px] h-[500px] bg-violet-600/[0.03] rounded-full blur-[160px] stats-blob" />
      <div className="absolute bottom-0 right-1/4 w-[400px] h-[400px] bg-emerald-600/[0.02] rounded-full blur-[140px] stats-blob" />

      <div className="max-w-7xl mx-auto px-6 relative z-10">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 perspective-section">
          {STATS.map((stat) => (
            <Counter key={stat.label} stat={stat} />
          ))}
        </div>
      </div>
    </section>
  );
}
