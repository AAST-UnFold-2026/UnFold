'use client';

import React from 'react';
import { motion } from 'framer-motion';
import Image from 'next/image';

// ─── Assets (Using Public Static Strings for Performance & Consistency) ───────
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

/**
 * EnterpriseTickerRow - A high-performance, seamless scrolling row of logos.
 */
function EnterpriseTickerRow({ reverse = false, duration = 40 }: { reverse?: boolean; duration?: number }) {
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
 */
export default function CompanyTicker() {
  return (
    <section className="relative w-full py-24 overflow-hidden border-y" style={{ backgroundColor: 'var(--marketing-bg)', borderColor: 'var(--marketing-border)' }}>
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-full h-full max-w-5xl bg-violet-600/5 blur-[120px] pointer-events-none" />

      <div className="relative z-10 max-w-7xl mx-auto px-6">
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
              Trusted by leading companies
            </span>
          </motion.div>
          
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
            className="text-4xl md:text-5xl font-black tracking-tighter text-white leading-[0.95]"
          >
            Where our <br />
            <span className="bg-linear-to-r from-violet-400 to-cyan-400 bg-clip-text text-transparent italic">students work.</span>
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

      <div className="relative w-full mt-10">
        <div className="absolute left-0 top-0 bottom-0 w-32 md:w-64 z-20 to-transparent pointer-events-none" style={{ backgroundImage: 'linear-gradient(to right, var(--marketing-bg), transparent)' }} />
        <div className="absolute right-0 top-0 bottom-0 w-32 md:w-64 z-20 to-transparent pointer-events-none" style={{ backgroundImage: 'linear-gradient(to left, var(--marketing-bg), transparent)' }} />

        <EnterpriseTickerRow duration={60} />
        <EnterpriseTickerRow reverse duration={50} />
      </div>

      <div className="absolute bottom-0 left-0 right-0 h-px bg-linear-to-r from-transparent via-white/5 to-transparent" />
    </section>
  );
}
