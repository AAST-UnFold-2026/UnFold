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
      <section className="relative w-full py-32 border-t border-white/5">
        <div className="max-w-7xl mx-auto px-6">
          <div className="flex items-end justify-between mb-16">
            <div className="space-y-4">
              <div className="text-cyan-400 font-bold uppercase tracking-[0.2em] text-xs">
                Global Reach
              </div>
              <h2 className="text-4xl md:text-5xl font-black text-white tracking-tight">
                Browse Tasks By Location
              </h2>
            </div>
            <button className="hidden sm:flex items-center gap-2 text-slate-400 hover:text-white font-bold transition-colors">
              See all locations 
              <ArrowUpRight size={20} />
            </button>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            {LOCATIONS.map((city, i) => (
              <motion.button
                key={city}
                initial={{ opacity: 0, y: 10 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.05 }}
                className="flex items-center gap-3 p-6 rounded-2xl bg-white/5 border border-white/10 hover:border-cyan-400/50 hover:bg-white/[0.08] transition-all group"
              >
                <div className="p-2 rounded-lg bg-cyan-500/10 text-cyan-400">
                  <MapPin size={16} />
                </div>
                <span className="text-white font-bold text-sm tracking-wide">Tasks in {city}</span>
              </motion.button>
            ))}
          </div>
        </div>
      </section>

      {/* Browse by Category */}
      <section className="relative w-full py-32 border-t border-white/5 bg-[#050508]">
        <div className="max-w-7xl mx-auto px-6">
          <div className="flex items-end justify-between mb-16">
            <div className="space-y-4">
              <div className="text-emerald-400 font-bold uppercase tracking-[0.2em] text-xs">
                Sectors
              </div>
              <h2 className="text-4xl md:text-5xl font-black text-white tracking-tight">
                Browse By Categories
              </h2>
            </div>
            <button className="hidden sm:flex items-center gap-2 text-slate-400 hover:text-white font-bold transition-colors">
              See all categories
              <ArrowUpRight size={20} />
            </button>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {CATEGORIES.map((cat, i) => (
              <motion.button
                key={cat}
                initial={{ opacity: 0, y: 10 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.05 }}
                className="flex items-center justify-between p-6 rounded-2xl bg-white/5 border border-white/10 hover:border-emerald-400/50 hover:bg-white/[0.08] transition-all group text-left"
              >
                <div className="flex items-center gap-4">
                  <div className="p-2 rounded-lg bg-emerald-500/10 text-emerald-400">
                    <LayoutGrid size={16} />
                  </div>
                  <span className="text-white font-bold text-sm tracking-wide line-clamp-1">{cat}</span>
                </div>
                <ArrowUpRight size={16} className="text-slate-600 group-hover:text-emerald-400 transition-colors" />
              </motion.button>
            ))}
          </div>
        </div>
      </section>

    </div>
  );
}
