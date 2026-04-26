'use client';

import React, { useState, useRef, useEffect } from 'react';
import { motion, useMotionValue, useSpring, useTransform } from 'framer-motion';
import { ShieldCheck, Trophy, Award, Sparkles, Zap, Star, Target } from '@/lib/icons';
import { tokens } from '@/lib/design-tokens';
import { useIsTouchDevice } from '@/lib/hooks/use-is-touch-device';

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

function BadgeCard({ badge, index, isTouch }: { badge: typeof BADGES[0], index: number, isTouch: boolean }) {
  const cardRef = useRef<HTMLDivElement>(null);
  const [isHovered, setIsHovered] = useState(false);

  const x = useMotionValue(0);
  const y = useMotionValue(0);

  const mouseXSpring = useSpring(x);
  const mouseYSpring = useSpring(y);

  const rotateX = useTransform(mouseYSpring, [-0.5, 0.5], ["15deg", "-15deg"]);
  const rotateY = useTransform(mouseXSpring, [-0.5, 0.5], ["-15deg", "15deg"]);

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (isTouch) return;
    const rect = e.currentTarget.getBoundingClientRect();
    const mouseX = e.clientX - rect.left;
    const mouseY = e.clientY - rect.top;
    const xPct = mouseX / rect.width - 0.5;
    const yPct = mouseY / rect.height - 0.5;
    x.set(xPct);
    y.set(yPct);

    e.currentTarget.style.setProperty('--mouse-x', `${mouseX}px`);
    e.currentTarget.style.setProperty('--mouse-y', `${mouseY}px`);
  };

  const handleMouseLeave = () => {
    if (isTouch) return;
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
        onMouseEnter={() => !isTouch && setIsHovered(true)}
        onMouseLeave={handleMouseLeave}
        style={{
          rotateX: isTouch ? 0 : rotateX,
          rotateY: isTouch ? 0 : rotateY,
          transformStyle: "preserve-3d",
          '--badge-glow': badge.glow
        } as any}
        className={`w-full h-full rounded-2xl md:rounded-[2.5rem] border border-white/10 bg-white/[0.03] backdrop-blur-3xl p-4 md:p-8 flex flex-col justify-between transition-all duration-700 relative overflow-hidden ${isHovered ? 'shadow-[0_40px_100px_-20px_var(--badge-glow)]' : ''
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

        <div className="relative z-10 space-y-2 md:space-y-4">
          <div className={`text-[8px] md:text-[10px] font-black tracking-[0.4em] md:tracking-[0.5em] uppercase ${['Legendary', 'Mythic'].includes(badge.rarity) ? 'animate-pulse' : ''} ${badge.color}`}>
            {badge.rarity}
          </div>
          <h3 className="text-lg md:text-3xl font-black font-display text-white tracking-tight leading-none">
            {badge.name}
          </h3>
        </div>

        <div className="relative flex-1 flex items-center justify-center">
          <div className={`absolute w-24 h-24 md:w-40 md:h-40 rounded-full border border-dashed border-white/5 ${['Legendary', 'Mythic'].includes(badge.rarity) ? 'animate-[spin_12s_linear_infinite]' : ''}`} />

          <motion.div
            style={{ translateZ: isTouch ? "0px" : "50px" }}
            className="relative z-20 group-hover:scale-110 transition-transform duration-700"
          >
            <badge.icon size={40} className={`md:w-16 md:h-16 ${badge.color} opacity-40 group-hover:opacity-100 transition-opacity duration-700`} strokeWidth={1} />
          </motion.div>

          {!isTouch && (
            <div className="absolute inset-0 blur-[60px] opacity-0 group-hover:opacity-30 transition-all duration-1000 scale-50 group-hover:scale-125" style={{ background: badge.glow }} />
          )}
        </div>

        <div className="relative z-10 flex justify-between items-end border-t border-white/5 pt-3 md:pt-8">
          <div>
            <div className="text-[8px] md:text-[9px] font-black text-white/20 uppercase tracking-[0.25em] md:tracking-[0.3em] mb-0.5 md:mb-1">XP Reward</div>
            <div className="text-sm md:text-xl font-bold text-white/80 tracking-tighter">{badge.reward}</div>
          </div>
          <div className="text-[9px] md:text-[10px] font-black text-white/10 tracking-tighter">UNFOLD</div>
        </div>
      </motion.div>
    </motion.div>
  );
}

export default function GamificationSection() {
  const containerRef = useRef<HTMLDivElement>(null);
  const isTouch = useIsTouchDevice();

  return (
    <section
      ref={containerRef}
      className="relative py-16 px-4 md:px-8 bg-marketing-bg overflow-hidden"
    >
      {/* Premium Divider */}
      <div className="absolute top-0 inset-x-0 h-px bg-linear-to-r from-transparent via-white/10 to-transparent" />
      {/* Unified Dot Pattern */}
      <div
        className="absolute inset-0 opacity-[0.03] pointer-events-none"
        style={{
          backgroundImage: 'radial-gradient(circle, white 1px, transparent 1px)',
          backgroundSize: '48px 48px'
        }}
      />

      {/* Ambient Glow */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[1000px] h-[600px] bg-violet-600/10 blur-[180px] rounded-full pointer-events-none" />

      <div className="max-w-7xl mx-auto relative z-10">
        <div className="flex flex-col items-center text-center space-y-4 md:space-y-6 mb-10 md:mb-20">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, ease: EASE }}
            className="inline-flex items-center gap-2.5 px-4 py-2 rounded-full bg-white/[0.03] border border-white/[0.08]"
          >
            <Sparkles size={14} className="text-accent" />
            <span className="text-[10px] font-black uppercase tracking-[0.4em] text-zinc-500">
              Earn Badges
            </span>
          </motion.div>

          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: 0.1, ease: EASE }}
            className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-black font-display text-white leading-[1] tracking-[-0.03em]"
          >
            Work <br />
            <span className="bg-gradient-to-r from-violet-400 to-violet-200 bg-clip-text text-transparent">Gamified</span>
          </motion.h2>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: 0.2, ease: EASE }}
            className="text-zinc-400 font-medium text-sm md:text-xl max-w-2xl leading-relaxed"
          >
            Every contribution builds your permanent record. Earn XP, unlock industrial badges,
            and prove your seniority through verified production output.
          </motion.p>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-3 md:gap-6 lg:gap-8 items-start justify-center">
          {BADGES.map((badge, i) => (
            <BadgeCard key={badge.name} badge={badge} index={i} isTouch={isTouch} />
          ))}
        </div>
      </div>


    </section>
  );
}
