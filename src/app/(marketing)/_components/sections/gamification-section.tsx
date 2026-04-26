'use client';

import React, { useState, useRef, useEffect } from 'react';
import { motion, useMotionValue, useSpring, useTransform } from 'framer-motion';
import { ShieldCheck, Trophy, Award, Sparkles, Zap, Star, Target } from '@/lib/icons';
import { tokens } from '@/lib/design-tokens';

const EASE = tokens.motion.easing.default;

const BADGES = [
  {
    name: 'First Ship',
    rarity: 'Common',
    reward: '1,000 XP',
    icon: Award,
    color: 'text-zinc-500',
    glow: 'rgba(255, 255, 255, 0.05)',
    style: 'matte'
  },
  {
    name: 'Code Warrior',
    rarity: 'Rare',
    reward: '2,500 XP',
    icon: Zap,
    color: 'text-blue-400',
    glow: 'rgba(96, 165, 250, 0.3)',
    style: 'glow'
  },
  {
    name: 'Rising Star',
    rarity: 'Epic',
    reward: '5,000 XP',
    icon: Sparkles,
    color: 'text-accent',
    glow: 'rgba(155, 77, 255, 0.3)',
    style: 'glass'
  },
  {
    name: 'Merge Mage',
    rarity: 'Legendary',
    reward: '12,500 XP',
    icon: Trophy,
    color: 'text-amber-400',
    glow: 'rgba(251, 191, 36, 0.5)',
    style: 'iridescent'
  },
  {
    name: 'Zero Bugs',
    rarity: 'Mythic',
    reward: '25,000 XP',
    icon: ShieldCheck,
    color: 'text-white',
    glow: 'rgba(255, 255, 255, 0.8)',
    style: 'iridescent'
  }
];

function BadgeCard({ badge, index }: { badge: typeof BADGES[0], index: number }) {
  const cardRef = useRef<HTMLDivElement>(null);
  const [isHovered, setIsHovered] = useState(false);

  const x = useMotionValue(0);
  const y = useMotionValue(0);

  const mouseXSpring = useSpring(x);
  const mouseYSpring = useSpring(y);

  const rotateX = useTransform(mouseYSpring, [-0.5, 0.5], ["15deg", "-15deg"]);
  const rotateY = useTransform(mouseXSpring, [-0.5, 0.5], ["-15deg", "15deg"]);

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const mouseX = e.clientX - rect.left;
    const mouseY = e.clientY - rect.top;
    const xPct = mouseX / rect.width - 0.5;
    const yPct = mouseY / rect.height - 0.5;
    x.set(xPct);
    y.set(yPct);

    // Set custom properties for shimmer
    e.currentTarget.style.setProperty('--mouse-x', `${mouseX}px`);
    e.currentTarget.style.setProperty('--mouse-y', `${mouseY}px`);
  };

  const handleMouseLeave = () => {
    x.set(0);
    y.set(0);
    setIsHovered(false);
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{
        delay: index * 0.1,
        duration: 0.8,
        ease: tokens.motion.textAnimation.fadeUp.ease
      }}
      className="relative aspect-[3/4.2] group"
      style={{ perspective: "1500px" }}
    >
      <motion.div
        onMouseMove={handleMouseMove}
        onMouseEnter={() => setIsHovered(true)}
        onMouseLeave={handleMouseLeave}
        style={{
          rotateX,
          rotateY,
          transformStyle: "preserve-3d",
          '--badge-glow': badge.glow
        } as any}
        className={`w-full h-full rounded-[2.5rem] border border-white/10 bg-white/[0.03] backdrop-blur-3xl p-8 flex flex-col justify-between transition-all duration-700 relative overflow-hidden ${isHovered ? 'shadow-[0_40px_100px_-20px_var(--badge-glow)]' : ''
          }`}
      >
        {/* Shimmer effect for Legendary */}
        {badge.style === 'iridescent' && (
          <div
            className="absolute inset-0 opacity-0 group-hover:opacity-30 transition-opacity duration-700 mix-blend-overlay pointer-events-none"
            style={{
              background: `radial-gradient(circle at var(--mouse-x) var(--mouse-y), rgba(255,255,255,0.8) 0%, transparent 60%)`
            }}
          />
        )}

        {/* Glass reflection for Epic */}
        {badge.style === 'glass' && (
          <div className="absolute inset-0 bg-gradient-to-tr from-white/10 via-white/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-700" />
        )}

        <div className="relative z-10 space-y-4">
          <div className={`text-[10px] font-black tracking-[0.5em] uppercase ${['Legendary', 'Mythic'].includes(badge.rarity) ? 'animate-pulse' : ''} ${badge.color}`}>
            {badge.rarity}
          </div>
          <h3 className="text-3xl font-black font-display text-white tracking-tight leading-none">
            {badge.name}
          </h3>
        </div>

        <div className="relative flex-1 flex items-center justify-center">
          <div className={`absolute w-40 h-40 rounded-full border border-dashed border-white/5 ${['Legendary', 'Mythic'].includes(badge.rarity) ? 'animate-[spin_12s_linear_infinite]' : ''}`} />

          <motion.div
            style={{ translateZ: "50px" }}
            className="relative z-20 group-hover:scale-110 transition-transform duration-700"
          >
            <badge.icon size={64} className={`${badge.color} opacity-40 group-hover:opacity-100 transition-opacity duration-700`} strokeWidth={1} />
          </motion.div>

          <div className="absolute inset-0 blur-[60px] opacity-0 group-hover:opacity-30 transition-all duration-1000 scale-50 group-hover:scale-125" style={{ background: badge.glow }} />
        </div>

        <div className="relative z-10 flex justify-between items-end border-t border-white/5 pt-8">
          <div>
            <div className="text-[9px] font-black text-white/20 uppercase tracking-[0.3em] mb-1">XP Reward</div>
            <div className="text-xl font-bold text-white/80 tracking-tighter">{badge.reward}</div>
          </div>
          <div className="text-[10px] font-black text-white/10 tracking-tighter">UNFOLD</div>
        </div>
      </motion.div>
    </motion.div>
  );
}

export default function GamificationSection() {
  const containerRef = useRef<HTMLDivElement>(null);

  return (
    <section
      ref={containerRef}
      className="relative py-16 px-8 bg-marketing-bg overflow-hidden"
    >
      {/* Premium Divider */}
      <div className="absolute top-0 inset-x-0 h-px bg-linear-to-r from-transparent via-white/10 to-transparent" />
      {/* 3D Grid Floor - Industrial Luxury implementation */}
      <div
        className="absolute inset-0 opacity-[0.15] pointer-events-none"
        style={{
          backgroundImage: `linear-gradient(rgba(155, 77, 255, 0.2) 1px, transparent 1px), linear-gradient(90deg, rgba(155, 77, 255, 0.2) 1px, transparent 1px)`,
          backgroundSize: '80px 80px',
          transform: 'rotateX(70deg) translateY(-10%) scale(2.5)',
          transformOrigin: 'top center'
        }}
      />

      <div className="max-w-7xl mx-auto relative z-10">
        <div className="flex flex-col items-center text-center space-y-6 mb-20">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, ease: EASE }}
            className="inline-flex items-center gap-2.5 px-4 py-2 rounded-full bg-white/[0.03] border border-white/[0.08]"
          >
            <Sparkles size={14} className="text-accent" />
            <span className="text-[10px] font-black uppercase tracking-[0.4em] text-zinc-500">
              Gamification
            </span>
          </motion.div>

          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: 0.1, ease: EASE }}
            className="text-5xl md:text-7xl lg:text-8xl font-black font-display text-white leading-[0.9] tracking-[-0.03em]"
          >
            Work. <br />
            <span className="text-zinc-500">Gamified.</span>
          </motion.h2>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: 0.2, ease: EASE }}
            className="text-zinc-400 font-medium text-lg md:text-xl max-w-2xl leading-relaxed"
          >
            Every contribution builds your permanent record. Earn XP, unlock industrial badges,
            and prove your seniority through verified production output.
          </motion.p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-6 lg:gap-8 items-start justify-center">
          {BADGES.map((badge, i) => (
            <BadgeCard key={badge.name} badge={badge} index={i} />
          ))}
        </div>
      </div>

      {/* Subtle Bottom Fade */}
      <div className="absolute bottom-0 inset-x-0 h-40 bg-gradient-to-b from-transparent to-marketing-bg pointer-events-none" />
    </section>
  );
}
