'use client';

import React from 'react';
import { motion } from 'framer-motion';
import { Award, ArrowRight, Target, Users, BookOpen } from 'lucide-react';

const STUDENT_CARDS = [
  {
    title: 'Real-World Tasks',
    description: 'Work on actual projects from leading companies. Solve real problems and gain practical skills that employers value.',
    icon: <Target className="w-6 h-6 text-violet-400" />,
  },
  {
    title: '1-on-1 Mentorship',
    description: 'Get direct guidance and feedback from industry professionals. Learn the ropes from those who are already there.',
    icon: <Users className="w-6 h-6 text-cyan-400" />,
  },
  {
    title: 'Badges & Portfolio',
    description: 'Earn verified credentials and build a professional portfolio that showcases your real-world achievements.',
    icon: <Award className="w-6 h-6 text-emerald-400" />,
  },
];

export default function ForStudentsSection() {
  return (
    <section className="relative w-full py-12 overflow-hidden" style={{ backgroundColor: 'var(--marketing-bg)' }}>
      <div className="relative z-10 max-w-7xl mx-auto px-6">
        {/* Header */}
        <div className="mb-16">
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/5 border border-white/10 text-violet-400 text-[10px] font-bold uppercase tracking-[0.2em] mb-4"
          >
            <BookOpen className="w-3 h-3" />
            For Students
          </motion.div>
          <h2 className="text-4xl md:text-5xl font-black text-white tracking-tight">
            Jumpstart your <span className="text-violet-500">career</span> with verified expertise.
          </h2>
        </div>

        {/* Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {STUDENT_CARDS.map((card, i) => (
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
              <p className="text-zinc-200 leading-relaxed mb-8 flex-grow">
                {card.description}
              </p>
              <button className="flex items-center gap-2 text-white font-bold text-sm hover:text-violet-400 transition-colors group/btn">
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