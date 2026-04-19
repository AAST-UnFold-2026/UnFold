'use client';

import React, { useState, useEffect, useCallback, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ChevronLeft, ChevronRight, Clock, MapPin, Star, TrendingUp, Award, Zap, ArrowUpRight } from 'lucide-react';
import VodafoneLogo from '@/assets/Vodafone_Logo.svg';
import AccentureLogo from '@/assets/Accenture_logo.svg';
import JumiaLogo from '@/assets/Jumia_Group-Logo.png';
import SwvlLogo from '@/assets/Swvl_Logo.png';
import BanqueMisrLogo from '@/assets/Banque_Misr.svg';
import AmazonLogo from '@/assets/amazon.webp';
import AdobeLogo from '@/assets/Adobe_logo.jpg';
import PayMobLogo from '@/assets/PayMob.png';

interface TaskItem {
  id: number;
  title: string;
  company: string;
  companyLogo: string;
  location: string;
  timeAgo: string;
  status: 'open' | 'closed';
  buttonColor: string;
  image: string;
  difficulty: 'beginner' | 'moderate' | 'advanced';
  matchPercentage: number;
  skills: string[];
  price: string;
}

const tasks: TaskItem[] = [
  {
    id: 1,
    title: 'Senior React Developer (Contract)',
    company: 'Vodafone Egypt',
    companyLogo: VodafoneLogo.src,
    location: 'Smart Village, Cairo',
    timeAgo: '14m ago',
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
    title: 'Fintech UI/UX Redesign',
    company: 'PayMob',
    companyLogo: PayMobLogo.src,
    location: 'Maadi, Cairo',
    timeAgo: '42m ago',
    status: 'open',
    buttonColor: '#0055FF',
    image: 'https://images.unsplash.com/photo-1633356122544-f134324a6cee?auto=format&fit=crop&w=800&q=80',
    difficulty: 'moderate',
    matchPercentage: 92,
    skills: ['Figma', 'UI Design', 'Fintech'],
    price: '3,500 EGP',
  },
  {
    id: 3,
    title: 'Data Science Internship',
    company: 'Accenture ME',
    companyLogo: AccentureLogo.src,
    location: 'New Cairo, Egypt',
    timeAgo: '2h ago',
    status: 'open',
    buttonColor: '#A100FF',
    image: 'https://images.unsplash.com/photo-1512941937669-90a1b58e7e9c?auto=format&fit=crop&w=800&q=80',
    difficulty: 'moderate',
    matchPercentage: 88,
    skills: ['Python', 'SQL', 'Analytics'],
    price: '1,500 EGP',
  },
  {
    id: 4,
    title: 'Logistics Optimization App',
    company: 'Swvl',
    companyLogo: SwvlLogo.src,
    location: 'Heliopolis, Cairo',
    timeAgo: '5h ago',
    status: 'open',
    buttonColor: '#FF3D00',
    image: 'https://images.unsplash.com/photo-1512941937669-90a1b58e7e9c?auto=format&fit=crop&w=800&q=80',
    difficulty: 'advanced',
    matchPercentage: 94,
    skills: ['Mobile Dev', 'Maps API', 'React Native'],
    price: '4,000 EGP',
  },
  {
    id: 5,
    title: 'E-commerce Frontend Task',
    company: 'Jumia Egypt',
    companyLogo: JumiaLogo.src,
    location: '6th of October, Giza',
    timeAgo: '8h ago',
    status: 'open',
    buttonColor: '#F68B1E',
    image: 'https://images.unsplash.com/photo-1558655146-d09347e92766?auto=format&fit=crop&w=800&q=80',
    difficulty: 'moderate',
    matchPercentage: 91,
    skills: ['HTML/CSS', 'JavaScript', 'Tailwind'],
    price: '2,000 EGP',
  },
  {
    id: 6,
    title: 'Backend Systems Engineer',
    company: 'Banque Misr',
    companyLogo: BanqueMisrLogo.src,
    location: 'Downtown, Cairo',
    timeAgo: '12h ago',
    status: 'open',
    buttonColor: '#8C0000',
    image: 'https://images.unsplash.com/photo-1544383835-bda2bc66a55d?auto=format&fit=crop&w=800&q=80',
    difficulty: 'advanced',
    matchPercentage: 85,
    skills: ['Java', 'Spring Boot', 'Oracle'],
    price: '5,500 EGP',
  },
];

const difficultyStyles = {
  beginner: { bg: 'bg-emerald-500/10', text: 'text-emerald-400', border: 'border-emerald-500/20', icon: <Zap size={12} /> },
  moderate: { bg: 'bg-amber-500/10', text: 'text-amber-400', border: 'border-amber-500/20', icon: <TrendingUp size={12} /> },
  advanced: { bg: 'bg-red-500/10', text: 'text-red-400', border: 'border-red-500/20', icon: <Award size={12} /> },
};

interface CardProps {
  task: TaskItem;
  index: number;
  currentIndex: number;
  totalCards: number;
  onClick: () => void;
  onSwipe: (direction: 'next' | 'prev') => void;
}

function TaskCard({ task, index, currentIndex, totalCards, onClick, onSwipe }: CardProps) {
  const relativeIndex = (index - currentIndex + totalCards) % totalCards;

  let position: 'far-left' | 'left' | 'near-left' | 'center' | 'near-right' | 'right' | 'far-right';

  if (relativeIndex === 0) position = 'center';
  else if (relativeIndex === 1) position = 'near-right';
  else if (relativeIndex === 2) position = 'right';
  else if (relativeIndex === 3) position = 'far-right';
  else if (relativeIndex === totalCards - 1) position = 'near-left';
  else if (relativeIndex === totalCards - 2) position = 'left';
  else position = 'far-left';

  const positions: Record<string, [number, number, number, number, number, number]> = {
    'far-left': [-600, 80, 0.7, 45, 0.4, 1],
    'left': [-450, 50, 0.8, 30, 0.6, 2],
    'near-left': [-260, 25, 0.9, 15, 0.8, 3],
    'center': [0, 0, 1.05, 0, 1, 10],
    'near-right': [260, 25, 0.9, -15, 0.8, 3],
    'right': [450, 50, 0.8, -30, 0.6, 2],
    'far-right': [600, 80, 0.7, -45, 0.4, 1],
  };

  const [translateX, translateY, scale, rotateY, brightness, zIndex] = positions[position];
  const style = difficultyStyles[task.difficulty];

  return (
    <motion.div
      className="absolute w-[480px] h-[300px] rounded-[32px] overflow-hidden border border-white/10 select-none"
      onClick={onClick}
      style={{
        backfaceVisibility: 'hidden',
        transformStyle: 'preserve-3d',
        zIndex: zIndex,
        filter: `brightness(${brightness})`,
        cursor: position === 'center' ? 'default' : 'pointer',
      }}
      animate={{
        x: translateX,
        y: translateY,
        scale: scale,
        rotateY: rotateY,
      }}
      transition={{
        type: 'spring',
        stiffness: 150,
        damping: 25,
        mass: 1.2,
      }}
      whileHover={position === 'center' ? {
        scale: 1.05,
        y: -5,
        transition: { duration: 0.4, ease: [0.16, 1, 0.3, 1] }
      } : {}}
    >
      {/* Background Image & Overlay */}
      <div className="absolute inset-0">
        <img
          src={task.image}
          alt=""
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-linear-to-t from-[#020008] via-[#020008]/40 to-transparent" />
        <div className="absolute inset-0 bg-linear-to-b from-[#020008]/20 via-transparent to-transparent" />
      </div>

      {/* Content */}
      <div className="relative z-10 p-8 flex flex-col h-full justify-between">
        <div className="flex justify-between items-start">
          <div className="flex items-center gap-2 bg-black/40 backdrop-blur-md px-3 py-1.5 rounded-full border border-white/10 text-[10px] font-black uppercase tracking-widest text-white/70">
            <Clock size={12} />
            {task.timeAgo}
          </div>

          <div
            className="flex items-center gap-2 bg-violet-500/20 backdrop-blur-md px-3 py-1.5 rounded-full border border-violet-500/30 text-[10px] font-black uppercase tracking-widest text-violet-400"
          >
            <Star size={12} className="fill-current" />
            {task.matchPercentage}% match
          </div>
        </div>

        <div>
          <h3 className="text-3xl font-black text-white mb-3 tracking-tight leading-none">
            {task.title}
          </h3>

          <div className="flex items-center gap-3 mb-6">
            <div className="w-12 h-12 rounded-2xl overflow-hidden bg-white flex items-center justify-center p-2 shadow-xl border border-white/10">
              <img
                src={task.companyLogo}
                alt={task.company}
                className="w-full h-full object-contain"
              />
            </div>
            <div className="flex flex-col">
              <span className="text-white font-black text-lg leading-none mb-1">{task.company}</span>
              <div className="flex items-center gap-1 text-white/40 text-[10px] font-bold uppercase tracking-widest">
                <MapPin size={10} className="text-violet-500" />
                {task.location}
              </div>
            </div>
          </div>

          <div className="flex flex-wrap gap-2">
            {task.skills.map((skill, i) => (
              <span
                key={i}
                className="px-3 py-1 bg-white/5 backdrop-blur-md rounded-full border border-white/5 text-[10px] font-bold text-white/60"
              >
                {skill}
              </span>
            ))}
          </div>
        </div>

        <div className="flex justify-between items-end pt-6 border-t border-white/5">
          <div className="flex items-center gap-4">
            <div className={`flex items-center gap-2 px-3 py-1.5 rounded-full border ${style.bg} ${style.text} ${style.border} text-[10px] font-black uppercase tracking-widest`}>
              {style.icon}
              {task.difficulty}
            </div>
            <div className="text-xl font-black text-white">
              {task.price}
            </div>
          </div>

          <motion.button
            whileHover={{ scale: 1.05, x: 5 }}
            whileTap={{ scale: 0.95 }}
            className="group flex items-center gap-2 px-6 py-2.5 rounded-2xl bg-white text-black font-black text-sm transition-all"
          >
            Apply
            <ArrowUpRight size={16} className="group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
          </motion.button>
        </div>
      </div>
    </motion.div>
  );
}

export default function LatestTasks() {
  const [currentIndex, setCurrentIndex] = useState(0);
  const autoPlayRef = useRef<NodeJS.Timeout | null>(null);

  const handleNext = useCallback(() => {
    setCurrentIndex((prev) => (prev + 1) % tasks.length);
  }, []);

  const handlePrev = useCallback(() => {
    setCurrentIndex((prev) => (prev - 1 + tasks.length) % tasks.length);
  }, []);

  const startAutoCycle = useCallback(() => {
    if (autoPlayRef.current) clearInterval(autoPlayRef.current);
    autoPlayRef.current = setInterval(handleNext, 4000);
  }, [handleNext]);

  const stopAutoCycle = useCallback(() => {
    if (autoPlayRef.current) clearInterval(autoPlayRef.current);
  }, []);

  useEffect(() => {
    startAutoCycle();
    return stopAutoCycle;
  }, [startAutoCycle, stopAutoCycle]);

  return (
    <section className="relative w-full py-32 bg-[#020008] overflow-hidden">
      {/* Background Polish */}
      <div className="absolute inset-0 z-0">
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-full h-full bg-[radial-gradient(circle_at_50%_50%,rgba(132,45,255,0.03)_0%,transparent_70%)]" />
      </div>

      <div className="max-w-7xl mx-auto px-6 relative z-10">
        {/* Header */}
        <div className="flex flex-col md:flex-row items-end justify-between mb-24 gap-8">
          <div className="space-y-4">
            <div className="text-violet-500 font-bold uppercase tracking-[0.3em] text-[10px]">
              Open Opportunities
            </div>
            <h2 className="text-5xl md:text-7xl font-black text-white tracking-tight leading-[0.9]">
              Latest Tasks <br /> <span className="text-slate-500">Curated for you.</span>
            </h2>
          </div>

          <button className="flex items-center gap-2 px-8 py-4 rounded-2xl bg-white/5 border border-white/10 text-white font-black text-sm transition-all hover:bg-white/10 group">
            Explore All Tasks
            <ArrowUpRight size={20} className="group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
          </button>
        </div>

        {/* Carousel Area */}
        <div
          className="relative w-full h-[450px] flex items-center justify-center"
          onMouseEnter={stopAutoCycle}
          onMouseLeave={startAutoCycle}
          style={{
            perspective: '2000px',
            transformStyle: 'preserve-3d',
          }}
        >
          {tasks.map((task, index) => (
            <TaskCard
              key={task.id}
              task={task}
              index={index}
              currentIndex={currentIndex}
              totalCards={tasks.length}
              onClick={() => {
                setCurrentIndex(index);
                // Restart cycle timer on manual interaction
                stopAutoCycle();
                setTimeout(startAutoCycle, 5000);
              }}
              onSwipe={(dir) => {
                if (dir === 'next') handleNext();
                else handlePrev();
                stopAutoCycle();
                setTimeout(startAutoCycle, 5000);
              }}
            />
          ))}
        </div>

        {/* Navigation Controls */}
        <div className="mt-20 flex flex-col items-center gap-8">
          <div className="flex items-center gap-6">
            <motion.button
              onClick={handlePrev}
              whileHover={{ scale: 1.1, backgroundColor: 'rgba(255,255,255,0.1)' }}
              whileTap={{ scale: 0.9 }}
              className="p-4 rounded-full border border-white/10 text-white transition-all"
            >
              <ChevronLeft size={24} />
            </motion.button>

            <div className="flex gap-3">
              {tasks.map((_, i) => (
                <button
                  key={i}
                  onClick={() => setCurrentIndex(i)}
                  className={`h-1.5 rounded-full transition-all duration-500 ${i === currentIndex ? 'w-12 bg-violet-500' : 'w-3 bg-white/10 hover:bg-white/20'}`}
                />
              ))}
            </div>

            <motion.button
              onClick={handleNext}
              whileHover={{ scale: 1.1, backgroundColor: 'rgba(255,255,255,0.1)' }}
              whileTap={{ scale: 0.9 }}
              className="p-4 rounded-full border border-white/10 text-white transition-all"
            >
              <ChevronRight size={24} />
            </motion.button>
          </div>
        </div>
      </div>
    </section>
  );
}
