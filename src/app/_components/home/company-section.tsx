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
    title: 'Discover Talent Early',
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
    <section className="relative w-full py-24 bg-[#020008] overflow-hidden">
      <div className="relative z-10 max-w-7xl mx-auto px-6">
        {/* Header */}
        <div className="mb-16">
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/5 border border-white/10 text-cyan-400 text-[10px] font-bold uppercase tracking-[0.2em] mb-4"
          >
            <Building2 className="w-3 h-3" />
            For Companies
          </motion.div>
          <h2 className="text-4xl md:text-5xl font-black text-white tracking-tight">
            Scale your <span className="text-cyan-400">productivity</span> with top talent.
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
              transition={{ delay: i * 0.1, duration: 0.5 }}
              className="card-premium group p-8 flex flex-col h-full"
            >
              <div className="mb-6 p-3 rounded-2xl bg-white/5 border border-white/10 w-fit group-hover:bg-white/10 transition-colors">
                {card.icon}
              </div>
              <h3 className="text-2xl font-bold text-white mb-4">{card.title}</h3>
              <p className="text-slate-400 leading-relaxed mb-8 flex-grow">
                {card.description}
              </p>
              <button className="flex items-center gap-2 text-white font-bold text-sm hover:text-cyan-400 transition-colors group/btn">
                Learn More
                <ArrowRight className="w-4 h-4 group-hover/btn:translate-x-1 transition-transform" />
              </button>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
