'use client';

import React from 'react';
import { motion } from 'framer-motion';
import { Building2, ArrowRight, Zap, Search, ShieldCheck } from 'lucide-react';

const COMPANY_CARDS = [
  {
    title: 'Save Time & Resources',
    description: 'Offload micro-tasks to motivated students. Get work done efficiently while focusing on your core business objectives.',
    icon: <Zap className="w-6 h-6 text-amber-400" />,
  },
  {
    title: 'Discover Students Early',
    description: 'Identify high-potential candidates through real work. Build a pipeline of talent that is already familiar with your company.',
    icon: <Search className="w-6 h-6 text-blue-400" />,
  },
  {
    title: 'Low Risk Collaboration',
    description: 'Trial micro-internships with zero long-term commitment. Test the waters before making full-time hiring decisions.',
    icon: <ShieldCheck className="w-6 h-6 text-emerald-400" />,
  },
];

export default function ForCompanySection() {
  return (
    <section className="relative w-full py-32 overflow-hidden" style={{ backgroundColor: 'var(--marketing-bg)' }}>
      {/* Background Accent */}
      <div className="absolute top-1/2 right-0 -translate-y-1/2 w-[600px] h-[600px] bg-cyan-600/5 blur-[120px] rounded-full pointer-events-none" />

      <div className="relative z-10 max-w-7xl mx-auto px-6">
        {/* Header */}
        <div className="mb-20">
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-cyan-500/5 border border-cyan-500/10 backdrop-blur-md mb-6"
          >
            <Building2 className="w-3.5 h-3.5 text-cyan-400" />
            <span className="text-[10px] font-black uppercase tracking-[0.3em] text-cyan-400/80">For Partners</span>
          </motion.div>
          <h2 className="text-5xl md:text-6xl font-black text-white tracking-tighter leading-[0.95] max-w-3xl">
            Scale your <span className="text-cyan-400 italic">productivity</span> with top-tier expertise.
          </h2>
        </div>

        {/* Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {COMPANY_CARDS.map((card, i) => (
            <motion.div
              key={card.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1, duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
              className="relative group p-10 rounded-[32px] bg-white/[0.03] border border-white/10 hover:border-cyan-400/30 transition-all flex flex-col h-full overflow-hidden shadow-2xl backdrop-blur-xl"
            >
              {/* Internal Glow */}
              <div className="absolute -top-12 -right-12 w-32 h-32 bg-cyan-600/10 blur-[40px] rounded-full opacity-0 group-hover:opacity-100 transition-opacity" />

              <div className="mb-8 p-4 rounded-2xl bg-white/[0.03] border border-white/10 w-fit group-hover:bg-cyan-500/10 group-hover:border-cyan-500/20 transition-all duration-300 shadow-[inset_0_0_12px_rgba(255,255,255,0.05)]">
                {card.icon}
              </div>
              <h3 className="text-2xl font-black text-white mb-4 tracking-tight">{card.title}</h3>
              <p className="text-slate-400 text-base font-medium leading-relaxed mb-10 flex-grow">
                {card.description}
              </p>
              <button className="flex items-center gap-2 text-white font-black text-sm hover:text-cyan-400 transition-all group/btn">
                <span>Learn More</span>
                <ArrowRight className="w-4 h-4 group-hover/btn:translate-x-1 transition-transform" />
              </button>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
