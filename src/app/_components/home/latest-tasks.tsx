'use client';

import React, { useState, useEffect, useCallback, useRef } from 'react';
import { motion } from 'framer-motion';
import { Clock, Sparkles, Zap, ChevronLeft, ChevronRight } from 'lucide-react';

interface CardItem {
  id: number;
  title: string;
  company: string;
  companyLogo: string;
  location: string;
  timeAgo: string;
  status: 'open' | 'closed';
  buttonColor: string;
  image: string;
  difficulty: 'beginner' | 'intermediate' | 'advanced';
  matchPercentage: number;
  skills: string[];
  price: string;
}

const cards: CardItem[] = [
  {
    id: 1,
    title: 'Senior React Developer',
    company: 'Vodafone',
    companyLogo: '/assets/Vodafone_Logo.svg',
    location: 'Cairo, EG',
    timeAgo: '14m',
    status: 'open',
    buttonColor: '#E60000',
    image: 'https://images.unsplash.com/photo-1633356122544-f134324a6cee?auto=format&fit=crop&w=800&q=80',
    difficulty: 'advanced',
    matchPercentage: 96,
    skills: ['React', 'TypeScript', 'Next.js'],
    price: '4,500 EGP',
  },
  {
    id: 2,
    title: 'Fintech UI Redesign',
    company: 'PayMob',
    companyLogo: '/assets/PayMob.png',
    location: 'Maadi, EG',
    timeAgo: '42m',
    status: 'open',
    buttonColor: '#0055FF',
    image: 'https://images.unsplash.com/photo-1633356122544-f134324a6cee?auto=format&fit=crop&w=800&q=80',
    difficulty: 'intermediate',
    matchPercentage: 92,
    skills: ['Figma', 'UI Design'],
    price: '3,500 EGP',
  },
  {
    id: 3,
    title: 'Data Science Intern',
    company: 'Accenture',
    companyLogo: '/assets/Accenture_logo.svg',
    location: 'Remote',
    timeAgo: '2h',
    status: 'open',
    buttonColor: '#A100FF',
    image: 'https://images.unsplash.com/photo-1633356122544-f134324a6cee?auto=format&fit=crop&w=800&q=80',
    difficulty: 'intermediate',
    matchPercentage: 88,
    skills: ['Python', 'SQL'],
    price: '1,500 EGP',
  },
  {
    id: 4,
    title: 'Mobile App Prototype',
    company: 'Swvl',
    companyLogo: '/assets/Swvl_Logo.png',
    location: 'Dubai, UAE',
    timeAgo: '5h',
    status: 'open',
    buttonColor: '#FF3D00',
    image: 'https://images.unsplash.com/photo-1633356122544-f134324a6cee?auto=format&fit=crop&w=800&q=80',
    difficulty: 'advanced',
    matchPercentage: 94,
    skills: ['React Native', 'Mobile'],
    price: '4,000 EGP',
  },
  {
    id: 5,
    title: 'UX Research Study',
    company: 'Off-Beat',
    companyLogo: 'https://ui-avatars.com/api/?name=Off+Beat&background=9C27B0&color=fff',
    location: 'Cairo, EG',
    timeAgo: '14h',
    status: 'open',
    buttonColor: '#B179FF',
    image: 'https://framerusercontent.com/images/EDn9NPsmFhOgy6ocVJJgEWczho.jpg',
    difficulty: 'beginner',
    matchPercentage: 96,
    skills: ['UX Research', 'Testing'],
    price: '1,500 EGP',
  },
];

function Card({ card, index, currentIndex, onClick, onHoverStart, onHoverEnd }: { 
  card: CardItem; 
  index: number; 
  currentIndex: number; 
  onClick: () => void;
  onHoverStart: () => void;
  onHoverEnd: () => void;
}) {
  const totalCards = cards.length;
  const relativeIndex = (index - currentIndex + totalCards) % totalCards;
  const offset = relativeIndex > totalCards / 2 ? relativeIndex - totalCards : relativeIndex;
  
  const translateX = offset * 260;
  const rotateY = offset * -15;
  const scale = 1 - Math.abs(offset) * 0.12;
  const opacity = 1 - Math.abs(offset) * 0.3;
  const zIndex = 10 - Math.abs(offset);
  const brightness = 1 - Math.abs(offset) * 0.2;

  return (
    <motion.div
      onClick={onClick}
      onMouseEnter={onHoverStart}
      onMouseLeave={onHoverEnd}
      animate={{ x: translateX, rotateY: rotateY, scale: scale, opacity: opacity, zIndex: zIndex }}
      transition={{ type: 'spring', stiffness: 180, damping: 22 }}
      className="absolute w-[440px] h-[280px] rounded-[32px] overflow-hidden cursor-pointer group/card border border-white/10"
      style={{
        backfaceVisibility: 'hidden',
        transformStyle: 'preserve-3d',
        filter: `brightness(${brightness})`,
        boxShadow: offset === 0 ? '0 50px 100px -20px rgba(132, 45, 255, 0.25), 0 30px 60px -30px rgba(0, 0, 0, 0.5)' : 'none'
      }}
    >
      <div className="absolute inset-0">
        <img src={card.image} className="w-full h-full object-cover transition-transform duration-1000 group-hover/card:scale-110" alt="" />
        <div className="absolute inset-0 bg-linear-to-b from-black/20 via-black/40 to-black/95" />
      </div>

      <div className="relative h-full p-8 flex flex-col justify-between text-white z-10">
        <div className="flex justify-between items-start">
          <div className="flex items-center gap-2 bg-white/10 backdrop-blur-xl border border-white/10 px-3 py-1.5 rounded-full">
            <Clock size={12} className="text-violet-400" />
            <span className="text-[10px] font-black uppercase tracking-widest">{card.timeAgo}</span>
          </div>
          <div className="flex items-center gap-2 bg-violet-600/20 backdrop-blur-xl border border-violet-500/30 px-3 py-1.5 rounded-full">
            <Sparkles size={12} className="text-violet-400" />
            <span className="text-[10px] font-black uppercase tracking-widest text-violet-300">{card.matchPercentage}%</span>
          </div>
        </div>

        <div className="space-y-4">
          <div className="flex items-center gap-4">
            <div className="w-11 h-11 rounded-full bg-white border-2 border-white/20 shadow-2xl flex items-center justify-center p-1.5 overflow-hidden shrink-0">
              <img src={card.companyLogo} className="w-full h-full object-contain" alt="" />
            </div>
            <div className="flex flex-col">
              <span className="text-[10px] font-black uppercase tracking-[0.2em] text-violet-400 mb-1">{card.company}</span>
              <h3 className="text-xl font-black tracking-tight leading-none">{card.title}</h3>
            </div>
          </div>

          <div className="flex flex-wrap gap-2">
            {card.skills.map(skill => (
              <span key={skill} className="px-3 py-1 bg-white/5 backdrop-blur-md rounded-lg text-[9px] font-black uppercase tracking-widest border border-white/5 group-hover/card:bg-white/10 transition-colors">
                {skill}
              </span>
            ))}
          </div>

          <div className="flex items-center justify-between pt-5 border-t border-white/5">
            <div className="flex flex-col">
              <span className="text-[9px] font-black text-white/40 uppercase tracking-widest mb-1">Fixed Price</span>
              <span className="text-lg font-black tracking-tighter text-white">{card.price}</span>
            </div>
            <motion.button whileHover={{ scale: 1.05 }} className="h-10 px-6 rounded-xl bg-white text-black text-[10px] font-black uppercase tracking-[0.2em] shadow-xl">Apply</motion.button>
          </div>
        </div>
      </div>
    </motion.div>
  );
}

export default function LatestTasks() {
  const [index, setIndex] = useState(0);
  const [isPaused, setIsPaused] = useState(false);

  const next = useCallback(() => setIndex(prev => (prev + 1) % cards.length), []);
  const prev = useCallback(() => setIndex(prev => (prev - 1 + cards.length) % cards.length), []);

  useEffect(() => {
    if (isPaused) return;
    const timer = setInterval(next, 5000);
    return () => clearInterval(timer);
  }, [next, isPaused]);

  return (
    <section className="relative w-full py-20 bg-[#020008] overflow-hidden border-y border-white/5">
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[500px] bg-violet-600/5 blur-[160px] rounded-full pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6 relative z-10 flex flex-col items-center">
        <div className="text-center mb-16 space-y-6">
          <motion.div initial={{ opacity: 0, scale: 0.95 }} whileInView={{ opacity: 1, scale: 1 }} className="inline-flex items-center gap-2.5 px-4 py-2 rounded-full bg-white/[0.03] border border-white/10 backdrop-blur-xl">
            <Zap size={12} className="text-violet-400 fill-violet-400" />
            <span className="text-[10px] font-black uppercase tracking-[0.4em] text-slate-400">Fresh Bounty</span>
          </motion.div>
          <h2 className="text-5xl md:text-7xl font-black text-white tracking-tighter leading-[0.9]">
            Latest <span className="text-transparent bg-clip-text bg-linear-to-b from-white to-white/40">Opportunities.</span>
          </h2>
        </div>

        <div className="relative w-full h-[320px] flex items-center justify-center" style={{ perspective: '1200px', transformStyle: 'preserve-3d' }}>
          {cards.map((card, i) => (
            <Card 
              key={card.id} 
              card={card} 
              index={i} 
              currentIndex={index} 
              onClick={() => setIndex(i)}
              onHoverStart={() => setIsPaused(true)}
              onHoverEnd={() => setIsPaused(false)}
            />
          ))}
        </div>

        <div className="mt-16 flex flex-col items-center gap-10">
          <div className="flex items-center gap-4">
            <button onClick={prev} className="w-12 h-12 rounded-full border border-white/10 flex items-center justify-center text-white/40 hover:text-white hover:bg-white/5 hover:border-white/20 transition-all"><ChevronLeft size={20} /></button>
            <div className="flex items-center gap-2 px-4 py-2 bg-white/[0.03] border border-white/5 rounded-full">
              {cards.map((_, i) => (
                <button key={i} onClick={() => setIndex(i)} className="relative h-1 rounded-full overflow-hidden transition-all duration-500" style={{ width: i === index ? '32px' : '8px', backgroundColor: i === index ? 'transparent' : 'rgba(255,255,255,0.1)' }}>
                  {i === index && <motion.div layoutId="active-nav" className="absolute inset-0 bg-linear-to-r from-violet-500 to-fuchsia-500" />}
                </button>
              ))}
            </div>
            <button onClick={next} className="w-12 h-12 rounded-full border border-white/10 flex items-center justify-center text-white/40 hover:text-white hover:bg-white/5 hover:border-white/20 transition-all"><ChevronRight size={20} /></button>
          </div>
          <div className="flex items-center gap-2 opacity-40">
            <span className="text-[9px] font-black uppercase tracking-[0.3em] text-white">Verified opportunities</span>
            <div className="w-1 h-1 rounded-full bg-white/20" />
            <span className="text-[9px] font-black uppercase tracking-[0.3em] text-white">Auto-rotation Active</span>
          </div>
        </div>
      </div>
    </section>
  );
}
