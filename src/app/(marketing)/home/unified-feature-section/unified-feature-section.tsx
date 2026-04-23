'use client';

import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Target, Users, Award, Zap, Search, ShieldCheck, ArrowRight, GraduationCap, Building2 } from 'lucide-react';

const STUDENT_DATA = {
  badge: { icon: GraduationCap, text: 'For Students', color: 'purple' },
  title: <>Jumpstart your <span className="text-purple-400">career</span> with verified expertise.</>,
  cards: [
    {
      title: 'Real-World Tasks',
      description: 'Work on actual projects from leading companies. Solve real problems and gain practical skills that employers value.',
      icon: <Target className="w-5 h-5 text-purple-400" />,
    },
    {
      title: '1-on-1 Mentorship',
      description: 'Get direct guidance and feedback from industry professionals. Learn the ropes from those who are already there.',
      icon: <Users className="w-5 h-5 text-purple-400" />,
    },
    {
      title: 'Badges & Portfolio',
      description: 'Earn verified credentials and build a professional portfolio that showcases your real-world achievements.',
      icon: <Award className="w-5 h-5 text-purple-400" />,
    },
  ]
};

const COMPANY_DATA = {
  badge: { icon: Building2, text: 'For Companies', color: 'cyan' },
  title: <>Scale your <span className="text-cyan-400">productivity</span> with top-tier talent.</>,
  cards: [
    {
      title: 'Save Time & Resources',
      description: 'Offload micro-tasks to motivated students. Get work done efficiently while focusing on your core business objectives.',
      icon: <Zap className="w-5 h-5 text-cyan-400" />,
    },
    {
      title: 'Discover Students Early',
      description: 'Identify high-potential candidates through real work. Build a pipeline of talent that is already familiar with your company.',
      icon: <Search className="w-5 h-5 text-cyan-400" />,
    },
    {
      title: 'Low Risk Collaboration',
      description: 'Trial micro-internships with zero long-term commitment. Test the waters before making full-time hiring decisions.',
      icon: <ShieldCheck className="w-5 h-5 text-cyan-400" />,
    },
  ]
};

const EASE = [0.16, 1, 0.3, 1] as const;

export default function UnifiedFeatureSection() {
  const [activeTab, setActiveTab] = useState<'student' | 'company'>('student');
  const data = activeTab === 'student' ? STUDENT_DATA : COMPANY_DATA;

  return (
    <section className="relative w-full py-16 bg-[#09090B] border-t border-dashed border-white/10">
      {/* Subtle radial glow */}
      <div className={`absolute top-0 left-1/2 -translate-x-1/2 w-[800px] h-[600px] blur-[150px] rounded-full pointer-events-none opacity-20 transition-colors duration-1000 ${
        activeTab === 'student' ? 'bg-[#6D28D9]' : 'bg-[#0891B2]'
      }`} />

      <div className="relative z-10 max-w-7xl mx-auto px-6">
        {/* Toggle Switch */}
        <div className="flex justify-center mb-20">
          <div className="inline-flex p-1.5 rounded-full bg-white/5 border border-white/10 backdrop-blur-md relative">
            <motion.div
              layoutId="activeTabIndicator"
              transition={{ type: "spring", bounce: 0.2, duration: 0.6 }}
              className="absolute inset-y-1.5 rounded-full bg-white"
              style={{
                width: 'calc(50% - 6px)',
                left: activeTab === 'student' ? '6px' : 'calc(50%)',
              }}
            />
            <button
              onClick={() => setActiveTab('student')}
              className={`relative px-8 py-2.5 rounded-full text-xs font-semibold uppercase tracking-wider transition-colors duration-300 z-10 ${
                activeTab === 'student' ? 'text-black' : 'text-zinc-400 hover:text-white'
              }`}
            >
              For Students
            </button>
            <button
              onClick={() => setActiveTab('company')}
              className={`relative px-8 py-2.5 rounded-full text-xs font-semibold uppercase tracking-wider transition-colors duration-300 z-10 ${
                activeTab === 'company' ? 'text-black' : 'text-zinc-400 hover:text-white'
              }`}
            >
              For Companies
            </button>
          </div>
        </div>

        {/* Header Content */}
        <div className="mb-20 text-center max-w-3xl mx-auto">
          <AnimatePresence mode="wait">
            <motion.div
              key={activeTab + 'header'}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.4, ease: EASE }}
            >
              <h2 className="text-4xl md:text-5xl font-bold tracking-tight text-white leading-tight">
                {data.title}
              </h2>
            </motion.div>
          </AnimatePresence>
        </div>

        {/* Glassmorphism Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <AnimatePresence mode="popLayout">
            {data.cards.map((card, i) => (
              <motion.div
                key={activeTab + card.title}
                initial={{ opacity: 0, scale: 0.98, y: 15 }}
                animate={{ opacity: 1, scale: 1, y: 0 }}
                exit={{ opacity: 0, scale: 1.02, y: -15 }}
                transition={{ 
                  delay: i * 0.1, 
                  duration: 0.5, 
                  ease: EASE 
                }}
                className="group p-8 rounded-2xl bg-white/5 border border-white/10 hover:bg-white/10 backdrop-blur-md transition-all flex flex-col h-full"
              >
                <div className="mb-6 p-3 rounded-xl bg-white/5 border border-white/10 w-fit">
                  {card.icon}
                </div>
                
                <h3 className="text-xl font-bold text-white mb-3 tracking-tight">
                  {card.title}
                </h3>
                
                <p className="text-lg text-zinc-100 leading-relaxed mb-8 flex-grow font-medium">
                  {card.description}
                </p>

                <motion.button 
                  whileHover={{ x: 4 }}
                  className="flex items-center gap-2 text-white font-semibold text-[13px] uppercase tracking-wide opacity-80 hover:opacity-100 transition-opacity w-fit"
                >
                  <span>Learn more</span>
                  <ArrowRight className="w-4 h-4" />
                </motion.button>
              </motion.div>
            ))}
          </AnimatePresence>
        </div>
      </div>
    </section>
  );
}
