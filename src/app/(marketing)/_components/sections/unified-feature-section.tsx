'use client';

import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  Award, 
  ArrowRight, 
  Target, 
  Users, 
  BookOpen, 
  Building2, 
  Zap, 
  Search, 
  ShieldCheck,
  GraduationCap
} from 'lucide-react';

const STUDENT_DATA = {
  badge: { icon: GraduationCap, text: 'For Students', color: 'violet' },
  title: <>Jumpstart your <span className="text-violet-500 italic">career</span> with verified expertise.</>,
  cards: [
    {
      title: 'Real-World Tasks',
      description: 'Work on actual projects from leading companies. Solve real problems and gain practical skills that employers value.',
      icon: <Target className="w-6 h-6 text-violet-400" />,
      theme: 'violet'
    },
    {
      title: '1-on-1 Mentorship',
      description: 'Get direct guidance and feedback from industry professionals. Learn the ropes from those who are already there.',
      icon: <Users className="w-6 h-6 text-cyan-400" />,
      theme: 'cyan'
    },
    {
      title: 'Badges & Portfolio',
      description: 'Earn verified credentials and build a professional portfolio that showcases your real-world achievements.',
      icon: <Award className="w-6 h-6 text-emerald-400" />,
      theme: 'emerald'
    },
  ]
};

const COMPANY_DATA = {
  badge: { icon: Building2, text: 'For Companies', color: 'cyan' },
  title: <>Scale your <span className="text-cyan-400 italic">productivity</span> with top-tier talent.</>,
  cards: [
    {
      title: 'Save Time & Resources',
      description: 'Offload micro-tasks to motivated students. Get work done efficiently while focusing on your core business objectives.',
      icon: <Zap className="w-6 h-6 text-amber-400" />,
      theme: 'amber'
    },
    {
      title: 'Discover Students Early',
      description: 'Identify high-potential candidates through real work. Build a pipeline of talent that is already familiar with your company.',
      icon: <Search className="w-6 h-6 text-blue-400" />,
      theme: 'blue'
    },
    {
      title: 'Low Risk Collaboration',
      description: 'Trial micro-internships with zero long-term commitment. Test the waters before making full-time hiring decisions.',
      icon: <ShieldCheck className="w-6 h-6 text-emerald-400" />,
      theme: 'emerald'
    },
  ]
};

const EASE = [0.16, 1, 0.3, 1] as const;

export default function UnifiedFeatureSection() {
  const [activeTab, setActiveTab] = useState<'student' | 'company'>('student');
  const data = activeTab === 'student' ? STUDENT_DATA : COMPANY_DATA;

  return (
    <section className="relative w-full py-32 overflow-hidden" style={{ backgroundColor: 'var(--marketing-bg)' }}>
      {/* Background Glows & Animated Pipelines */}
      <AnimatePresence mode="wait">
        <motion.div
          key={activeTab}
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 0.15, scale: 1 }}
          exit={{ opacity: 0, scale: 1.1 }}
          transition={{ duration: 1, ease: EASE }}
          className={`absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[1000px] h-[600px] blur-[160px] rounded-full pointer-events-none ${
            activeTab === 'student' ? 'bg-violet-600' : 'bg-cyan-600'
          }`}
        />
        
        {/* Animated Data Pipelines (Hyper-SaaS) */}
        <motion.div 
          key={activeTab + 'lines'}
          initial={{ opacity: 0 }}
          animate={{ opacity: 0.3 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 1 }}
          className="absolute inset-0 pointer-events-none overflow-hidden"
        >
          <svg className="w-full h-full absolute inset-0" xmlns="http://www.w3.org/2000/svg">
            {/* Top curved line */}
            <motion.path 
              d="M -100 200 Q 400 100 800 400 T 1500 200" 
              fill="none" 
              stroke={activeTab === 'student' ? '#8B5CF6' : '#22D3EE'} 
              strokeWidth="1"
              strokeDasharray="4 8"
              initial={{ strokeDashoffset: 1000 }}
              animate={{ strokeDashoffset: 0 }}
              transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
            />
            {/* Bottom curved line */}
            <motion.path 
              d="M -100 600 Q 300 800 700 500 T 1500 700" 
              fill="none" 
              stroke={activeTab === 'student' ? '#8B5CF6' : '#22D3EE'} 
              strokeWidth="1"
              strokeDasharray="4 8"
              initial={{ strokeDashoffset: -1000 }}
              animate={{ strokeDashoffset: 0 }}
              transition={{ duration: 30, repeat: Infinity, ease: "linear" }}
            />
            
            {/* Energy Pulses */}
            <motion.circle 
              r="3" 
              fill={activeTab === 'student' ? '#A78BFA' : '#67E8F9'}
              style={{ filter: "blur(2px)" }}
            >
              <animateMotion dur="8s" repeatCount="indefinite" path="M -100 200 Q 400 100 800 400 T 1500 200" />
            </motion.circle>
            <motion.circle 
              r="3" 
              fill={activeTab === 'student' ? '#A78BFA' : '#67E8F9'}
              style={{ filter: "blur(2px)" }}
            >
              <animateMotion dur="12s" repeatCount="indefinite" path="M -100 600 Q 300 800 700 500 T 1500 700" />
            </motion.circle>
          </svg>
        </motion.div>
      </AnimatePresence>

      <div className="relative z-10 max-w-7xl mx-auto px-6">
        {/* Toggle Switch */}
        <div className="flex justify-center mb-24">
          <div className="inline-flex p-1.5 rounded-full bg-white/[0.03] border border-white/10 backdrop-blur-3xl relative shadow-2xl">
            <motion.div
              layoutId="activeTab"
              transition={{ type: "spring", bounce: 0.2 }}
              className="absolute inset-y-1.5 rounded-full bg-white shadow-[0_0_20px_rgba(255,255,255,0.3)]"
              style={{
                width: 'calc(50% - 6px)',
                left: activeTab === 'student' ? '6px' : 'calc(50%)',
              }}
            />
            <button
              onClick={() => setActiveTab('student')}
              className={`relative px-8 py-3 rounded-full text-xs font-black uppercase tracking-[0.2em] transition-colors duration-300 z-10 ${
                activeTab === 'student' ? 'text-black' : 'text-slate-500 hover:text-white'
              }`}
            >
              For Students
            </button>
            <button
              onClick={() => setActiveTab('company')}
              className={`relative px-8 py-3 rounded-full text-xs font-black uppercase tracking-[0.2em] transition-colors duration-300 z-10 ${
                activeTab === 'company' ? 'text-black' : 'text-slate-500 hover:text-white'
              }`}
            >
              For Companies
            </button>
          </div>
        </div>

        {/* Header Content */}
        <div className="mb-20 text-center max-w-4xl mx-auto">
          <AnimatePresence mode="wait">
            <motion.div
              key={activeTab + 'header'}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              transition={{ duration: 0.6, ease: EASE }}
            >
              <h2 className="text-5xl md:text-7xl font-black text-white tracking-tighter leading-[0.95] mb-8">
                {data.title}
              </h2>
            </motion.div>
          </AnimatePresence>
        </div>

        {/* Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          <AnimatePresence mode="popLayout">
            {data.cards.map((card, i) => (
              <motion.div
                key={activeTab + card.title}
                initial={{ opacity: 0, scale: 0.95, y: 20 }}
                animate={{ opacity: 1, scale: 1, y: 0 }}
                exit={{ opacity: 0, scale: 1.05, y: -20 }}
                transition={{ 
                  delay: i * 0.1, 
                  duration: 0.6, 
                  ease: EASE 
                }}
                className={`group relative p-10 rounded-[40px] bg-white/[0.03] border border-white/10 hover:border-${data.badge.color}-500/30 transition-all flex flex-col h-full overflow-hidden backdrop-blur-2xl shadow-2xl`}
              >
                {/* Visual Flair */}
                <div className={`absolute -top-12 -right-12 w-32 h-32 blur-[40px] rounded-full opacity-0 group-hover:opacity-20 transition-opacity bg-${data.badge.color}-500`} />
                
                <div className="mb-8 p-4 rounded-3xl bg-white/[0.03] border border-white/10 w-fit group-hover:scale-110 transition-transform duration-500 shadow-inner">
                  {card.icon}
                </div>
                
                <h3 className="text-2xl font-black text-white mb-4 tracking-tight leading-tight">
                  {card.title}
                </h3>
                
                <p className="text-slate-400 text-[15px] font-medium leading-relaxed mb-10 flex-grow">
                  {card.description}
                </p>

                <motion.button 
                  whileHover={{ x: 5 }}
                  className={`flex items-center gap-2 text-white font-black text-xs uppercase tracking-widest group-hover:text-${data.badge.color}-400 transition-colors`}
                >
                  <span>Explore Features</span>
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
