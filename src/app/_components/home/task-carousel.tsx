'use client';

import React, { useState, useEffect, useCallback, useRef } from 'react';
import { motion } from 'framer-motion';
import Image from 'next/image';
import { ChevronLeft, ChevronRight, Clock, MapPin, Star, TrendingUp, Award, Zap } from 'lucide-react';

interface CardItem {
  id: number;
  title: string;
  company: string;
  companyLogo: string;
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
    company: 'Enza Developments',
    companyLogo: 'https://ui-avatars.com/api/?name=Enza+Developments&background=8447E9&color=fff&size=128',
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
    company: 'Agency',
    companyLogo: 'https://ui-avatars.com/api/?name=Agency&background=FF9800&color=fff&size=128',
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
    company: 'Accenture ME',
    companyLogo: 'https://ui-avatars.com/api/?name=Accenture&background=F44336&color=fff&size=128',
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
    company: 'Al Sahraa Group',
    companyLogo: 'https://ui-avatars.com/api/?name=Al+Sahraa&background=4CAF50&color=fff&size=128',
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
    company: 'Off-Beat',
    companyLogo: 'https://ui-avatars.com/api/?name=Off+Beat&background=9C27B0&color=fff&size=128',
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
    company: 'Vodafone Egypt',
    companyLogo: 'https://ui-avatars.com/api/?name=Vodafone&background=E91E63&color=fff&size=128',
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
    company: 'AWS',
    companyLogo: 'https://ui-avatars.com/api/?name=AWS&background=FF9900&color=fff&size=128',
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

interface CardProps {
  card: CardItem;
  index: number;
  currentIndex: number;
  totalCards: number;
}

function Card({ card, index, currentIndex, totalCards }: CardProps) {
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
  const positions: Record<string, [number, number, number, number, number, number, string]> = {
    'far-left': [-580, 75, 0.7, 45, 0.7, 1, 'rgba(0, 0, 0, 0.2) 0px 20px 40px'],
    'left': [-440, 50, 0.8, 30, 0.8, 2, 'rgba(0, 0, 0, 0.2) 0px 20px 40px'],
    'near-left': [-250, 25, 0.9, 15, 0.9, 3, 'rgba(0, 0, 0, 0.2) 0px 25px 45px'],
    'center': [0, 0, 1, 0, 1, 10, 'rgba(0, 0, 0, 0.3) 0px 30px 60px'],
    'near-right': [250, 25, 0.9, -15, 0.9, 3, 'rgba(0, 0, 0, 0.2) 0px 25px 45px'],
    'right': [440, 50, 0.8, -30, 0.8, 2, 'rgba(0, 0, 0, 0.2) 0px 20px 40px'],
    'far-right': [580, 75, 0.7, -45, 0.7, 1, 'rgba(0, 0, 0, 0.2) 0px 20px 40px'],
  };

  const [translateX, translateY, scale, rotateY, brightness, zIndex, boxShadow] = positions[position];

  const matchColor = card.matchPercentage >= 90 ? '#4CAF50' : card.matchPercentage >= 75 ? '#FF9800' : '#F44336';

  return (
    <motion.div
      className="absolute h-66.25 w-120.75 rounded-[24px] bg-white cursor-pointer overflow-hidden pointer-events-none"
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
      {/* Card Background with Image */}
      <div className="absolute inset-0">
        <Image
          src={card.image ?? ''}
          alt={card.title}
          fill
          sizes="483px"
          className="object-cover"
        />
        <div className="absolute inset-0 bg-linear-to-t from-black/60 via-black/20 to-transparent" />
      </div>

      {/* Content */}
      <div className="relative z-10 p-4 flex flex-col h-full justify-between text-white">
        {/* Top Row - Time and Match */}
        <div className="flex justify-between items-center">
          {/* Time */}
          <div className="flex items-center gap-1 bg-black/30 backdrop-blur-xs px-2 py-1 rounded-full text-xs">
            <Clock size={12} />
            <span>{card.timeAgo}</span>
          </div>

          {/* Match Percentage */}
          <div 
            className="px-2 py-1 rounded-full text-xs font-semibold flex items-center gap-1 bg-black/30 backdrop-blur-xs"
            style={{ color: matchColor }}
          >
            <Star size={12} fill={matchColor} stroke="none" />
            {card.matchPercentage}% match
          </div>
        </div>

        {/* Title */}
        <div>
          <h2 className="font-bold text-lg leading-tight line-clamp-2 mb-2">
            {card.title}
          </h2>

          {/* Company and Location */}
          <div className="flex items-center gap-2 mb-3">
            <div className="w-6 h-6 rounded-lg overflow-hidden bg-white/20 backdrop-blur-xs shrink-0">
              <Image
                src={card.companyLogo}
                alt={card.company}
                width={24}
                height={24}
                className="w-full h-full object-cover"
              />
            </div>
            <div className="flex items-center gap-1 text-xs text-white/80">
              <span className="font-medium">{card.company}</span>
              <span>•</span>
              <div className="flex items-center gap-1">
                <MapPin size={10} />
                <span>{card.location}</span>
              </div>
            </div>
          </div>

          {/* Skills Tags */}
          <div className="flex flex-wrap gap-1.5 mb-3">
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

        {/* Bottom Row - Difficulty, Price, and Button */}
        <div className="flex justify-between items-end">
          <div className="space-y-2">
            {/* Difficulty */}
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
            
            {/* Price */}
            <div className="text-sm font-bold">
              {card.price}
            </div>
          </div>

          {/* Apply Button */}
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

        {/* Status Badge for Closed */}
        {card.status === 'closed' && (
          <div className="absolute top-4 left-4 px-2 py-1 bg-red-500/90 backdrop-blur-xs rounded-full text-xs font-medium">
            Closed
          </div>
        )}
      </div>
    </motion.div>
  );
}

export default function ProjectCarousel() {
  const [currentIndex, setCurrentIndex] = useState(3);
  const totalCards = cards.length;
  const autoPlayRef = useRef<NodeJS.Timeout | null>(null);

  const handlePrev = useCallback(() => {
    setCurrentIndex((prev) => (prev - 1 + totalCards) % totalCards);
  }, [totalCards]);

  const handleNext = useCallback(() => {
    setCurrentIndex((prev) => (prev + 1) % totalCards);
  }, [totalCards]);

  const handleDotClick = (index: number) => {
    setCurrentIndex(index);
  };

  // Auto-play at 3 seconds
  useEffect(() => {
    autoPlayRef.current = setInterval(() => {
      handleNext();
    }, 3000);

    return () => {
      if (autoPlayRef.current) {
        clearInterval(autoPlayRef.current);
      }
    };
  }, [handleNext]);

  const handleMouseEnter = () => {
    if (autoPlayRef.current) {
      clearInterval(autoPlayRef.current);
    }
  };

  const handleMouseLeave = () => {
    autoPlayRef.current = setInterval(() => {
      handleNext();
    }, 3000);
  };

  return (
    <div className="relative w-full min-h-screen bg-cover bg-center" style={{
      backgroundImage: 'url(https://framerusercontent.com/images/NhHWO9QyY67woQlSSpQWp35FZs.png)',
    }}>
      {/* Dark overlay */}
      <div className="absolute inset-0 bg-black/40 backdrop-blur-xs" />

      {/* Carousel container */}
      <div
        className="relative flex w-full min-h-162.5 items-center justify-center overflow-visible px-20"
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
          />
        ))}
      </div>

      {/* Controls */}
      <div className="absolute bottom-10 left-1/2 z-1000 flex -translate-x-1/2 transform items-center gap-6 pointer-events-auto">
        <motion.button
          onClick={handlePrev}
          className="p-3 rounded-full bg-white/20 backdrop-blur-sm border border-white/30 text-white cursor-pointer hover:bg-white/30"
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
        >
          <ChevronLeft size={24} />
        </motion.button>

        <div className="flex gap-2">
          {cards.map((_, index) => (
            <motion.button
              key={index}
              onClick={() => handleDotClick(index)}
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
          onClick={handleNext}
          className="p-3 rounded-full bg-white/20 backdrop-blur-sm border border-white/30 text-white cursor-pointer hover:bg-white/30"
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
        >
          <ChevronRight size={24} />
        </motion.button>
      </div>

      {/* Auto-play indicator */}
      <div className="absolute top-6 right-6 px-3 py-1.5 bg-white/10 backdrop-blur-sm rounded-full text-xs text-white/80 border border-white/20">
        Auto • 3s
      </div>
    </div>
  );
}