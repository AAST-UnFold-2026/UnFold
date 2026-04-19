'use client';

import React from 'react';
import { motion } from 'framer-motion';
import { MapPin, LayoutGrid, ArrowUpRight } from 'lucide-react';

const LOCATIONS = [
  'Cairo', 'Alexandria', 'Dubai', 'Riyadh', 'Kuwait', 'Abu Dhabi', 'Qatar', 'Istanbul'
];

const CATEGORIES = [
  'IT / Software Development',
  'Medical / Healthcare',
  'Engineering',
  'Customer / Service Support',
  'Creative / Design / Arts',
  'Teaching / Education',
  'Sales',
  'Working from Home'
];

export default function BrowseSections() {
  return (
    <div className="bg-[#020008] space-y-0">
      
      {/* Browse by Location */}
      <section className="relative w-full py-32 border-t border-white/5 overflow-hidden">
        {/* Background Accent */}
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-cyan-600/5 blur-[120px] rounded-full pointer-events-none" />

        <div className="max-w-7xl mx-auto px-6 relative z-10">
          <div className="flex flex-col md:flex-row items-end justify-between mb-16 gap-8">
            <div className="space-y-6">
              <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-cyan-500/5 border border-cyan-500/10 backdrop-blur-md">
                <div className="w-1.5 h-1.5 rounded-full bg-cyan-400 animate-pulse" />
                <span className="text-[10px] font-black uppercase tracking-[0.3em] text-cyan-400/80">
                  Global Reach
                </span>
              </div>
              <h2 className="text-5xl md:text-6xl font-black text-white tracking-tighter leading-[0.95]">
                Tasks by <span className="text-cyan-400 italic">Location.</span>
              </h2>
            </div>
            <button className="flex items-center gap-3 px-8 py-4 rounded-2xl bg-white/[0.03] border border-white/10 text-slate-400 hover:text-white font-black text-sm transition-all hover:bg-white/10 group">
              Explore All Regions
              <ArrowUpRight size={18} className="group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
            </button>
          </div>

          <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
            {LOCATIONS.map((city, i) => (
              <motion.button
                key={city}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.05, duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
                className="flex items-center gap-4 p-6 rounded-3xl bg-white/[0.03] border border-white/10 hover:border-cyan-400/30 hover:bg-white/[0.07] transition-all group shadow-2xl backdrop-blur-md"
              >
                <div className="p-3 rounded-xl bg-cyan-500/10 text-cyan-400 group-hover:bg-cyan-500/20 group-hover:scale-110 transition-all duration-300 shadow-[inset_0_0_12px_rgba(34,211,238,0.2)]">
                  <MapPin size={18} />
                </div>
                <span className="text-white font-black text-base tracking-tight">{city}</span>
              </motion.button>
            ))}
          </div>
        </div>
      </section>

      {/* Browse by Category */}
      <section className="relative w-full py-32 border-t border-white/5 bg-[#04020a] overflow-hidden">
        {/* Background Accent */}
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-emerald-600/5 blur-[120px] rounded-full pointer-events-none" />

        <div className="max-w-7xl mx-auto px-6 relative z-10">
          <div className="flex flex-col md:flex-row items-end justify-between mb-16 gap-8">
            <div className="space-y-6">
              <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-emerald-500/5 border border-emerald-500/10 backdrop-blur-md">
                <div className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
                <span className="text-[10px] font-black uppercase tracking-[0.3em] text-emerald-400/80">
                  Specializations
                </span>
              </div>
              <h2 className="text-5xl md:text-6xl font-black text-white tracking-tighter leading-[0.95]">
                Tasks by <span className="text-emerald-400 italic">Category.</span>
              </h2>
            </div>
            <button className="flex items-center gap-3 px-8 py-4 rounded-2xl bg-white/[0.03] border border-white/10 text-slate-400 hover:text-white font-black text-sm transition-all hover:bg-white/10 group">
              View All Categories
              <ArrowUpRight size={18} className="group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
            </button>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {CATEGORIES.map((cat, i) => (
              <motion.button
                key={cat}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.05, duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
                className="flex items-center justify-between p-6 rounded-3xl bg-white/[0.03] border border-white/10 hover:border-emerald-400/30 hover:bg-white/[0.07] transition-all group text-left shadow-2xl backdrop-blur-md"
              >
                <div className="flex items-center gap-4">
                  <div className="p-3 rounded-xl bg-emerald-500/10 text-emerald-400 group-hover:bg-emerald-500/20 group-hover:scale-110 transition-all duration-300 shadow-[inset_0_0_12px_rgba(16,185,129,0.2)]">
                    <LayoutGrid size={18} />
                  </div>
                  <span className="text-white font-black text-sm tracking-tight line-clamp-1">{cat}</span>
                </div>
                <ArrowUpRight size={18} className="text-slate-700 group-hover:text-emerald-400 transition-all group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </motion.button>
            ))}
          </div>
        </div>
      </section>

    </div>
  );
}
