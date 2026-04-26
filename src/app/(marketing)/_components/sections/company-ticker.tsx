'use client';

import React from 'react';
import { motion } from 'framer-motion';
import Image from 'next/image';
import { tokens } from '@/lib/design-tokens';

const EASE = tokens.motion.easing.default;

// ─── Assets (Filtered for maximum reliability and visibility) ──────────────
const LOGO_CONFIG = [
  { name: 'Google', src: '/assets/Google_2015_logo.svg' },
  { name: 'Meta', src: '/assets/Meta_Platforms_Inc._logo_(cropped).svg' },
  { name: 'Amazon', src: '/assets/Amazon_logo.svg' },
  { name: 'Apple', src: '/assets/Apple_logo_grey.svg' },
  { name: 'Oracle', src: '/assets/Oracle_Logo.svg' },
  { name: 'Swvl', src: '/assets/Swvl_Logo.png' },
  { name: 'PayMob', src: '/assets/PayMob.png' },
  { name: 'Orange', src: '/assets/Orange_logo.svg' },
  { name: 'Netflix', src: '/assets/Netflix_icon.svg' },
  { name: 'Accenture', src: '/assets/Accenture_logo.svg' },
  { name: 'IBM', src: '/assets/IBM_logo_in.jpg' },
  { name: 'Jumia', src: '/assets/Jumia_Logo.jpeg' },
];

/**
 * EnterpriseTickerRow - A high-performance, seamless scrolling row of logos.
 * Uses dual-div marquee pattern for mathematical infinity.
 */
function EnterpriseTickerRow({ reverse = false, duration = 40 }: { reverse?: boolean; duration?: number }) {
  const items = [...LOGO_CONFIG];

  return (
    <div className="group relative flex overflow-hidden py-10 select-none">
      {/* Container 1 */}
      <motion.div
        className="flex flex-nowrap shrink-0 items-center gap-24 pr-24"
        animate={{
          x: reverse ? ['-100%', '0%'] : ['0%', '-100%'],
        }}
        transition={{
          duration,
          repeat: Infinity,
          ease: 'linear',
        }}
      >
        {items.map((logo, idx) => (
          <div key={`${logo.name}-${idx}`} className="flex items-center justify-center shrink-0">
            <div className="relative flex items-center justify-center opacity-40 hover:opacity-100 transition-all duration-700 grayscale hover:grayscale-0 contrast-[1.1] hover:scale-110">
              <Image
                src={logo.src}
                alt={`${logo.name} logo`}
                width={140}
                height={32}
                className="max-h-8 w-auto object-contain brightness-[1.2]"
                draggable={false}
              />
            </div>
          </div>
        ))}
      </motion.div>

      {/* Container 2 (Identical clone for seamlessness) */}
      <motion.div
        className="flex flex-nowrap shrink-0 items-center gap-24 pr-24"
        animate={{
          x: reverse ? ['-100%', '0%'] : ['0%', '-100%'],
        }}
        transition={{
          duration,
          repeat: Infinity,
          ease: 'linear',
        }}
      >
        {items.map((logo, idx) => (
          <div key={`${logo.name}-clone-${idx}`} className="flex items-center justify-center shrink-0">
            <div className="relative flex items-center justify-center opacity-40 hover:opacity-100 transition-all duration-700 grayscale hover:grayscale-0 contrast-[1.1] hover:scale-110">
              <Image
                src={logo.src}
                alt={`${logo.name} logo`}
                width={140}
                height={32}
                className="max-h-8 w-auto object-contain brightness-[1.2]"
                draggable={false}
              />
            </div>
          </div>
        ))}
      </motion.div>
    </div>
  );
}

/**
 * CompanyTicker - Main Section
 */
export default function CompanyTicker() {
  return (
    <section className="relative w-full py-16 overflow-hidden bg-marketing-bg">
      {/* Premium Divider */}
      <div className="absolute top-0 inset-x-0 h-px bg-linear-to-r from-transparent via-white/10 to-transparent" />
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-full h-full max-w-5xl bg-violet-600/5 blur-[120px] pointer-events-none" />

      {/* Unified Dot Pattern */}
      <div
        className="absolute inset-0 opacity-[0.03] pointer-events-none"
        style={{
          backgroundImage: 'radial-gradient(circle, white 1px, transparent 1px)',
          backgroundSize: '48px 48px'
        }}
      />

      <div className="relative z-10 max-w-7xl mx-auto px-4 md:px-6 mb-8 md:mb-16">
        <div className="flex flex-col items-center text-center space-y-4 md:space-y-6">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, ease: EASE }}
            className="inline-flex items-center gap-2 md:gap-2.5 px-3 md:px-4 py-1.5 md:py-2 rounded-full bg-white/[0.03] border border-white/[0.08]"
          >
            <div className="w-1.5 h-1.5 rounded-full bg-accent" />
            <span className="text-[9px] md:text-[10px] font-black uppercase tracking-[0.3em] md:tracking-[0.4em] text-zinc-500">
              Trusted by top companies
            </span>
          </motion.div>
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: 0.1, ease: EASE }}
            className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-black font-display tracking-[-0.03em] text-white leading-[1]"
          >
            Where Our
            <span className="bg-gradient-to-r from-violet-400 to-violet-200 bg-clip-text text-transparent"> Students Work</span>
          </motion.h2>
        </div>
      </div>

      <div className="relative w-full">
        {/* Edge Fades for Cinematic Depth */}
        <div className="absolute left-0 top-0 bottom-0 w-32 md:w-64 z-20 pointer-events-none bg-gradient-to-r from-marketing-bg via-marketing-bg/80 to-transparent" />
        <div className="absolute right-0 top-0 bottom-0 w-32 md:w-64 z-20 pointer-events-none bg-gradient-to-l from-marketing-bg via-marketing-bg/80 to-transparent" />

        <EnterpriseTickerRow duration={60} />
        <EnterpriseTickerRow reverse duration={50} />
      </div>

    </section>
  );
}
