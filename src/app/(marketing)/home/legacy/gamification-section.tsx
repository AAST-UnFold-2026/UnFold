'use client';

import React, { useRef, useEffect } from 'react';
import { Trophy, Flame, Target, Zap, Shield, Star, TrendingUp } from 'lucide-react';
import type { LucideIcon } from 'lucide-react';
import { gsap, ScrollTrigger } from '../_lib/gsap-init';
import { motion, useMotionValue, useSpring, useMotionTemplate } from 'framer-motion';

const EASE = [0.16, 1, 0.3, 1] as const;

interface Badge {
  name: string;
  description: string;
  icon: LucideIcon;
  color: string;
  glowColor: string;
  bgColor: string;
  borderColor: string;
  rarity: 'Common' | 'Rare' | 'Epic' | 'Legendary';
  rarityColor: string;
}

const BADGES: Badge[] = [
  {
    name: 'First Task',
    description: 'Complete your first micro-task',
    icon: Target,
    color: 'text-emerald-400',
    glowColor: 'rgba(52,211,153,0.25)',
    bgColor: 'bg-emerald-500/[0.1]',
    borderColor: 'border-emerald-500/[0.15]',
    rarity: 'Common',
    rarityColor: 'text-emerald-400',
  },
  {
    name: 'Streak Master',
    description: '7-day completion streak',
    icon: Flame,
    color: 'text-orange-400',
    glowColor: 'rgba(251,146,60,0.25)',
    bgColor: 'bg-orange-500/[0.1]',
    borderColor: 'border-orange-500/[0.15]',
    rarity: 'Rare',
    rarityColor: 'text-blue-400',
  },
  {
    name: 'Code Warrior',
    description: '10 development tasks completed',
    icon: Zap,
    color: 'text-violet-400',
    glowColor: 'rgba(167,139,250,0.25)',
    bgColor: 'bg-violet-500/[0.1]',
    borderColor: 'border-violet-500/[0.15]',
    rarity: 'Rare',
    rarityColor: 'text-blue-400',
  },
  {
    name: 'Team Player',
    description: 'Collaborate on 5 group projects',
    icon: Shield,
    color: 'text-cyan-400',
    glowColor: 'rgba(34,211,238,0.25)',
    bgColor: 'bg-cyan-500/[0.1]',
    borderColor: 'border-cyan-500/[0.15]',
    rarity: 'Epic',
    rarityColor: 'text-purple-400',
  },
  {
    name: 'Rising Star',
    description: 'Top 10% performer this month',
    icon: Star,
    color: 'text-amber-400',
    glowColor: 'rgba(251,191,36,0.25)',
    bgColor: 'bg-amber-500/[0.1]',
    borderColor: 'border-amber-500/[0.15]',
    rarity: 'Epic',
    rarityColor: 'text-purple-400',
  },
  {
    name: 'Legend',
    description: '50 tasks with 5-star ratings',
    icon: Trophy,
    color: 'text-yellow-400',
    glowColor: 'rgba(250,204,21,0.3)',
    bgColor: 'bg-yellow-500/[0.1]',
    borderColor: 'border-yellow-500/[0.15]',
    rarity: 'Legendary',
    rarityColor: 'text-yellow-400',
  },
];

function BadgeCard({ badge, index }: { badge: Badge; index: number }) {
  const cardRef = useRef<HTMLDivElement>(null);
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);

  const glow = useMotionTemplate`radial-gradient(200px circle at ${mouseX}px ${mouseY}px, ${badge.glowColor}, transparent 70%)`;
  const Icon = badge.icon;

  function onMouseMove(e: React.MouseEvent) {
    const rect = cardRef.current?.getBoundingClientRect();
    if (rect) {
      mouseX.set(e.clientX - rect.left);
      mouseY.set(e.clientY - rect.top);
    }
  }

  return (
    <div
      ref={cardRef}
      onMouseMove={onMouseMove}
      className="badge-card relative p-5 rounded-2xl bg-white/[0.02] border border-white/[0.06] hover:border-white/[0.12] transition-all duration-500 overflow-hidden group cursor-default preserve-3d"
    >
      <motion.div
        className="absolute inset-0 pointer-events-none opacity-0 group-hover:opacity-100 transition-opacity duration-500"
        style={{ background: glow }}
      />

      <div className="relative z-10 flex items-start justify-between mb-4">
        <div className={`w-12 h-12 rounded-xl ${badge.bgColor} border ${badge.borderColor} flex items-center justify-center shadow-lg group-hover:scale-110 transition-transform duration-500`}>
          <Icon className={`w-6 h-6 ${badge.color}`} />
        </div>
        <span className={`text-[9px] font-black uppercase tracking-[0.2em] ${badge.rarityColor} px-2 py-0.5 rounded-full bg-white/[0.04] border border-white/[0.06]`}>
          {badge.rarity}
        </span>
      </div>

      <h3 className="relative z-10 text-base font-bold text-white mb-1 tracking-tight">{badge.name}</h3>
      <p className="relative z-10 text-[13px] text-zinc-500 leading-relaxed">{badge.description}</p>

      {/* Decorative reflection line */}
      <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-700 pointer-events-none overflow-hidden">
        <div className="absolute top-0 -left-full w-full h-full bg-gradient-to-r from-transparent via-white/[0.03] to-transparent skew-x-12 animate-drift" />
      </div>
    </div>
  );
}

function XPProgressPreview() {
  const barRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    gsap.fromTo(barRef.current,
      { scaleX: 0 },
      {
        scaleX: 0.85,
        duration: 1.5,
        ease: 'power4.out',
        scrollTrigger: {
          trigger: '.xp-card',
          start: 'top 70%',
        }
      }
    );
  }, []);

  return (
    <div className="xp-card relative max-w-lg mx-auto">
      <div className="absolute -inset-3 bg-violet-500/[0.04] blur-[40px] rounded-3xl" />
      <div className="relative rounded-2xl border border-white/[0.08] bg-[#0a0a0c] p-6 shadow-2xl overflow-hidden preserve-3d">
        <div className="relative z-10 flex items-center justify-between mb-6">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-full bg-gradient-to-br from-violet-500 to-purple-600 flex items-center justify-center shadow-lg">
              <TrendingUp className="w-5 h-5 text-white" />
            </div>
            <div>
              <div className="text-sm font-bold text-white">Your Progress</div>
              <div className="text-[11px] text-zinc-500">Level 12 — Advanced</div>
            </div>
          </div>
          <div className="text-right">
            <div className="text-2xl font-black text-white">2,847</div>
            <div className="text-[10px] font-bold uppercase tracking-[0.2em] text-violet-400">XP</div>
          </div>
        </div>

        <div className="relative z-10 mb-6">
          <div className="flex justify-between text-[10px] font-bold text-zinc-600 mb-2">
            <span>Level 12</span>
            <span>Level 13 — 3,000 XP</span>
          </div>
          <div className="w-full h-3 bg-white/[0.04] rounded-full overflow-hidden border border-white/[0.04] p-[2px]">
            <div
              ref={barRef}
              className="h-full bg-gradient-to-r from-violet-500 via-purple-500 to-violet-400 rounded-full relative origin-left"
            >
              <div className="absolute right-0 top-1/2 -translate-y-1/2 w-3 h-3 bg-white rounded-full shadow-[0_0_12px_rgba(139,92,246,0.8)]" />
            </div>
          </div>
        </div>

        <div className="relative z-10 space-y-2.5">
          <span className="text-[10px] font-bold uppercase tracking-[0.2em] text-zinc-600 block">Recent Achievements</span>
          {[
            { name: 'First Task', icon: Target, color: 'text-emerald-400', bg: 'bg-emerald-500/[0.1]', time: '2h ago' },
            { name: 'Streak Master', icon: Flame, color: 'text-orange-400', bg: 'bg-orange-500/[0.1]', time: '1d ago' },
          ].map((achievement, i) => {
            const AchIcon = achievement.icon;
            return (
              <div key={achievement.name} className="flex items-center gap-3 p-3 rounded-xl bg-white/[0.02] border border-white/[0.04] hover:bg-white/[0.04] transition-colors">
                <div className={`w-8 h-8 rounded-lg ${achievement.bg} flex items-center justify-center`}>
                  <AchIcon className={`w-4 h-4 ${achievement.color}`} />
                </div>
                <span className="text-sm font-semibold text-white/70 flex-1">{achievement.name}</span>
                <span className="text-[11px] text-zinc-600">{achievement.time}</span>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}

export default function GamificationSection() {
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      // 1. Badge grid cascade
      gsap.fromTo('.badge-card',
        { opacity: 0, rotateX: 90, scale: 0.8, y: 50 },
        {
          opacity: 1, rotateX: 0, scale: 1, y: 0,
          duration: 1,
          stagger: 0.1,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: '.badge-grid',
            start: 'top 75%',
          }
        }
      );

      // 2. XP Orbs floating up
      const createOrb = () => {
        const orb = document.createElement('div');
        orb.className = 'absolute w-1 h-1 bg-violet-400/40 rounded-full pointer-events-none';
        orb.style.left = `${Math.random() * 100}%`;
        orb.style.bottom = '0';
        containerRef.current?.appendChild(orb);

        gsap.to(orb, {
          y: -200 - Math.random() * 300,
          x: (Math.random() - 0.5) * 100,
          opacity: 0,
          scale: 0.1,
          duration: 3 + Math.random() * 2,
          ease: 'power1.out',
          onComplete: () => orb.remove()
        });
      };

      const interval = setInterval(createOrb, 300);
      return () => clearInterval(interval);
    }, containerRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={containerRef}
      className="relative w-full py-32 overflow-hidden perspective-section"
      style={{ backgroundColor: 'var(--marketing-bg)' }}
    >
      <div className="absolute top-0 inset-x-0 h-px bg-gradient-to-r from-transparent via-white/[0.04] to-transparent" />
      <div className="absolute top-[10%] right-[10%] w-[600px] h-[600px] bg-amber-600/[0.04] rounded-full blur-[160px] pointer-events-none" />
      <div className="absolute bottom-[-5%] left-[20%] w-[500px] h-[500px] bg-violet-600/[0.04] rounded-full blur-[140px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6 relative z-10">
        <div className="text-center mb-24">
          <div className="gsap-reveal inline-flex items-center gap-2.5 px-5 py-2 rounded-full bg-amber-500/[0.06] border border-amber-500/[0.1] backdrop-blur-xl mb-6">
            <Trophy className="w-3.5 h-3.5 text-amber-400" />
            <span className="text-[10px] font-bold uppercase tracking-[0.35em] text-amber-400">Gamified Growth</span>
          </div>

          <h2 className="gsap-reveal text-5xl md:text-7xl font-black text-white tracking-[-0.04em] leading-[1.0] mb-6">
            Level up. Earn badges. <br />
            <span className="bg-clip-text text-transparent bg-gradient-to-r from-amber-400 via-orange-500 to-red-500 animate-shimmer-text">Stand out.</span>
          </h2>

          <p className="gsap-reveal text-xl text-zinc-400 max-w-2xl mx-auto leading-relaxed">
            Every task earns XP. Every milestone unlocks a badge. Companies see your verified achievements — not just a resume.
          </p>
        </div>

        <div className="grid lg:grid-cols-12 gap-16 items-start preserve-3d">
          <div className="lg:col-span-7 badge-grid grid grid-cols-2 md:grid-cols-3 gap-4">
            {BADGES.map((badge, i) => (
              <BadgeCard key={badge.name} badge={badge} index={i} />
            ))}
          </div>

          <div className="lg:col-span-5 flex flex-col gap-10">
            <XPProgressPreview />
            <div className="gsap-reveal text-center lg:text-left p-6 rounded-2xl bg-white/[0.02] border border-white/[0.04]">
              <p className="text-sm text-zinc-500 leading-relaxed italic">
                &quot;Companies filter candidates by badges and XP level. The more you earn, the more visible you become.&quot;
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
