'use client';

import React from 'react';
import { motion } from 'framer-motion';
import Image from 'next/image';

// ─── Constants ───────────────────────────────────────────────────────────────
const LOGO_CONFIG = [
  { name: 'Google', src: '/assets/Google_2015_logo.svg' },
  { name: 'Meta', src: '/assets/Meta_Platforms_Inc._logo_(cropped).svg' },
  { name: 'Amazon', src: '/assets/Amazon_logo.svg' },
  { name: 'Apple', src: '/assets/Apple_logo_grey.svg' },
  { name: 'Microsoft', src: '/assets/Microsoft_logo.svg' },
  { name: 'Vodafone', src: '/assets/Vodafone_Logo.svg' },
  { name: 'Swvl', src: '/assets/Swvl_Logo.png' },
  { name: 'PayMob', src: '/assets/PayMob.png' },
  { name: 'CIB', src: '/assets/Cib_Logo.svg' },
  { name: 'Orange', src: '/assets/Orange_logo.svg' },
  { name: 'Netflix', src: '/assets/Netflix_icon.svg' },
  { name: 'Fawry', src: '/assets/فوري.png' },
];

// ─── Components ──────────────────────────────────────────────────────────────

/**
 * EnterpriseTickerRow - A high-performance, seamless scrolling row of logos.
 * Uses a double-list approach for perfect looping.
 */
function EnterpriseTickerRow({ reverse = false, duration = 40 }: { reverse?: boolean; duration?: number }) {
  // Triple the items to ensure the screen is always full even on ultra-wide monitors
  const items = [...LOGO_CONFIG, ...LOGO_CONFIG, ...LOGO_CONFIG];

  return (
    <div className="group relative flex overflow-hidden py-12 select-none">
      <motion.div
        className="flex flex-nowrap min-w-full shrink-0 items-center justify-around gap-20"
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
          <div
            key={`${logo.name}-${idx}`}
            className="relative flex items-center justify-center h-10 w-40 px-4 transition-all duration-500 hover:scale-110"
          >
            <div className="relative w-full h-full flex items-center justify-center opacity-70 hover:opacity-100 transition-opacity duration-500">
              <Image
                src={logo.src}
                alt={`${logo.name} logo`}
                width={160}
                height={40}
                className="max-h-full max-w-full w-auto h-auto object-contain"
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
 * Stripe/Vercel inspired enterprise logo ticker.
 */
export default function CompanyTicker() {
  return (
    <section className="relative w-full py-24 bg-[#020008] overflow-hidden border-y border-white/5">
      {/* Ambient background glow */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-full h-full max-w-5xl bg-violet-600/5 blur-[120px] pointer-events-none" />

      <div className="relative z-10 max-w-7xl mx-auto px-6">
        {/* Subtle section header */}
        <div className="flex flex-col items-center text-center space-y-6 mb-16">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="inline-flex items-center gap-2.5 px-4 py-2 rounded-full bg-white/[0.03] border border-white/10 backdrop-blur-xl shrink-0"
          >
            <span className="text-[10px] font-black uppercase tracking-[0.4em] text-slate-400">
              Trusted by Tech Giants.
            </span>
          </motion.div>
        </div>

        {/* The Ticker Rows */}
        <div className="relative">
          {/* Masking gradients for smooth entry/exit */}
          <div className="absolute inset-y-0 left-0 w-40 bg-linear-to-r from-[#020008] to-transparent z-10 pointer-events-none" />
          <div className="absolute inset-y-0 right-0 w-40 bg-linear-to-l from-[#020008] to-transparent z-10 pointer-events-none" />
          
          <EnterpriseTickerRow />
        </div>
      </div>
    </section>
  );
}
