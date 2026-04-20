'use client';

import React, { useState, useEffect, useRef } from 'react';
import { motion, useScroll, useMotionValue, useSpring, useTransform, animate, PanInfo } from 'framer-motion';
import Image from 'next/image';
import { Star, Zap, ChevronLeft, ChevronRight, Sparkles, ArrowRight, MousePointer2 } from 'lucide-react';

interface CardItem {
  id: number;
  title: string;
  company: string;
  companyLogo: string;
  location: string;
  timeAgo: string;
  status: 'open' | 'closed';
  accentColor: string;
  image: string;
  difficulty: 'beginner' | 'intermediate' | 'advanced';
  matchPercentage: number;
  skills: string[];
  price: string;
  category: string;
}

const cards: CardItem[] = [
  {
    id: 1,
    title: 'Design Landing Page Mockup',
    company: 'Accenture',
    companyLogo: '/assets/Accenture_logo.svg',
    location: 'London, UK',
    timeAgo: '55m ago',
    status: 'open',
    accentColor: '#8B5CF6',
    image: 'https://images.unsplash.com/photo-1558655146-d09347e92766?auto=format&fit=crop&w=1200&q=100',
    difficulty: 'intermediate',
    matchPercentage: 94,
    skills: ['UI Design', 'Figma', 'Prototyping'],
    price: '$2.5k',
    category: 'Design'
  },
  {
    id: 2,
    title: 'AI Data Cleaning & Training',
    company: 'AWS',
    companyLogo: '/assets/Amazon_Web_Services_Logo.svg',
    location: 'Seattle, US',
    timeAgo: '2h ago',
    status: 'open',
    accentColor: '#3B82F6',
    image: 'https://images.unsplash.com/photo-1677442136019-21780ecad995?auto=format&fit=crop&w=1200&q=100',
    difficulty: 'advanced',
    matchPercentage: 88,
    skills: ['Python', 'PyTorch', 'SQL'],
    price: '$4.8k',
    category: 'AI / ML'
  },
  {
    id: 3,
    title: 'Mobile Banking Experience',
    company: 'CIB',
    companyLogo: '/assets/Cib_Logo.svg',
    location: 'Cairo, EG',
    timeAgo: '5h ago',
    status: 'open',
    accentColor: '#10B981',
    image: 'https://images.unsplash.com/photo-1563986768609-322da13575f3?auto=format&fit=crop&w=1200&q=100',
    difficulty: 'intermediate',
    matchPercentage: 91,
    skills: ['React Native', 'Fintech'],
    price: '$3.2k',
    category: 'Mobile'
  },
  {
    id: 4,
    title: 'Cloud Security Audit',
    company: 'Google',
    companyLogo: '/assets/Google_2015_logo.svg',
    location: 'Mountain View, US',
    timeAgo: '12h ago',
    status: 'open',
    accentColor: '#F59E0B',
    image: 'https://images.unsplash.com/photo-1451187580459-43490279c0fa?auto=format&fit=crop&w=1200&q=100',
    difficulty: 'advanced',
    matchPercentage: 76,
    skills: ['GCP', 'Terraform', 'Security'],
    price: '$6.5k',
    category: 'Cloud'
  },
  {
    id: 5,
    title: 'Network Optimization',
    company: 'Vodafone',
    companyLogo: '/assets/Vodafone_Logo.svg',
    location: 'Newbury, UK',
    timeAgo: '1d ago',
    status: 'open',
    accentColor: '#EF4444',
    image: 'https://images.unsplash.com/photo-1551703599-6b3e8379aa8c?auto=format&fit=crop&w=1200&q=100',
    difficulty: 'beginner',
    matchPercentage: 98,
    skills: ['5G', 'Python', 'Analysis'],
    price: '$1.8k',
    category: 'Network'
  }
];

export default function LatestTasks() {
  const containerRef = useRef<HTMLDivElement>(null);
  const [activeIdx, setActiveIdx] = useState(0);
  
  // To create an "infinite" loop effect for a multi-billion dollar SaaS:
  // We triple the cards array so we can scroll in both directions seamlessly.
  const extendedCards = [...cards, ...cards, ...cards];
  const initialIndex = cards.length; // Start in the middle set
  
  // High-end physics values
  const x = useMotionValue(0);
  const cardWidth = 460 + 40; // width + gap

  // Set initial position to the middle clone
  useEffect(() => {
    x.set(-initialIndex * cardWidth);
  }, [cardWidth, initialIndex, x]);

  // Optimized Scroll Sync & Infinite Loop Logic
  useEffect(() => {
    const handleXChange = (v: number) => {
      const minX = -(cards.length * 2) * cardWidth;

      // THE ULTIMATE FIX: We teleport ONLY the raw value 'x'.
      // By removing the separate 'springX' for the container's 'style={{ x }}',
      // we eliminate the physics engine's memory of the "previous" position.
      // This stops the ghostly "bounce" because there is no spring trying to 
      // catch up to a teleported value.
      
      if (v <= minX) {
        x.set(v + cards.length * cardWidth);
      } else if (v >= -cardWidth / 2) {
        x.set(v - cards.length * cardWidth);
      }

      const rawIdx = Math.round(-v / cardWidth);
      if (rawIdx !== activeIdx) {
        setActiveIdx(rawIdx);
      }
    };

    return x.on("change", handleXChange);
  }, [x, activeIdx, cardWidth, cards.length]);

  // Handle Drag / Flick
  const onDragEnd = (e: any, info: PanInfo) => {
    const velocity = info.velocity.x;
    
    // Calculate destination based on velocity and distance
    let targetIdx = Math.round(-x.get() / cardWidth);
    
    // Vercel-style flick logic: if velocity is high, jump to next card even if distance is low
    if (Math.abs(velocity) > 400) {
      if (velocity < 0) targetIdx += 1;
      else targetIdx -= 1;
    }

    animate(x, -targetIdx * cardWidth, {
      type: "spring",
      stiffness: 400,
      damping: 40,
      mass: 0.6
    });
  };

  const handleManualScroll = (direction: 'left' | 'right') => {
    const targetIdx = direction === 'left' ? activeIdx - 1 : activeIdx + 1;
    animate(x, -targetIdx * cardWidth, {
      type: "spring",
      stiffness: 400,
      damping: 40,
      mass: 0.6
    });
  };

  return (
    <section className="relative w-full py-40 bg-[#020203] overflow-hidden selection:bg-violet-500/30">
      {/* Hyper-SaaS Background Architecture */}
      <div className="absolute top-0 inset-x-0 h-px bg-linear-to-r from-transparent via-white/10 to-transparent" />
      <div className="absolute top-0 right-0 w-[1000px] h-[1000px] bg-violet-600/[0.05] blur-[150px] rounded-full pointer-events-none animate-pulse" />
      <div className="absolute bottom-0 left-0 w-[800px] h-[800px] bg-emerald-600/[0.03] blur-[150px] rounded-full pointer-events-none" />

      {/* Noise Overlay */}
      <div className="absolute inset-0 opacity-[0.03] pointer-events-none bg-[url('https://grainy-gradients.vercel.app/noise.svg')]" />

      <div className="max-w-7xl mx-auto px-6 relative z-10">
        
        {/* Header Section */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-12 mb-32">
          <div className="space-y-10">
            <motion.div 
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              className="inline-flex items-center gap-4 px-5 py-2 rounded-full bg-white/[0.03] border border-white/5 backdrop-blur-2xl shadow-2xl"
            >
              <div className="w-2 h-2 rounded-full bg-violet-500 animate-ping" />
              <span className="text-[11px] font-black uppercase tracking-[0.5em] text-white/60">Real-time Tasks</span>
            </motion.div>
            <h2 className="text-8xl md:text-[12rem] font-black text-white tracking-tighter leading-[0.7] uppercase italic">
              Latest <br/><span className="text-transparent" style={{ WebkitTextStroke: '2px rgba(255,255,255,0.15)' }}>Tasks</span>
            </h2>
          </div>
          <div className="max-w-md space-y-8">
             <p className="text-white/40 text-2xl font-medium leading-tight tracking-tight">
               We filter the global task pool to find the exact challenges that match your abilities. <span className="text-white">Your stack, curated.</span>
             </p>
             <div className="h-px w-full bg-linear-to-r from-white/10 via-white/5 to-transparent" />
             <div className="flex items-center gap-4 text-violet-400 font-bold text-sm tracking-widest uppercase">
                <MousePointer2 size={16} /> Drag to explore Tasks
             </div>
          </div>
        </div>

        {/* Kinetic Drag Container */}
        <div className="relative group/orbit overflow-visible">
          <motion.div 
            ref={containerRef}
            drag="x"
            dragMomentum={false}
            dragElastic={0}
            dragConstraints={{ left: -100000, right: 100000 }} // Effectively disable hard constraints
            style={{ x }}
            onDragEnd={onDragEnd}
            className="flex gap-10 cursor-grab active:cursor-grabbing pb-32"
          >
            {extendedCards.map((card, idx) => {
              const isCenter = (activeIdx % cards.length) === (idx % cards.length) && Math.abs(activeIdx - idx) < 2;
              
              return (
                <motion.div
                  key={`${card.id}-${idx}`}
                  className="min-w-[460px] h-[680px] cursor-pointer will-change-transform"
                  initial={false}
                  onClick={() => {
                    // Click to swipe logic: focus this card
                    animate(x, -idx * cardWidth, {
                      type: "spring",
                      stiffness: 400,
                      damping: 40,
                      mass: 0.6
                    });
                  }}
                  animate={{ 
                    scale: isCenter ? 1 : 0.92,
                    opacity: isCenter ? 1 : 0.35,
                    y: isCenter ? 0 : 20,
                  }}
                  transition={{ 
                    type: "spring", 
                    stiffness: 150, 
                    damping: 25,
                    mass: 0.5 
                  }}
                >
                  <div className="relative w-full h-full rounded-[80px] overflow-hidden border border-white/10 bg-[#080809] group/card transition-all duration-700 hover:border-violet-500/50 shadow-[0_40px_100px_-20px_rgba(0,0,0,0.8)]">
                    
                    {/* Visual Layer */}
                    <div className="absolute inset-0 overflow-hidden">
                       <Image 
                        src={card.image} 
                        alt="" 
                        fill 
                        className="object-cover opacity-20 group-hover/card:scale-110 group-hover/card:opacity-40 transition-all duration-[2s] ease-out brightness-50"
                      />
                    </div>
                    <div className="absolute inset-0 bg-linear-to-t from-[#020203] via-[#020203]/80 to-transparent" />

                    {/* Meta Layer */}
                    <div className="absolute inset-0 p-16 flex flex-col justify-between z-10">
                      <div className="flex justify-between items-start">
                        <div className="space-y-8">
                          <div className="flex items-center gap-4">
                            <span className="px-6 py-2.5 rounded-full bg-white text-black text-[10px] font-black uppercase tracking-[0.3em]">
                              {card.category}
                            </span>
                          </div>
                          <h3 className="text-7xl font-black text-white tracking-tighter leading-[0.8] uppercase italic drop-shadow-2xl">
                            {card.title}
                          </h3>
                        </div>
                        <div className="p-1 rounded-full bg-white/5 border border-white/10 backdrop-blur-3xl group-hover/card:rotate-12 transition-transform duration-500">
                           <div className="w-20 h-20 relative rounded-full bg-black/40 p-5">
                             <Image src={card.companyLogo} alt="" fill className="object-contain p-5 brightness-200" />
                           </div>
                        </div>
                      </div>

                      <div className="space-y-14">
                        <div className="grid grid-cols-2 gap-10">
                          <div className="space-y-3">
                            <p className="text-[10px] font-black uppercase tracking-[0.5em] text-white/30">Valuation</p>
                            <p className="text-white font-black text-4xl tracking-tighter">{card.price}</p>
                          </div>
                          <div className="space-y-3">
                            <p className="text-[10px] font-black uppercase tracking-[0.5em] text-white/30">Match Speed</p>
                            <div className="flex items-center gap-3 text-emerald-400 font-black text-4xl tracking-tighter">
                               <Sparkles size={24} />
                               {card.matchPercentage}%
                            </div>
                          </div>
                        </div>

                        <button 
                          onClick={(e) => {
                            e.stopPropagation();
                            // Future: navigation to task details
                          }}
                          className="group/btn relative w-full overflow-hidden py-8 rounded-full bg-white text-black font-black text-[12px] uppercase tracking-[0.5em] transition-all duration-700 hover:scale-[1.03] active:scale-[0.97]"
                        >
                           <div className="absolute inset-0 bg-violet-600 translate-y-full group-hover/btn:translate-y-0 transition-transform duration-700 ease-[cubic-bezier(0.85,0,0.15,1)]" />
                           <span className="relative z-10 flex items-center justify-center gap-6 transition-all duration-500 group-hover/btn:text-white group-hover/btn:translate-x-2">
                             Apply <ArrowRight size={20} strokeWidth={2.5} className="group-hover/btn:rotate-[-45deg] transition-transform duration-500" />
                           </span>
                        </button>
                      </div>
                    </div>

                    {/* Dynamic Ambient Glow */}
                    <div 
                      className="absolute -bottom-1/4 -right-1/4 w-full h-full rounded-full blur-[140px] opacity-20 group-hover/card:opacity-50 transition-all duration-1000 scale-150"
                      style={{ backgroundColor: card.accentColor }}
                    />
                  </div>
                </motion.div>
              );
            })}
          </motion.div>
        </div>

        {/* Control Architecture */}
        <div className="grid grid-cols-12 gap-10 items-center border-t border-white/10 pt-20">
          
          {/* Circular Progress & Editorial Indicator */}
          <div className="col-span-12 lg:col-span-4 flex items-center gap-12">
             <div className="relative group/nav-progress">
                <svg className="w-32 h-32 transform -rotate-90">
                  <circle className="text-white/5" strokeWidth="1" stroke="currentColor" fill="transparent" r="54" cx="64" cy="64" />
                  <motion.circle
                    className="text-violet-500"
                    strokeWidth="3"
                    strokeDasharray="339.29"
                    animate={{ strokeDashoffset: 339.29 - (339.29 * ((activeIdx % cards.length) + 1)) / cards.length }}
                    strokeLinecap="round"
                    stroke="currentColor"
                    fill="transparent"
                    r="54"
                    cx="64"
                    cy="64"
                  />
                  <motion.circle
                    className="text-white"
                    strokeWidth="1"
                    strokeDasharray="339.29"
                    animate={{ strokeDashoffset: 339.29 - (339.29 * ((activeIdx % cards.length) + 1)) / cards.length }}
                    strokeLinecap="round"
                    stroke="currentColor"
                    fill="transparent"
                    r="54"
                    cx="64"
                    cy="64"
                    className="opacity-40"
                  />
                </svg>
                <div className="absolute inset-0 flex flex-col items-center justify-center">
                   <span className="text-white/20 text-[10px] font-black uppercase tracking-widest mb-1">Task</span>
                   <span className="text-white font-black text-3xl italic tracking-tighter leading-none">
                     0{(activeIdx % cards.length) + 1}
                   </span>
                </div>
             </div>
             <div className="space-y-4">
                <div className="flex items-center gap-3">
                  {cards.map((_, idx) => (
                    <motion.div 
                      key={idx}
                      className="h-1 rounded-full cursor-pointer"
                      onClick={() => {
                        const baseIdx = activeIdx - (activeIdx % cards.length);
                        animate(x, -(baseIdx + idx) * cardWidth, {
                          type: "spring",
                          stiffness: 300,
                          damping: 35
                        });
                      }}
                      animate={{ 
                        width: (activeIdx % cards.length) === idx ? 60 : 12,
                        backgroundColor: (activeIdx % cards.length) === idx ? "#8B5CF6" : "rgba(255,255,255,0.1)"
                      }}
                      transition={{ type: "spring", stiffness: 300, damping: 30 }}
                    />
                  ))}
                </div>
             </div>
          </div>
          {/* Advanced Navigation */}
          <div className="col-span-12 lg:col-span-8 flex justify-end items-center8">
            <button 
              onClick={() => handleManualScroll('left')}
              className="group/nav w-24 h-24 rounded-full border border-white/10 bg-white/[0.02] flex items-center justify-center text-white/30 hover:text-white hover:border-violet-500/50 hover:bg-violet-500/5 transition-all duration-500 backdrop-blur-3xl"
            >
              <ChevronLeft size={32} className="group-hover/nav:-translate-x-2 transition-transform duration-500" />
            </button>
            <button 
              onClick={() => handleManualScroll('right')}
              className="group/nav w-32 h-32 rounded-full bg-white text-black flex items-center justify-center hover:bg-violet-600 hover:text-white transition-all duration-700 shadow-[0_0_80px_rgba(139,92,246,0.3)] group-hover/orbit:scale-110 active:scale-90"
            >
              <ChevronRight size={40} className="group-hover/nav:translate-x-2 transition-transform duration-500" />
            </button>
          </div>

        </div>

      </div>
    </section>
  );
}
