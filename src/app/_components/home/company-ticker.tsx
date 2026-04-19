'use client';

import React from 'react';
import { motion } from 'framer-motion';
import Image from 'next/image';

// ─── Assets ───────────────────────────────────────────────────────────────────
import GoogleLogo from '@/assets/Google_2015_logo.svg';
import MetaLogo from '@/assets/Meta_Platforms_Inc._logo_(cropped).svg';
import AmazonLogo from '@/assets/Amazon_logo.svg';
import AppleLogo from '@/assets/Apple_logo_grey.svg';
import MicrosoftLogo from '@/assets/Microsoft_logo.svg';
import VodafoneLogo from '@/assets/Vodafone_Logo.svg';
import SwvlLogo from '@/assets/Swvl_Logo.png';
import PayMobLogo from '@/assets/PayMob.png';
import CibLogo from '@/assets/Cib_Logo.svg';
import BanqueMisrLogo from '@/assets/Banque_Misr.svg';
import OrangeLogo from '@/assets/Orange_logo.svg';
import NetflixLogo from '@/assets/Netflix_icon.svg';
import FawryLogo from '@/assets/فوري.png';

// ─── Constants ───────────────────────────────────────────────────────────────
const LOGO_CONFIG = [
  { name: 'Google', src: GoogleLogo },
  { name: 'Meta', src: MetaLogo },
  { name: 'Amazon', src: AmazonLogo },
  { name: 'Apple', src: AppleLogo },
  { name: 'Microsoft', src: MicrosoftLogo },
  { name: 'Vodafone', src: VodafoneLogo },
  { name: 'Swvl', src: SwvlLogo },
  { name: 'PayMob', src: PayMobLogo },
  { name: 'CIB', src: CibLogo },
  { name: 'Banque Misr', src: BanqueMisrLogo },
  { name: 'Orange', src: OrangeLogo },
  { name: 'Netflix', src: NetflixLogo },
  { name: 'Fawry', src: FawryLogo },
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
      {/* 
          Animation Strategy:
          We animate from 0% to -100% (or vice versa). 
          By using 'flex-nowrap' and duplicating the list, we create a continuous loop.
      */}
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
            transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
            className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-white/[0.03] border border-white/10 backdrop-blur-md"
          >
            <div className="w-1.5 h-1.5 rounded-full bg-violet-500 animate-pulse" />
            <span className="text-[10px] font-black uppercase tracking-[0.3em] text-white/50">
              Global Partner Network
            </span>
          </motion.div>
          
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
            className="text-4xl md:text-5xl font-black tracking-tighter text-white leading-[0.95]"
          >
            Powering the world&apos;s <br />
            <span className="bg-linear-to-r from-violet-400 to-cyan-400 bg-clip-text text-transparent italic">Elite Teams.</span>
          </motion.h2>
          
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: 0.2, ease: [0.16, 1, 0.3, 1] }}
            className="text-slate-400 font-medium text-lg max-w-2xl leading-relaxed"
          >
            Our students are building the future at leading tech giants and high-growth startups across the globe.
          </motion.p>
        </div>
      </div>

      {/* Ticker Container with side fades */}
      <div className="relative w-full mt-10">
        {/* Left Fade */}
        <div className="absolute left-0 top-0 bottom-0 w-32 md:w-64 z-20 bg-linear-to-r from-[#020008] to-transparent pointer-events-none" />
        
        {/* Right Fade */}
        <div className="absolute right-0 top-0 bottom-0 w-32 md:w-64 z-20 bg-linear-to-l from-[#020008] to-transparent pointer-events-none" />

        {/* The Tickers */}
        <EnterpriseTickerRow duration={60} />
        <EnterpriseTickerRow reverse duration={50} />
      </div>

      {/* Subtle bottom accent line */}
      <div className="absolute bottom-0 left-0 right-0 h-px bg-linear-to-r from-transparent via-white/5 to-transparent" />
    </section>
  );
}