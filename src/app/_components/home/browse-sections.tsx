'use client';

import React, { useRef } from 'react';
import { motion } from 'framer-motion';
import { MapPin, Globe, ArrowUpRight, Github, FileText, Briefcase, Zap, Search } from 'lucide-react';

const EASE = [0.16, 1, 0.3, 1] as const;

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
  const containerRef = useRef<HTMLDivElement>(null);

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!containerRef.current) return;
    const cards = containerRef.current.getElementsByClassName('spotlight-card');
    for (let i = 0; i < cards.length; i++) {
      const card = cards[i] as HTMLElement;
      const rect = card.getBoundingClientRect();
      const x = e.clientX - rect.left;
      const y = e.clientY - rect.top;
      card.style.setProperty('--mouse-x', `${x}px`);
      card.style.setProperty('--mouse-y', `${y}px`);
    }
  };

  const features = [
    {
      title: "GitHub to ATS CV",
      description: "Connect your GitHub and watch as we instantly extract your projects, contributions, and skills into a professional, ATS-optimized CV.",
      icon: Github,
      color: "from-violet-500 to-purple-600",
      badge: "Automation",
      colSpan: "md:col-span-2"
    },
    {
      title: "Task-Based Growth",
      description: "Bridge the gap between theory and practice. Work on real-world micro-internships guided by industry mentors.",
      icon: Zap,
      color: "from-cyan-500 to-blue-600",
      badge: "Real World",
      colSpan: "md:col-span-1"
    },
    {
      title: "Verified Portfolio",
      description: "Every task you complete adds a verified project to your UnFold profile, showing companies exactly what you're capable of.",
      icon: Briefcase,
      color: "from-emerald-500 to-teal-600",
      badge: "Proof of Work",
      colSpan: "md:col-span-3"
    }
  ];

  return (
    <div className="bg-[#020008] space-y-0 relative">
      {/* Global Section Entrance Line */}
      <motion.div 
        initial={{ scaleX: 0 }}
        whileInView={{ scaleX: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 1.5, ease: EASE }}
        className="h-px bg-linear-to-r from-transparent via-white/10 to-transparent w-full absolute top-0"
      />

      {/* Unique Value Propositions - Bento Grid with Spotlight */}
      <section className="relative w-full py-24 md:py-32 overflow-hidden border-b border-white/5">
        <div className="max-w-7xl mx-auto px-6 relative z-10">
          <div className="text-center mb-24 space-y-6">
            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="inline-flex items-center gap-2.5 px-4 py-2 rounded-full bg-violet-500/5 border border-violet-500/10 backdrop-blur-xl"
            >
              <span className="text-[10px] font-black uppercase tracking-[0.4em] text-violet-400">
                Why UnFold
              </span>
            </motion.div>
            <motion.h2 
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.1 }}
              className="text-4xl md:text-5xl lg:text-6xl font-black text-white tracking-tighter leading-[1.1]"
            >
              Bridging the gap between <br />
              <span className="text-transparent bg-clip-text bg-linear-to-r from-violet-400 to-cyan-400 italic">Students & Companies.</span>
            </motion.h2>
          </div>

          <div 
            ref={containerRef}
            onMouseMove={handleMouseMove}
            className="grid grid-cols-1 md:grid-cols-3 gap-6 group/grid relative"
          >
            {features.map((feature, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1, duration: 0.8, ease: EASE }}
                className={`spotlight-card group p-px rounded-[40px] relative overflow-hidden h-full flex flex-col ${feature.colSpan} bg-white/5 hover:bg-white/10 transition-colors duration-500`}
                style={{
                  background: 'radial-gradient(800px circle at var(--mouse-x) var(--mouse-y), rgba(255,255,255,0.1), transparent 40%)'
                }}
              >
                <div className="absolute inset-px rounded-[39px] bg-[#020008] z-0 transition-colors duration-500 group-hover/grid:bg-[#020008]/90" />
                
                <div className="relative z-10 p-8 flex flex-col h-full bg-linear-to-b from-white/[0.02] to-transparent rounded-[39px]">
                  <div className={`w-14 h-14 rounded-2xl bg-linear-to-br ${feature.color} flex items-center justify-center text-white mb-8 group-hover:scale-110 transition-transform duration-500 shadow-lg`}>
                    <feature.icon size={28} />
                  </div>
                  
                  <div className="flex-1 space-y-4">
                    <span className="text-[10px] font-black uppercase tracking-[0.2em] text-slate-500 group-hover:text-white transition-colors">
                      {feature.badge}
                    </span>
                    <h3 className="text-2xl md:text-3xl font-black text-white tracking-tight">{feature.title}</h3>
                    <p className="text-slate-400 leading-relaxed font-medium max-w-xl">
                      {feature.description}
                    </p>
                  </div>

                  <div className="mt-8 pt-8 border-t border-white/5 opacity-0 group-hover:opacity-100 transition-all duration-500">
                    <span className="text-[10px] font-black uppercase tracking-widest text-violet-400 flex items-center gap-2">
                      Learn more <ArrowUpRight size={14} />
                    </span>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Browse by Category */}
      <section className="relative w-full py-40 border-b border-white/5 overflow-hidden">
        <div className="max-w-7xl mx-auto px-6 relative z-10">
          <div className="flex flex-col md:flex-row items-end justify-between mb-24 gap-12">
            <div className="space-y-8 text-left">
              <motion.div 
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.8, ease: EASE }}
                className="inline-flex items-center gap-2.5 px-4 py-2 rounded-full bg-emerald-500/5 border border-emerald-500/10 backdrop-blur-xl"
              >
                <div className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
                <span className="text-[10px] font-black uppercase tracking-[0.4em] text-emerald-400">
                  Specializations
                </span>
              </motion.div>
              <motion.h2 
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.8, delay: 0.1, ease: EASE }}
                className="text-6xl md:text-8xl font-black text-white tracking-tighter leading-[0.85]"
              >
                Browse Tasks <br />
                <span className="text-transparent bg-clip-text bg-linear-to-r from-emerald-400 to-teal-500 italic">by Category.</span>
              </motion.h2>
            </div>
            
            <motion.button 
              className="group relative px-10 py-5 rounded-[24px] bg-white/[0.02] border border-white/10 hover:border-emerald-500/40 transition-all duration-500 overflow-hidden"
            >
              <span className="relative z-10 text-slate-300 group-hover:text-white font-black text-xs uppercase tracking-widest flex items-center gap-3">
                See All Categories
                <ArrowUpRight size={18} />
              </span>
            </motion.button>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {CATEGORIES.map((cat, i) => (
              <motion.button
                key={cat}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.05, duration: 0.8, ease: EASE }}
                whileHover={{ y: -8, scale: 1.02 }}
                className="group relative p-8 rounded-[32px] bg-white/[0.02] border border-white/5 hover:border-emerald-400/30 hover:bg-white/[0.05] transition-all backdrop-blur-3xl text-left h-full flex flex-col justify-between overflow-hidden"
              >
                <h3 className="text-white font-black text-xl tracking-tighter leading-tight relative z-10 group-hover:text-emerald-50 transition-colors">
                  {cat}
                </h3>
                
                <div className="mt-8 flex items-center gap-2 text-slate-500 group-hover:text-emerald-400 transition-colors">
                  <span className="text-[10px] font-black uppercase tracking-[0.2em]">Explore</span>
                  <div className="h-px w-8 bg-current opacity-20 group-hover:w-12 transition-all duration-500" />
                </div>
              </motion.button>
            ))}
          </div>
        </div>
      </section>

      {/* Browse by Location */}
      <section className="relative w-full py-40 overflow-hidden">
        <div className="max-w-7xl mx-auto px-6 relative z-10">
          <div className="flex flex-col md:flex-row items-end justify-between mb-24 gap-12">
            <div className="space-y-8">
              <motion.div 
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.8, ease: EASE }}
                className="inline-flex items-center gap-2.5 px-4 py-2 rounded-full bg-cyan-500/5 border border-cyan-500/10 backdrop-blur-xl"
              >
                <div className="w-2 h-2 rounded-full bg-cyan-400 animate-pulse" />
                <span className="text-[10px] font-black uppercase tracking-[0.4em] text-cyan-400">
                  Global Reach
                </span>
              </motion.div>
              <motion.h2 
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.8, delay: 0.1, ease: EASE }}
                className="text-6xl md:text-8xl font-black text-white tracking-tighter leading-[0.85]"
              >
                Tasks by <br />
                <span className="text-transparent bg-clip-text bg-linear-to-r from-cyan-400 to-blue-500 italic">Location.</span>
              </motion.h2>
            </div>
            
            <motion.button 
              className="group relative px-10 py-5 rounded-[24px] bg-white/[0.02] border border-white/10 hover:border-cyan-500/40 transition-all duration-500 overflow-hidden"
            >
              <span className="relative z-10 text-slate-300 group-hover:text-white font-black text-xs uppercase tracking-widest flex items-center gap-3">
                Explore All Regions
                <ArrowUpRight size={18} />
              </span>
            </motion.button>
          </div>

          <div className="grid grid-cols-2 lg:grid-cols-4 gap-6">
            {['Cairo', 'Alexandria', 'Dubai', 'Riyadh'].map((city, i) => (
              <motion.button
                key={city}
                whileHover={{ y: -8, scale: 1.02 }}
                className="flex items-center gap-5 p-8 rounded-[32px] bg-white/[0.02] border border-white/5 hover:border-cyan-400/30 hover:bg-white/[0.05] transition-all group backdrop-blur-3xl"
              >
                <div className="p-4 rounded-[20px] bg-cyan-500/5 text-cyan-400 group-hover:bg-cyan-500/20 transition-all">
                  <MapPin size={22} strokeWidth={2.5} />
                </div>
                <span className="text-white font-black text-lg tracking-tight">{city}</span>
              </motion.button>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
