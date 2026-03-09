'use client';

import React, { useState, useEffect, useCallback, useRef } from 'react';
import { motion } from 'framer-motion';
import Image from 'next/image';
import {
  AppWindow,
  BrainCircuit,
  ChevronLeft,
  ChevronRight,
  Cloud,
  Clock,
  Database,
  MapPin,
  MonitorSmartphone,
  PenTool,
  Smartphone,
  Star,
  TrendingUp,
  Award,
  Zap,
} from 'lucide-react';

type CarouselVariant = 'section' | 'embedded';

interface CardItem {
  id: number;
  title: string;
  company: string;
  companyIcon: 'microsoft' | 'adobe' | 'accenture' | 'oracle' | 'ibm' | 'vodafone' | 'aws';
  location: string;
  timeAgo: string;
  status: 'open' | 'closed';
  buttonColor: string;
  image?: string;
  difficulty: 'beginner' | 'intermediate' | 'advanced';
  matchPercentage: number;
  skills: string[];
  price: string;
}

const cards: CardItem[] = [
  {
    id: 1,
    title: 'Design Landing Page Mockup',
    company: 'Microsoft',
    companyIcon: 'microsoft',
    location: 'Hurghada, Red Sea',
    timeAgo: '55m ago',
    status: 'open',
    buttonColor: '#B179FF',
    image: 'https://framerusercontent.com/images/p1yuuMLSWBc4jLbTyxGbRMyrZ7U.jpg',
    difficulty: 'intermediate',
    matchPercentage: 94,
    skills: ['UI Design', 'Figma', 'Prototyping'],
    price: '$2.5k',
  },
  {
    id: 2,
    title: 'Mobile App Prototype',
    company: 'Adobe',
    companyIcon: 'adobe',
    location: 'Cairo, Egypt',
    timeAgo: '6h ago',
    status: 'open',
    buttonColor: '#B179FF',
    image: 'https://framerusercontent.com/images/W07dEHcFSzxdrIceSrDyOFdXUKE.jpg',
    difficulty: 'beginner',
    matchPercentage: 88,
    skills: ['Mobile', 'Figma', 'User Flow'],
    price: '$1.8k',
  },
  {
    id: 3,
    title: 'AI Data Cleaning & Preprocessing',
    company: 'Accenture',
    companyIcon: 'accenture',
    location: 'Makkah, KSA',
    timeAgo: '11h ago',
    status: 'closed',
    buttonColor: '#FF373A',
    image: 'https://framerusercontent.com/images/GP2WiX2KXcGVjCl0pMxTI4EbsE.jpg',
    difficulty: 'advanced',
    matchPercentage: 67,
    skills: ['Python', 'Data Science', 'Pandas'],
    price: '$5.0k',
  },
  {
    id: 4,
    title: 'Database Schema Design',
    company: 'Oracle',
    companyIcon: 'oracle',
    location: 'Dubai, UAE',
    timeAgo: '13h ago',
    status: 'closed',
    buttonColor: '#FF373A',
    image: 'https://framerusercontent.com/images/MbT2Sth4aAuutCzTs8WOzVKGQ.jpg',
    difficulty: 'intermediate',
    matchPercentage: 82,
    skills: ['SQL', 'PostgreSQL', 'Modeling'],
    price: '$3.2k',
  },
  {
    id: 5,
    title: 'Landing Page UX Redesign',
    company: 'IBM',
    companyIcon: 'ibm',
    location: 'Cairo, Egypt',
    timeAgo: '14h ago',
    status: 'open',
    buttonColor: '#B179FF',
    image: 'https://framerusercontent.com/images/EDn9NPsmFhOgy6ocVJJgEWczho.jpg',
    difficulty: 'beginner',
    matchPercentage: 96,
    skills: ['UX Research', 'Wireframing', 'Testing'],
    price: '$1.5k',
  },
  {
    id: 6,
    title: 'React Component Library',
    company: 'Vodafone',
    companyIcon: 'vodafone',
    location: 'Cairo, Egypt',
    timeAgo: '17h ago',
    status: 'closed',
    buttonColor: '#FF373A',
    image: 'https://framerusercontent.com/images/PXOGhU6VLH41mZwe71pkEtvk6E.jpg',
    difficulty: 'advanced',
    matchPercentage: 71,
    skills: ['React', 'TypeScript', 'Storybook'],
    price: '$4.0k',
  },
  {
    id: 7,
    title: 'E-commerce Dashboard',
    company: 'Amazon Web Services',
    companyIcon: 'aws',
    location: 'Dubai, UAE',
    timeAgo: '1d ago',
    status: 'open',
    buttonColor: '#B179FF',
    image: 'https://framerusercontent.com/images/Z6Tm882KkwUTCD2J6PNEem4m7ZE.jpg',
    difficulty: 'intermediate',
    matchPercentage: 89,
    skills: ['AWS', 'React', 'Node.js'],
    price: '$5.0k',
  },
];

const difficultyColors = {
  beginner: { bg: '#E8F5E9', text: '#2E7D32', icon: '#4CAF50' },
  intermediate: { bg: '#FFF3E0', text: '#F57C00', icon: '#FF9800' },
  advanced: { bg: '#FFEBEE', text: '#C62828', icon: '#F44336' },
};

const difficultyIcons = {
  beginner: <Zap size={12} />,
  intermediate: <TrendingUp size={12} />,
  advanced: <Award size={12} />,
};

const companyIcons = {
  microsoft: { icon: AppWindow, background: 'from-sky-500 to-cyan-400' },
  adobe: { icon: PenTool, background: 'from-rose-500 to-orange-400' },
  accenture: { icon: BrainCircuit, background: 'from-violet-500 to-fuchsia-500' },
  oracle: { icon: Database, background: 'from-red-500 to-rose-500' },
  ibm: { icon: MonitorSmartphone, background: 'from-blue-600 to-indigo-500' },
  vodafone: { icon: Smartphone, background: 'from-red-500 to-pink-500' },
  aws: { icon: Cloud, background: 'from-amber-400 to-orange-500' },
} as const;

interface CardProps {
  card: CardItem;
  index: number;
  currentIndex: number;
  totalCards: number;
  variant: CarouselVariant;
}

function Card({ card, index, currentIndex, totalCards, variant }: CardProps) {
  // Calculate position relative to center
  const relativeIndex = (index - currentIndex + totalCards) % totalCards;
  
  // Map to fan positions
  let position: 'far-left' | 'left' | 'near-left' | 'center' | 'near-right' | 'right' | 'far-right';
  
  if (relativeIndex === 0) position = 'center';
  else if (relativeIndex === 1) position = 'near-right';
  else if (relativeIndex === 2) position = 'right';
  else if (relativeIndex === 3) position = 'far-right';
  else if (relativeIndex === totalCards - 1) position = 'near-left';
  else if (relativeIndex === totalCards - 2) position = 'left';
  else position = 'far-left';

  // Position configs
  const positions: Record<CarouselVariant, Record<string, [number, number, number, number, number, number, string]>> = {
    section: {
      'far-left': [-580, 75, 0.7, 45, 0.7, 1, 'rgba(0, 0, 0, 0.2) 0px 20px 40px'],
      'left': [-440, 50, 0.8, 30, 0.8, 2, 'rgba(0, 0, 0, 0.2) 0px 20px 40px'],
      'near-left': [-250, 25, 0.9, 15, 0.9, 3, 'rgba(0, 0, 0, 0.2) 0px 25px 45px'],
      'center': [0, 0, 1, 0, 1, 10, 'rgba(0, 0, 0, 0.3) 0px 30px 60px'],
      'near-right': [250, 25, 0.9, -15, 0.9, 3, 'rgba(0, 0, 0, 0.2) 0px 25px 45px'],
      'right': [440, 50, 0.8, -30, 0.8, 2, 'rgba(0, 0, 0, 0.2) 0px 20px 40px'],
      'far-right': [580, 75, 0.7, -45, 0.7, 1, 'rgba(0, 0, 0, 0.2) 0px 20px 40px'],
    },
    embedded: {
      'far-left': [-390, 48, 0.62, 38, 0.7, 1, 'rgba(0, 0, 0, 0.18) 0px 18px 32px'],
      'left': [-290, 32, 0.76, 24, 0.8, 2, 'rgba(0, 0, 0, 0.18) 0px 20px 34px'],
      'near-left': [-170, 16, 0.88, 12, 0.9, 3, 'rgba(0, 0, 0, 0.2) 0px 22px 36px'],
      'center': [0, 0, 1, 0, 1, 10, 'rgba(0, 0, 0, 0.28) 0px 26px 48px'],
      'near-right': [170, 16, 0.88, -12, 0.9, 3, 'rgba(0, 0, 0, 0.2) 0px 22px 36px'],
      'right': [290, 32, 0.76, -24, 0.8, 2, 'rgba(0, 0, 0, 0.18) 0px 20px 34px'],
      'far-right': [390, 48, 0.62, -38, 0.7, 1, 'rgba(0, 0, 0, 0.18) 0px 18px 32px'],
    },
  };

  const [translateX, translateY, scale, rotateY, brightness, zIndex, boxShadow] = positions[variant][position];

  const matchColor = card.matchPercentage >= 90 ? '#4CAF50' : card.matchPercentage >= 75 ? '#FF9800' : '#F44336';
  const isEmbedded = variant === 'embedded';
  const difficultyTheme = difficultyColors[card.difficulty];
  const CompanyIcon = companyIcons[card.companyIcon].icon;
  const companyIconBackground = companyIcons[card.companyIcon].background;

  return (
    <motion.div
      className="absolute h-47.5 w-75 cursor-pointer overflow-hidden rounded-[24px] bg-white sm:h-55 sm:w-90 lg:h-66.25 lg:w-120.75"
      style={{
        backfaceVisibility: 'hidden',
        transformOrigin: 'center center',
        willChange: 'transform',
        boxShadow: boxShadow,
        filter: `brightness(${brightness})`,
        zIndex: zIndex,
      }}
      animate={{
        x: translateX,
        y: translateY,
        scale: scale,
        rotateY: rotateY,
      }}
      transition={{
        type: 'spring',
        stiffness: 200,
        damping: 25,
        mass: 0.8,
      }}
      whileHover={{
        filter: `brightness(${brightness * 1.1})`,
        scale: position === 'center' ? scale * 1.02 : scale,
        transition: { duration: 0.2 },
      }}
    >
      {isEmbedded ? (
        <>
          <div className="absolute inset-0">
            <Image
              src={card.image ?? ''}
              alt=""
              fill
              quality={28}
              sizes="(max-width: 640px) 220px, (max-width: 1024px) 280px, 360px"
              className="object-cover scale-110"
            />
            <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_left,rgba(255,255,255,0.38),transparent_38%),linear-gradient(135deg,rgba(6,182,212,0.20),rgba(14,165,233,0.08)_35%,rgba(15,23,42,0.25)_62%,rgba(2,6,23,0.82)_100%)]" />
            <div className="absolute inset-0 bg-linear-to-b from-slate-950/8 via-slate-950/18 to-slate-950/60" />
          </div>

          <div className="absolute inset-px rounded-[23px] border border-white/20 bg-white/10 backdrop-blur-2xl" />
          <div className="absolute -left-12 top-0 h-28 w-28 rounded-full bg-cyan-300/20 blur-3xl" />
          <div className="absolute -right-10 bottom-0 h-24 w-24 rounded-full bg-fuchsia-300/15 blur-3xl" />
          <div className="absolute inset-x-4 top-4 h-px bg-linear-to-r from-transparent via-white/70 to-transparent opacity-70" />

          <div className="relative z-10 flex h-full flex-col justify-between p-3 text-white sm:p-4">
            <div className="flex items-start justify-between gap-2">
              <div className="inline-flex items-center gap-1 rounded-full border border-white/20 bg-white/12 px-2.5 py-1 text-[10px] font-medium uppercase tracking-[0.18em] text-white/80 backdrop-blur-xl sm:text-[11px]">
                <Clock size={11} />
                <span>{card.timeAgo}</span>
              </div>

              <div className="flex flex-col items-end gap-1.5">
                {card.status === 'closed' && (
                  <div className="rounded-full border border-red-300/30 bg-red-500/75 px-2.5 py-1 text-[10px] font-semibold uppercase tracking-[0.16em] text-white shadow-lg backdrop-blur-xl sm:text-[11px]">
                    Closed
                  </div>
                )}

                <div className="inline-flex items-center gap-1 rounded-full border border-white/15 bg-slate-950/30 px-2.5 py-1 text-[10px] font-semibold backdrop-blur-xl sm:text-[11px]" style={{ color: matchColor }}>
                  <Star size={11} fill={matchColor} stroke="none" />
                  <span>{card.matchPercentage}% match</span>
                </div>
              </div>
            </div>

            <div className="space-y-3">
              <div className="flex items-center gap-3">
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-2xl border border-white/25 bg-white/15 p-0.5 shadow-[0_10px_30px_rgba(15,23,42,0.25)] backdrop-blur-xl">
                  <div className={`flex h-full w-full items-center justify-center rounded-[14px] bg-linear-to-br ${companyIconBackground}`}>
                    <CompanyIcon size={18} className="text-white" strokeWidth={2.2} />
                  </div>
                </div>
                <div className="min-w-0">
                  <p className="truncate text-[11px] font-medium uppercase tracking-[0.22em] text-cyan-100/80">
                    {card.company}
                  </p>
                  <h2 className="line-clamp-2 text-base font-semibold leading-tight text-white sm:text-lg">
                    {card.title}
                  </h2>
                </div>
              </div>

              <div className="flex items-center gap-2 text-[11px] text-white/72 sm:text-xs">
                <div className="inline-flex items-center gap-1 rounded-full border border-white/12 bg-white/10 px-2.5 py-1 backdrop-blur-xl">
                  <MapPin size={10} />
                  <span className="truncate">{card.location}</span>
                </div>
                <div
                  className="inline-flex items-center gap-1 rounded-full border px-2.5 py-1 font-medium backdrop-blur-xl"
                  style={{
                    backgroundColor: `${difficultyTheme.bg}CC`,
                    borderColor: `${difficultyTheme.icon}55`,
                    color: difficultyTheme.text,
                  }}
                >
                  {difficultyIcons[card.difficulty]}
                  <span className="capitalize">{card.difficulty}</span>
                </div>
              </div>

              <div className="flex flex-wrap gap-1.5">
                {card.skills.slice(0, 3).map((skill, i) => (
                  <span
                    key={i}
                    className="rounded-full border border-white/12 bg-white/10 px-2.5 py-1 text-[10px] font-medium text-white/82 backdrop-blur-xl sm:text-[11px]"
                  >
                    {skill}
                  </span>
                ))}
              </div>

              <div className="flex flex-wrap items-center gap-2 pt-1">
                <div className="rounded-[18px] border border-white/14 bg-slate-950/28 px-3 py-2 shadow-[0_10px_24px_rgba(2,6,23,0.24)] backdrop-blur-xl">
                  <p className="text-[9px] uppercase tracking-[0.22em] text-white/50 sm:text-[10px]">Budget</p>
                  <p className="text-sm font-semibold text-white sm:text-base">{card.price}</p>
                </div>

                <motion.button
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  className="rounded-[18px] border border-white/18 px-3.5 py-2 text-xs font-semibold text-white shadow-[0_14px_30px_rgba(0,0,0,0.24)] backdrop-blur-xl sm:px-4 sm:text-sm"
                  style={{
                    background: `linear-gradient(135deg, ${card.buttonColor}, rgba(255,255,255,0.12))`,
                  }}
                >
                  Apply now
                </motion.button>

                <div className="rounded-[18px] border border-cyan-200/14 bg-cyan-300/10 px-3 py-2 text-[10px] font-medium text-cyan-50/90 backdrop-blur-xl sm:text-[11px]">
                  Curated for strong portfolio work
                </div>
              </div>
            </div>
          </div>
        </>
      ) : (
        <>
          {/* Card Background with Image */}
          <div className="absolute inset-0">
            <Image
              src={card.image ?? ''}
              alt=""
              fill
              quality={32}
              sizes="(max-width: 640px) 220px, (max-width: 1024px) 280px, 360px"
              className="object-cover"
            />
            <div className="absolute inset-0 bg-linear-to-t from-black/60 via-black/20 to-transparent" />
          </div>

          {/* Content */}
          <div className="relative z-10 flex h-full flex-col justify-between p-3 text-white sm:p-4">
            {/* Top Row - Time and Match */}
            <div className="flex justify-between items-center">
              <div className="flex items-center gap-1 bg-black/30 backdrop-blur-xs px-2 py-1 rounded-full text-xs">
                <Clock size={12} />
                <span>{card.timeAgo}</span>
              </div>

              <div className="flex flex-col items-end gap-1.5">
                {card.status === 'closed' && (
                  <div className="px-2 py-1 bg-red-500/90 backdrop-blur-xs rounded-full text-xs font-medium">
                    Closed
                  </div>
                )}

                <div 
                  className="px-2 py-1 rounded-full text-xs font-semibold flex items-center gap-1 bg-black/30 backdrop-blur-xs"
                  style={{ color: matchColor }}
                >
                  <Star size={12} fill={matchColor} stroke="none" />
                  {card.matchPercentage}% match
                </div>
              </div>
            </div>

            <div>
              <h2 className="mb-2 line-clamp-2 text-base font-bold leading-tight sm:text-lg">
                {card.title}
              </h2>

              <div className="mb-3 flex items-center gap-2">
                <div className="flex h-6 w-6 shrink-0 items-center justify-center rounded-lg bg-white/20 backdrop-blur-xs">
                  <div className={`flex h-full w-full items-center justify-center rounded-lg bg-linear-to-br ${companyIconBackground}`}>
                    <CompanyIcon size={12} className="text-white" strokeWidth={2.2} />
                  </div>
                </div>
                <div className="hidden items-center gap-1 text-xs text-white/80 sm:flex">
                  <span className="font-medium">{card.company}</span>
                  <span>•</span>
                  <div className="flex items-center gap-1">
                    <MapPin size={10} />
                    <span>{card.location}</span>
                  </div>
                </div>
              </div>

              <div className="mb-3 hidden flex-wrap gap-1.5 sm:flex">
                {card.skills.map((skill, i) => (
                  <span
                    key={i}
                    className="px-2 py-0.5 bg-white/20 backdrop-blur-xs rounded-full text-xs"
                  >
                    {skill}
                  </span>
                ))}
              </div>
            </div>

            <div className="flex justify-between items-end">
              <div className="space-y-2">
                <div 
                  className="inline-flex items-center gap-1 px-2 py-1 rounded-full text-xs font-medium"
                  style={{ 
                    backgroundColor: difficultyColors[card.difficulty].bg,
                    color: difficultyColors[card.difficulty].text,
                  }}
                >
                  {difficultyIcons[card.difficulty]}
                  <span className="capitalize">{card.difficulty}</span>
                </div>
                
                <div className="text-sm font-bold">
                  {card.price}
                </div>
              </div>

              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="px-4 py-2 rounded-xl font-semibold text-sm text-white shadow-lg"
                style={{ 
                  backgroundColor: card.buttonColor,
                }}
              >
                Apply
              </motion.button>
            </div>
          </div>
        </>
      )}
    </motion.div>
  );
}

interface ProjectCarouselProps {
  variant?: CarouselVariant;
}

export default function ProjectCarousel({ variant = 'section' }: ProjectCarouselProps) {
  const [currentIndex, setCurrentIndex] = useState(3);
  const totalCards = cards.length;
  const autoPlayRef = useRef<NodeJS.Timeout | null>(null);
  const isEmbedded = variant === 'embedded';
  const autoPlayDelay = isEmbedded ? 5000 : 3000;

  const handlePrev = useCallback(() => {
    setCurrentIndex((prev) => (prev - 1 + totalCards) % totalCards);
  }, [totalCards]);

  const handleNext = useCallback(() => {
    setCurrentIndex((prev) => (prev + 1) % totalCards);
  }, [totalCards]);

  const handleDotClick = (index: number) => {
    setCurrentIndex(index);
  };

  const stopEmbeddedInteraction = (event: React.SyntheticEvent) => {
    if (!isEmbedded) {
      return;
    }

    event.preventDefault();
    event.stopPropagation();
  };

  // Auto-play at 3 seconds
  useEffect(() => {
    if (isEmbedded) {
      return;
    }

    autoPlayRef.current = setInterval(() => {
      handleNext();
    }, autoPlayDelay);

    return () => {
      if (autoPlayRef.current) {
        clearInterval(autoPlayRef.current);
      }
    };
  }, [autoPlayDelay, handleNext, isEmbedded]);

  const handleMouseEnter = () => {
    if (autoPlayRef.current) {
      clearInterval(autoPlayRef.current);
    }
  };

  const handleMouseLeave = () => {
    if (isEmbedded) {
      return;
    }

    autoPlayRef.current = setInterval(() => {
      handleNext();
    }, autoPlayDelay);
  };

  return (
    <div
      className={isEmbedded ? 'relative h-full w-full bg-cover bg-center' : 'relative w-full min-h-screen bg-cover bg-center'}
      style={{
        background: 'radial-gradient(circle at top, rgba(177,121,255,0.18), rgba(2,6,23,0.96) 52%), linear-gradient(180deg, rgba(8,12,28,0.96) 0%, rgba(2,6,23,1) 100%)',
      }}
    >
      {/* Dark overlay */}
      <div className="absolute inset-0 bg-black/40 backdrop-blur-xs" />

      {/* Carousel container */}
      <div
        className={isEmbedded
          ? 'relative flex h-full min-h-105 w-full items-center justify-center overflow-hidden px-3 py-10 sm:min-h-125 sm:px-6 lg:min-h-155'
          : 'relative flex w-full min-h-162.5 items-center justify-center overflow-visible px-20'}
        style={{
          perspective: '1500px',
          transformStyle: 'preserve-3d',
          userSelect: 'none',
        }}
        onMouseEnter={handleMouseEnter}
        onMouseLeave={handleMouseLeave}
      >
        {/* Cards */}
        {cards.map((card, index) => (
          <Card
            key={card.id}
            card={card}
            index={index}
            currentIndex={currentIndex}
            totalCards={totalCards}
            variant={variant}
          />
        ))}
      </div>

      {/* Controls */}
      <div className={isEmbedded
        ? 'absolute bottom-4 left-1/2 z-1000 flex -translate-x-1/2 transform items-center gap-3 sm:bottom-6 sm:gap-4'
        : 'absolute bottom-10 left-1/2 z-1000 flex -translate-x-1/2 transform items-center gap-6'}>
        <motion.button
          type="button"
          onClick={handlePrev}
          onClickCapture={stopEmbeddedInteraction}
          onPointerDownCapture={stopEmbeddedInteraction}
          className="cursor-pointer rounded-full border border-white/30 bg-white/20 p-2 text-white backdrop-blur-sm hover:bg-white/30 sm:p-3"
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
        >
          <ChevronLeft size={isEmbedded ? 20 : 24} />
        </motion.button>

        <div className="flex gap-2">
          {cards.map((_, index) => (
            <motion.button
              type="button"
              key={index}
              onClick={(event) => {
                stopEmbeddedInteraction(event);
                handleDotClick(index);
              }}
              onPointerDownCapture={stopEmbeddedInteraction}
              className="rounded-full border-none cursor-pointer"
              style={{
                width: index === currentIndex ? '24px' : '8px',
                height: '8px',
                background: index === currentIndex ? 'white' : 'rgba(255, 255, 255, 0.3)',
              }}
              whileHover={{ scale: 1.2 }}
              animate={{ width: index === currentIndex ? '24px' : '8px' }}
              transition={{ type: 'spring', stiffness: 300, damping: 30 }}
            />
          ))}
        </div>

        <motion.button
          type="button"
          onClick={handleNext}
          onClickCapture={stopEmbeddedInteraction}
          onPointerDownCapture={stopEmbeddedInteraction}
          className="cursor-pointer rounded-full border border-white/30 bg-white/20 p-2 text-white backdrop-blur-sm hover:bg-white/30 sm:p-3"
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
        >
          <ChevronRight size={isEmbedded ? 20 : 24} />
        </motion.button>
      </div>

      {/* Auto-play indicator */}
      {!isEmbedded && (
        <div className="absolute top-6 right-6 px-3 py-1.5 bg-white/10 backdrop-blur-sm rounded-full text-xs text-white/80 border border-white/20">
          Auto • 3s
        </div>
      )}
    </div>
  );
}