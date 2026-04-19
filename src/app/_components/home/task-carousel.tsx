'use client';

import React, { useState, useEffect, useCallback, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import Image from 'next/image';
import { ChevronLeft, ChevronRight, Clock, MapPin, Zap, TrendingUp, Award, ArrowUpRight } from 'lucide-react';

interface CardItem {
  id: number;
  title: string;
  company: string;
  companyLogo: string;
  location: string;
  timeAgo: string;
  status: 'open' | 'closed';
  image: string;
  difficulty: 'beginner' | 'intermediate' | 'advanced';
  matchPercentage: number;
  skills: string[];
  price: string;
}

const CARDS: CardItem[] = [
  {
    id: 1,
    title: 'Design Landing Page Mockup',
    company: 'Enza Developments',
    companyLogo: 'https://ui-avatars.com/api/?name=Enza+Developments&background=8447E9&color=fff&size=128',
    location: 'Hurghada, Red Sea',
    timeAgo: '55m ago',
    status: 'open',
    image: 'https://images.unsplash.com/photo-1551434678-e076c223a692?auto=format&fit=crop&w=800&q=80',
    difficulty: 'intermediate',
    matchPercentage: 94,
    skills: ['UI Design', 'Figma', 'Prototyping'],
    price: '$2.5k',
  },
  {
    id: 2,
    title: 'Mobile App Prototype',
    company: 'Agency',
    companyLogo: 'https://ui-avatars.com/api/?name=Agency&background=FF9800&color=fff&size=128',
    location: 'Cairo, Egypt',
    timeAgo: '6h ago',
    status: 'open',
    image: 'https://images.unsplash.com/photo-1512941937669-90a1b58e7e9c?auto=format&fit=crop&w=800&q=80',
    difficulty: 'beginner',
    matchPercentage: 88,
    skills: ['Mobile', 'Figma', 'User Flow'],
    price: '$1.8k',
  },
  {
    id: 3,
    title: 'AI Data Cleaning & Preprocessing',
    company: 'Accenture ME',
    companyLogo: 'https://ui-avatars.com/api/?name=Accenture&background=F44336&color=fff&size=128',
    location: 'Makkah, KSA',
    timeAgo: '11h ago',
    status: 'closed',
    image: 'https://images.unsplash.com/photo-1518770660439-4636190af475?auto=format&fit=crop&w=800&q=80',
    difficulty: 'advanced',
    matchPercentage: 67,
    skills: ['Python', 'Data Science', 'Pandas'],
    price: '$5.0k',
  },
  {
    id: 4,
    title: 'Database Schema Design',
    company: 'Al Sahraa Group',
    companyLogo: 'https://ui-avatars.com/api/?name=Al+Sahraa&background=4CAF50&color=fff&size=128',
    location: 'Dubai, UAE',
    timeAgo: '13h ago',
    status: 'closed',
    image: 'https://images.unsplash.com/photo-1544383835-bda2bc66a55d?auto=format&fit=crop&w=800&q=80',
    difficulty: 'intermediate',
    matchPercentage: 82,
    skills: ['SQL', 'PostgreSQL', 'Modeling'],
    price: '$3.2k',
  },
];

const DIFFICULTY_CONFIG = {
  beginner: { color: 'text-emerald-400', icon: <Zap className="w-3 h-3" /> },
  intermediate: { color: 'text-amber-400', icon: <TrendingUp className="w-3 h-3" /> },
  advanced: { color: 'text-rose-400', icon: <Award className="w-3 h-3" /> },
};

export default function ProjectCarousel() {
  const [currentIndex, setCurrentIndex] = useState(0);

  const next = () => setCurrentIndex((prev) => (prev + 1) % CARDS.length);
  const prev = () => setCurrentIndex((prev) => (prev - 1 + CARDS.length) % CARDS.length);

  return (
    <section className="relative w-full py-32 bg-[#020008] overflow-hidden">
      {/* Background decoration */}
      <div className="absolute top-0 left-0 w-full h-px bg-linear-to-r from-transparent via-white/5 to-transparent" />
      
      <div className="relative z-10 max-w-7xl mx-auto px-6">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-8 mb-16">
          <div className="space-y-4">
            <span className="text-[10px] font-bold uppercase tracking-[0.25em] text-violet-400/80">Available Tasks</span>
            <h2 className="text-4xl md:text-5xl font-black text-white tracking-tight">Open Opportunities</h2>
            <p className="text-slate-400 text-lg max-w-xl">Apply for real-world tasks and start building your portfolio today.</p>
          </div>
          <div className="flex items-center gap-3">
             <button onClick={prev} className="p-4 rounded-full bg-white/5 border border-white/10 text-white hover:bg-white/10 transition-all active:scale-95">
                <ChevronLeft className="w-5 h-5" />
             </button>
             <button onClick={next} className="p-4 rounded-full bg-white/5 border border-white/10 text-white hover:bg-white/10 transition-all active:scale-95">
                <ChevronRight className="w-5 h-5" />
             </button>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
           <AnimatePresence mode="popLayout">
              {CARDS.map((card, i) => (
                <motion.div
                  key={card.id}
                  layout
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.9 }}
                  transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
                  className="group relative flex flex-col h-full rounded-3xl bg-white/5 border border-white/10 overflow-hidden hover:border-white/20 transition-all duration-500"
                >
                  {/* Image Header */}
                  <div className="relative h-48 w-full overflow-hidden">
                    <Image
                      src={card.image}
                      alt={card.title}
                      fill
                      className="object-cover group-hover:scale-110 transition-transform duration-700"
                    />
                    <div className="absolute inset-0 bg-linear-to-t from-black/80 via-black/20 to-transparent" />
                    
                    {/* Floating Info */}
                    <div className="absolute top-4 left-4 right-4 flex justify-between items-center">
                       <div className="px-2 py-1 rounded-lg bg-black/40 backdrop-blur-md border border-white/10 text-[10px] font-bold text-white flex items-center gap-1.5">
                          <Clock className="w-3 h-3 text-violet-400" />
                          {card.timeAgo}
                       </div>
                       <div className="px-2 py-1 rounded-lg bg-white/10 backdrop-blur-md border border-white/20 text-[10px] font-bold text-white uppercase tracking-wider">
                          {card.matchPercentage}% Match
                       </div>
                    </div>
                  </div>

                  {/* Body Content */}
                  <div className="flex-1 p-6 flex flex-col space-y-4">
                    <div className="space-y-2">
                       <h3 className="text-xl font-bold text-white leading-tight group-hover:text-violet-400 transition-colors">
                          {card.title}
                       </h3>
                       <div className="flex items-center gap-2">
                          <Image src={card.companyLogo} alt={card.company} width={16} height={16} className="rounded-sm opacity-60" />
                          <span className="text-xs text-slate-500 font-medium">{card.company}</span>
                       </div>
                    </div>

                    <div className="flex flex-wrap gap-2">
                       {card.skills.slice(0, 2).map(skill => (
                          <span key={skill} className="px-2 py-1 rounded-md bg-white/5 border border-white/10 text-[10px] text-slate-400">
                             {skill}
                          </span>
                       ))}
                    </div>

                    <div className="pt-4 flex items-center justify-between border-t border-white/5 mt-auto">
                       <div className="flex flex-col">
                          <span className="text-[10px] uppercase font-bold text-slate-600 tracking-wider">Starting at</span>
                          <span className="text-lg font-black text-white">{card.price}</span>
                       </div>
                       <button className="p-3 rounded-xl bg-violet-600 hover:bg-violet-700 text-white transition-all">
                          <ArrowUpRight className="w-5 h-5" />
                       </button>
                    </div>
                  </div>
                </motion.div>
              ))}
           </AnimatePresence>
        </div>
      </div>
    </section>
  );
}