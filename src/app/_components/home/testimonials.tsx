'use client';

import { useState, useEffect, useRef, useMemo } from 'react';
import Image from 'next/image';
import { motion, AnimatePresence, useScroll, useTransform } from 'framer-motion';
import { ChevronLeft, ChevronRight, Star, Globe, Zap, TrendingUp, Award, Users, Sparkles, ArrowRight } from 'lucide-react';

interface TestimonialMetrics {
  satisfaction: number;
  engagement: number;
  growth: number;
  revenue?: number;
}

interface Testimonial {
  id: number;
  name: string;
  role: string;
  company: string;
  logo?: string;
  avatar: string;
  quote: string;
  quote_accent?: string;
  image: string;
  miniImages: string[];
  metrics?: TestimonialMetrics;
  color_accent?: string;
  color_secondary?: string;
  verified?: boolean;
  rating?: number;
  testimonial_type?: 'client' | 'partner' | 'investor';
  year?: number;
  duration?: string;
  industry?: string;
}

const testimonials: Testimonial[] = [
  {
    id: 1,
    name: 'Mostafa M.',
    role: 'Computer Science Student',
    company: 'Unfold',
    avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=400&h=400&fit=crop',
    quote:
      'Unfold helped me get real experience before graduation. Working on real company tasks with mentor feedback gave me confidence and skills I couldn\'t get from classes alone. I finally understand how real projects work.',
    quote_accent: 'confidence and skills',
    image: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=832&h=1040&fit=crop',
    miniImages: [],
    metrics: {
      satisfaction: 95,
      engagement: 142,
      growth: 210,
      revenue: 0,
    },
    color_accent: 'from-purple-500 to-pink-500',
    color_secondary: 'from-purple-400 to-pink-400',
    verified: true,
    rating: 5,
    testimonial_type: 'client',
    year: 2024,
    duration: '6 months',
    industry: 'Education',
  },
  {
    id: 2,
    name: 'Farah A.',
    role: 'Frontend Developer',
    company: 'Unfold',
    avatar: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=400&h=400&fit=crop',
    quote:
      'This platform solved the experience problem. I had the skills, but no internships. Unfold gave me the chance to prove myself and build a strong portfolio.',
    quote_accent: 'prove myself and build a strong portfolio',
    image: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=832&h=1040&fit=crop',
    miniImages: [],
    metrics: {
      satisfaction: 97,
      engagement: 158,
      growth: 275,
      revenue: 0,
    },
    color_accent: 'from-emerald-500 to-teal-500',
    color_secondary: 'from-emerald-400 to-teal-400',
    verified: true,
    rating: 5,
    testimonial_type: 'client',
    year: 2024,
    duration: '8 months',
    industry: 'Tech',
  },
  {
    id: 3,
    name: 'Mounir A.',
    role: 'Backend Development Student',
    company: 'Unfold',
    avatar: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=400&h=400&fit=crop',
    quote:
      'Unfold felt like my first real job experience. The tasks were realistic, the mentor feedback was clear, and I learned how to work like a professional. This experience helped me feel ready for real internships and interviews.',
    quote_accent: 'learned how to work like a professional',
    image: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=832&h=1040&fit=crop',
    miniImages: [],
    metrics: {
      satisfaction: 96,
      engagement: 165,
      growth: 289,
      revenue: 0,
    },
    color_accent: 'from-violet-500 to-purple-500',
    color_secondary: 'from-violet-400 to-purple-400',
    verified: true,
    rating: 5,
    testimonial_type: 'client',
    year: 2024,
    duration: '10 months',
    industry: 'Backend',
  },
  {
    id: 4,
    name: 'Rana R.',
    role: 'Software Team Lead',
    company: 'Unfold',
    avatar: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=400&h=400&fit=crop',
    quote:
      'A smart way to discover student talent. Unfold allowed us to delegate small tasks efficiently while mentoring motivated students. Some of them are now part of our internship program.',
    quote_accent: 'discover student talent',
    image: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=832&h=1040&fit=crop',
    miniImages: [],
    metrics: {
      satisfaction: 99,
      engagement: 187,
      growth: 340,
      revenue: 0,
    },
    color_accent: 'from-orange-500 to-red-500',
    color_secondary: 'from-orange-400 to-red-400',
    verified: true,
    rating: 5,
    testimonial_type: 'partner',
    year: 2024,
    duration: '12 months',
    industry: 'Leadership',
  },
];

// Advanced metrics display with animations
const MetricsDisplay = ({ metrics }: { metrics: TestimonialMetrics }) => {
  const metricsData = [
    {
      label: 'Satisfaction',
      value: metrics.satisfaction,
      icon: Star,
      color: 'text-amber-400',
      gradient: 'from-amber-500 to-orange-500',
    },
    {
      label: 'Engagement',
      value: metrics.engagement,
      icon: TrendingUp,
      color: 'text-cyan-400',
      gradient: 'from-cyan-500 to-blue-500',
    },
    {
      label: 'Growth',
      value: metrics.growth,
      icon: Zap,
      color: 'text-emerald-400',
      gradient: 'from-emerald-500 to-teal-500',
    },
  ];

  return (
    <div className="grid grid-cols-3 gap-4 my-8">
      {metricsData.map((metric, idx) => {
        const Icon = metric.icon;
        return (
          <motion.div
            key={idx}
            className="relative group"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: idx * 0.15 }}
          >
            <motion.div
              className="absolute -inset-1.5 rounded-xl opacity-0 group-hover:opacity-100 transition duration-500"
              animate={{
                background: [
                  'linear-gradient(0deg, rgba(255,255,255,0.1), rgba(255,255,255,0.05))',
                  'linear-gradient(90deg, rgba(255,255,255,0.05), rgba(255,255,255,0.1))',
                ],
              }}
              transition={{ duration: 3, repeat: Infinity }}
            />

            <div className="relative p-4 bg-black/40 backdrop-blur-xl border border-white/10 rounded-lg group-hover:border-white/30 transition duration-300">
              <motion.div
                className="flex items-center justify-between mb-2"
                whileHover={{ scale: 1.05 }}
              >
                <Icon className={`w-5 h-5 ${metric.color}`} />
                <motion.span
                  className={`text-2xl font-black bg-linear-to-r ${metric.gradient} bg-clip-text text-transparent`}
                  animate={{ scale: [1, 1.1, 1] }}
                  transition={{ duration: 2, repeat: Infinity, delay: idx * 0.2 }}
                >
                  {metric.value}%
                </motion.span>
              </motion.div>

              <div className="w-full h-1.5 bg-white/10 rounded-full overflow-hidden">
                <motion.div
                  className={`h-full bg-linear-to-r ${metric.gradient}`}
                  initial={{ width: 0 }}
                  animate={{ width: `${metric.value}%` }}
                  transition={{ duration: 1.5, ease: 'easeOut' }}
                />
              </div>

              <div className="text-xs text-white/60 mt-2 font-medium">{metric.label}</div>
            </div>
          </motion.div>
        );
      })}
    </div>
  );
};

// Generate stable particles with fixed positions
const generateStableParticles = () => {
  const particles = [];
  for (let i = 0; i < 50; i++) {
    particles.push({
      id: i,
      x: Math.random() * 100,
      y: Math.random() * 100,
      size: Math.random() * 2 + 0.5,
      duration: Math.random() * 3 + 2,
      delay: Math.random() * 2,
    });
  }
  return particles;
};

// Advanced background system with stable stars
const StableBackground = ({ mousePosition }: { mousePosition: { x: number; y: number } }) => {
  const particles = useMemo(() => generateStableParticles(), []);

  return (
    <>
      {/* Starfield Background */}
      <div className="absolute inset-0">
        {particles.map((particle) => (
          <motion.div
            key={`star-${particle.id}`}
            className="absolute rounded-full bg-white"
            style={{
              width: `${particle.size}px`,
              height: `${particle.size}px`,
              left: `${particle.x}%`,
              top: `${particle.y}%`,
            }}
            animate={{
              opacity: [0.3, 1, 0.3],
            }}
            transition={{
              duration: particle.duration,
              delay: particle.delay,
              repeat: Infinity,
              ease: 'easeInOut',
            }}
          />
        ))}
      </div>

      {/* Multi-layer grid - STABLE */}
      <div className="absolute inset-0 opacity-[0.02]">
        <svg className="w-full h-full" xmlns="http://www.w3.org/2000/svg">
          <defs>
            <pattern id="grid-lg" width="200" height="200" patternUnits="userSpaceOnUse">
              <path d="M 200 0 L 0 0 0 200" fill="none" stroke="white" strokeWidth="0.5" />
            </pattern>
            <pattern id="grid-md" width="100" height="100" patternUnits="userSpaceOnUse">
              <path d="M 100 0 L 0 0 0 100" fill="none" stroke="white" strokeWidth="0.3" />
            </pattern>
            <pattern id="grid-sm" width="50" height="50" patternUnits="userSpaceOnUse">
              <path d="M 50 0 L 0 0 0 50" fill="none" stroke="white" strokeWidth="0.2" />
            </pattern>
          </defs>
          <rect width="100%" height="100%" fill="url(#grid-lg)" opacity="0.5" />
          <rect width="100%" height="100%" fill="url(#grid-md)" opacity="0.3" />
          <rect width="100%" height="100%" fill="url(#grid-sm)" opacity="0.2" />
        </svg>
      </div>

      {/* Stable Blob System - NO VIBRATION */}
      {[
        {
          x: -32,
          y: 0,
          size: 96,
          duration: 25,
          delay: 0,
          color: 'from-cyan-500',
          secondary: 'to-blue-500',
        },
        {
          x: 0,
          y: -24,
          size: 80,
          duration: 30,
          delay: 2,
          color: 'from-purple-500',
          secondary: 'to-pink-500',
        },
        {
          x: 32,
          y: 0,
          size: 72,
          duration: 20,
          delay: 4,
          color: 'from-emerald-500',
          secondary: 'to-teal-500',
        },
        {
          x: 0,
          y: 32,
          size: 88,
          duration: 28,
          delay: 1,
          color: 'from-orange-500',
          secondary: 'to-red-500',
        },
      ].map((blob, i) => (
        <motion.div
          key={`blob-${i}`}
          className={`absolute rounded-full blur-3xl bg-linear-to-br ${blob.color} ${blob.secondary}`}
          style={{
            width: `${blob.size * 4}px`,
            height: `${blob.size * 4}px`,
            right: `${blob.x}%`,
            top: `${blob.y}%`,
            opacity: 0.12,
          }}
          animate={{
            scale: [1, 1.2, 0.9, 1],
          }}
          transition={{
            duration: blob.duration,
            repeat: Infinity,
            ease: 'easeInOut',
            delay: blob.delay,
          }}
        />
      ))}

      {/* Mouse Tracking Radial Gradient - WORKING */}
      <motion.div
        className="absolute inset-0 pointer-events-none"
        style={{
          background: `radial-gradient(circle at ${mousePosition.x}% ${mousePosition.y}%, rgba(6, 182, 212, 0.15) 0%, rgba(139, 92, 246, 0.08) 25%, transparent 50%)`,
        }}
      />

      {/* Performance Circles - STABLE */}
      <motion.div
        className="absolute -top-40 -right-40 w-96 h-96 rounded-full border border-white/5"
        animate={{
          scale: [1, 1.15, 0.9, 1],
          opacity: [0.2, 0.35, 0.15, 0.2],
        }}
        transition={{
          duration: 30,
          repeat: Infinity,
          ease: 'easeInOut',
        }}
      />

      <motion.div
        className="absolute -top-24 -right-24 w-72 h-72 rounded-full border border-white/3"
        animate={{
          scale: [1, 0.95, 1.05, 1],
          opacity: [0.15, 0.25, 0.1, 0.15],
        }}
        transition={{
          duration: 35,
          repeat: Infinity,
          ease: 'easeInOut',
          delay: 2,
        }}
      />
    </>
  );
};

export default function TestimonialStable() {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [direction, setDirection] = useState(0);
  const [mousePosition, setMousePosition] = useState({ x: 50, y: 50 });
  const [isAutoPlay, setIsAutoPlay] = useState(true);
  const containerRef = useRef<HTMLDivElement>(null);
  const { scrollY } = useScroll();
  const parallaxY = useTransform(scrollY, [0, 500], [0, 80]);

  const current = testimonials[currentIndex];

  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      if (containerRef.current) {
        const rect = containerRef.current.getBoundingClientRect();
        setMousePosition({
          x: ((e.clientX - rect.left) / rect.width) * 100,
          y: ((e.clientY - rect.top) / rect.height) * 100,
        });
      }
    };

    window.addEventListener('mousemove', handleMouseMove);
    return () => window.removeEventListener('mousemove', handleMouseMove);
  }, []);

  // Auto-play functionality
  useEffect(() => {
    if (!isAutoPlay) return;
    const timer = setInterval(() => {
      setCurrentIndex((prev) => (prev + 1) % testimonials.length);
    }, 8000);
    return () => clearInterval(timer);
  }, [isAutoPlay]);

  const slideVariants = {
    enter: (dir: number) => ({
      x: dir > 0 ? 1200 : -1200,
      opacity: 0,
      filter: 'blur(10px)',
    }),
    center: {
      zIndex: 1,
      x: 0,
      opacity: 1,
      filter: 'blur(0px)',
    },
    exit: (dir: number) => ({
      zIndex: 0,
      x: dir < 0 ? 1200 : -1200,
      opacity: 0,
      filter: 'blur(10px)',
    }),
  };

  const paginate = (newDirection: number) => {
    setDirection(newDirection);
    setCurrentIndex((prev) => (prev + newDirection + testimonials.length) % testimonials.length);
    setIsAutoPlay(false);
  };

  return (
    <div ref={containerRef} className="relative w-full min-h-screen overflow-hidden bg-black">
      {/* Stable Background with Mouse Effect */}
      <StableBackground mousePosition={mousePosition} />

      {/* Main Content */}
      <motion.div
        style={{ y: parallaxY }}
        className="relative z-10 flex items-center justify-center min-h-screen px-4 md:px-8 py-20"
      >
        <div className="w-full max-w-7xl">
          {/* Section Header */}
          <motion.div
            className="mb-20 text-center"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
          >
            <motion.div
              className="inline-flex items-center gap-3 mb-8 px-5 py-3 rounded-full border border-white/20 bg-white/5 backdrop-blur-xl"
              animate={{
                borderColor: ['rgba(255,255,255,0.2)', 'rgba(255,255,255,0.4)', 'rgba(255,255,255,0.2)'],
              }}
              transition={{ duration: 4, repeat: Infinity }}
            >
              <Globe className="w-5 h-5 text-cyan-400" />
              <span className="text-xs md:text-sm tracking-[2px] text-white/70 uppercase font-semibold">
                Trusted by Industry Leaders
              </span>
              <Award className="w-5 h-5 text-emerald-400" />
            </motion.div>

            <h1 className="text-5xl md:text-7xl lg:text-8xl font-black text-white mb-6 tracking-tighter leading-tight">
              <motion.span
                className="bg-linear-to-r from-cyan-400 via-white to-emerald-400 bg-clip-text text-transparent"
                animate={{
                  backgroundPosition: ['0% center', '100% center'],
                }}
                transition={{ duration: 6, repeat: Infinity }}
              >
                Exceptional Results
              </motion.span>
            </h1>

            <motion.p
              className="text-base md:text-xl text-white/60 max-w-3xl mx-auto leading-relaxed font-light"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.3 }}
            >
              Real transformations. Measurable impact. Proven excellence across industries.
            </motion.p>
          </motion.div>

          {/* Main testimonial container */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20 items-center">
            {/* Image Card */}
            <AnimatePresence initial={false} custom={direction} mode="wait">
              <motion.div
                key={currentIndex}
                custom={direction}
                variants={slideVariants}
                initial="enter"
                animate="center"
                exit="exit"
                transition={{
                  x: { type: 'spring', stiffness: 300, damping: 30 },
                  opacity: { duration: 0.5 },
                  filter: { duration: 0.5 },
                }}
              >
                <motion.div className="relative group" whileHover={{ y: -10 }} transition={{ duration: 0.3 }}>
                  {/* Glow effect */}
                  <div className="absolute -inset-3 bg-linear-to-r from-cyan-500/30 via-purple-500/20 to-emerald-500/30 rounded-3xl blur-3xl opacity-0 group-hover:opacity-100 transition duration-700" />

                  {/* Animated gradient border */}
                  <motion.div
                    className="absolute -inset-1 rounded-3xl opacity-0 group-hover:opacity-100 transition duration-700"
                    animate={{
                      background: [
                        'linear-gradient(0deg, rgba(6, 182, 212, 0.4), rgba(139, 92, 246, 0.4))',
                        'linear-gradient(90deg, rgba(139, 92, 246, 0.4), rgba(16, 185, 129, 0.4))',
                        'linear-gradient(180deg, rgba(16, 185, 129, 0.4), rgba(6, 182, 212, 0.4))',
                      ],
                    }}
                    transition={{ duration: 5, repeat: Infinity }}
                  />

                  {/* Image card */}
                  <div className="relative h-137.5 md:h-150 rounded-3xl overflow-hidden bg-linear-to-br from-black/90 to-black/30 backdrop-blur-xl border border-white/15 group-hover:border-white/40 transition duration-700 shadow-2xl">
                    <motion.div
                      className="absolute inset-0"
                      initial={{ scale: 1.05 }}
                      animate={{ scale: 1 }}
                      transition={{ duration: 0.8 }}
                    >
                      <Image
                        src={current.image}
                        alt={current.name}
                        fill
                        priority={currentIndex === 0}
                        sizes="(max-width: 768px) 100vw, 50vw"
                        className="object-cover"
                      />

                      <div className="absolute inset-0 bg-linear-to-t from-black via-black/60 to-transparent" />
                      <div className="absolute inset-0 bg-linear-to-b from-black/50 via-transparent to-transparent" />

                      <motion.div
                        className={`absolute inset-0 bg-linear-to-r ${current.color_accent || 'from-cyan-500/0 to-emerald-500/0'}`}
                        animate={{
                          opacity: [0.15, 0.25, 0.15],
                        }}
                        transition={{
                          duration: 5,
                          repeat: Infinity,
                        }}
                      />

                      <motion.div
                        className="absolute inset-0 bg-linear-to-r from-transparent via-white/15 to-transparent"
                        animate={{
                          x: ['200%', '-200%'],
                        }}
                        transition={{
                          duration: 5,
                          repeat: Infinity,
                          ease: 'easeInOut',
                        }}
                      />
                    </motion.div>

                    {/* Verified badge */}
                    {current.verified && (
                      <motion.div
                        className="absolute top-6 right-6 z-20 flex items-center gap-2 px-5 py-2.5 rounded-full bg-linear-to-r from-emerald-500/25 to-cyan-500/25 backdrop-blur-xl border border-white/30"
                        animate={{
                          scale: [1, 1.08, 1],
                        }}
                        transition={{
                          duration: 2.5,
                          repeat: Infinity,
                        }}
                      >
                        <Sparkles className="w-4 h-4 text-emerald-300" />
                        <span className="text-xs font-bold text-white">Premium Client</span>
                      </motion.div>
                    )}

                    {/* Industry badge */}
                    {current.industry && (
                      <motion.div
                        className="absolute top-6 left-6 z-20 px-4 py-2 rounded-full bg-white/10 backdrop-blur-md border border-white/20"
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        transition={{ delay: 0.2 }}
                      >
                        <span className="text-xs font-semibold text-white/80">{current.industry}</span>
                      </motion.div>
                    )}

                    {/* Bottom info */}
                    <div className="absolute bottom-0 left-0 right-0 p-8 z-20 bg-linear-to-t from-black via-black/50 to-transparent">
                      <motion.div
                        className="flex items-end justify-between gap-4"
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.2 }}
                      >
                        <div className="flex-1">
                          <h3 className="text-4xl md:text-5xl font-black text-white mb-2 tracking-tight">
                            {current.name}
                          </h3>
                          <p className="text-white/80 text-sm md:text-base font-semibold mb-3">
                            {current.role}
                          </p>

                          {current.duration && (
                            <div className="flex items-center gap-4 text-xs text-white/60">
                              <span className="flex items-center gap-1">
                                <Users className="w-3 h-3" /> {current.duration}
                              </span>
                              {current.year && <span>• {current.year}</span>}
                            </div>
                          )}

                          {current.rating && (
                            <div className="flex items-center gap-2 mt-3">
                              {[...Array(current.rating)].map((_, i) => (
                                <motion.div
                                  key={i}
                                  animate={{ scale: [1, 1.2, 1] }}
                                  transition={{
                                    duration: 2,
                                    repeat: Infinity,
                                    delay: i * 0.1,
                                  }}
                                >
                                  <Star className="w-4 h-4 fill-yellow-400 text-yellow-400" />
                                </motion.div>
                              ))}
                            </div>
                          )}
                        </div>

                        <motion.div
                          className="shrink-0 w-24 h-24 rounded-full border-3 border-white/40 flex flex-col items-center justify-center backdrop-blur-xl bg-white/8 hover:bg-white/15 transition duration-300 relative group/counter"
                          animate={{
                            scale: [1, 1.08, 0.98, 1],
                            borderColor: [
                              'rgba(255,255,255,0.4)',
                              'rgba(6,182,212,0.8)',
                              'rgba(255,255,255,0.4)',
                            ],
                          }}
                          transition={{
                            duration: 3,
                            repeat: Infinity,
                          }}
                          whileHover={{
                            boxShadow: '0 0 40px rgba(6,182,212,0.4)',
                          }}
                        >
                          <span className="text-xl font-black text-white relative">
                            {String(currentIndex + 1).padStart(2, '0')}
                          </span>
                          <span className="text-xs text-white/50 font-bold">
                            /{String(testimonials.length).padStart(2, '0')}
                          </span>
                        </motion.div>
                      </motion.div>
                    </div>
                  </div>
                </motion.div>
              </motion.div>
            </AnimatePresence>

            {/* Content Section */}
            <motion.div
              className="flex flex-col space-y-10"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.8 }}
            >
              {/* Quote */}
              <motion.div
                key={`quote-${currentIndex}`}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -20 }}
                transition={{ duration: 0.6 }}
              >
                <div className="flex gap-6 items-start">
                  <motion.span
                    className="text-8xl md:text-8xl text-white/10 font-serif shrink-0 mt-2"
                    animate={{ scale: [1, 1.15, 1] }}
                    transition={{ duration: 3, repeat: Infinity }}
                  >
                    &quot;
                  </motion.span>
                  <div>
                    <p className="text-sm md:text-base lg:text-2xl font-light text-white leading-relaxed tracking-tight">
                      {current.quote.split(current.quote_accent || '').map((part, idx) => (
                        <span key={idx}>
                          {part}
                          {idx === 0 && current.quote_accent && (
                            <motion.span
                              className={`bg-linear-to-r ${current.color_accent || 'from-cyan-400 to-emerald-400'} bg-clip-text text-transparent font-semibold`}
                              animate={{ opacity: [0.7, 1, 0.7] }}
                              transition={{ duration: 2.5, repeat: Infinity }}
                            >
                              {current.quote_accent}
                            </motion.span>
                          )}
                        </span>
                      ))}
                    </p>
                  </div>
                </div>
              </motion.div>

              {/* Metrics */}
              {current.metrics && <MetricsDisplay metrics={current.metrics} />}

              {/* Divider */}
              <motion.div
                className="h-px bg-linear-to-r from-transparent via-white/20 to-transparent"
                initial={{ scaleX: 0 }}
                animate={{ scaleX: 1 }}
                transition={{ duration: 1.2 }}
              />

              {/* Navigation */}
              <motion.div
                className="flex items-center justify-between gap-6 pt-10 border-t border-white/10"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.4 }}
              >
                <div className="flex items-center gap-3">
                  <motion.button
                    onClick={() => paginate(-1)}
                    className="relative group w-14 h-14 rounded-full border border-white/30 hover:border-white/70 transition duration-300 flex items-center justify-center overflow-hidden"
                    whileHover={{ scale: 1.1 }}
                    whileTap={{ scale: 0.9 }}
                  >
                    <div className="absolute inset-0 bg-linear-to-r from-cyan-500/0 via-cyan-500/20 to-cyan-500/0 opacity-0 group-hover:opacity-100 transition" />
                    <ChevronLeft className="w-5 h-5 text-white/70 group-hover:text-white transition relative z-10" />
                  </motion.button>

                  <motion.button
                    onClick={() => paginate(1)}
                    className="relative group w-14 h-14 rounded-full bg-linear-to-r from-cyan-500 to-emerald-500 transition duration-300 flex items-center justify-center shadow-xl hover:shadow-2xl hover:shadow-cyan-500/60"
                    whileHover={{
                      scale: 1.1,
                      boxShadow: '0 0 40px rgba(6,182,212,0.8)',
                    }}
                    whileTap={{ scale: 0.9 }}
                  >
                    <ChevronRight className="w-5 h-5 text-white font-bold relative z-10" />
                  </motion.button>
                </div>

                <motion.div
                  className="flex items-center gap-3"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                >
                  {testimonials.map((_, idx) => (
                    <motion.button
                      key={idx}
                      onClick={() => {
                        setDirection(idx > currentIndex ? 1 : -1);
                        setCurrentIndex(idx);
                        setIsAutoPlay(false);
                      }}
                      className="group relative h-2 rounded-full transition duration-300"
                      style={{
                        width: idx === currentIndex ? '48px' : '14px',
                        backgroundColor:
                          idx === currentIndex
                            ? 'rgb(255,255,255)'
                            : 'rgba(255,255,255,0.35)',
                      }}
                      whileHover={{ scale: 1.3 }}
                    >
                      {idx === currentIndex && (
                        <motion.div
                          className="absolute inset-0 rounded-full bg-linear-to-r from-cyan-400 to-emerald-400"
                          layoutId="indicator"
                          animate={{
                            boxShadow: [
                              '0 0 20px rgba(6,182,212,0.5)',
                              '0 0 40px rgba(6,182,212,0.8)',
                              '0 0 20px rgba(6,182,212,0.5)',
                            ],
                          }}
                          transition={{ duration: 2, repeat: Infinity }}
                        />
                      )}
                    </motion.button>
                  ))}
                </motion.div>

                <motion.div
                  className="text-sm text-white/60 font-semibold tracking-wider whitespace-nowrap"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                >
                  {String(currentIndex + 1).padStart(2, '0')} /
                  {String(testimonials.length).padStart(2, '0')}
                </motion.div>
              </motion.div>

              {/* Footer */}
              <motion.div
                className="pt-8 border-t border-white/10"
                animate={{ opacity: [0.4, 0.9, 0.4] }}
                transition={{ duration: 6, repeat: Infinity }}
              >
                <p className="text-xs text-white/40 uppercase tracking-[3px] font-semibold flex items-center gap-2">
                  <motion.div animate={{ rotate: 360 }} transition={{ duration: 3, repeat: Infinity }}>
                    <ArrowRight className="w-3 h-3" />
                  </motion.div>
                  Trusted by Fortune 500 Companies • Proven Track Record
                </p>
              </motion.div>
            </motion.div>
          </div>

          {/* Bottom accent */}
          <motion.div
            className="mt-24 h-px bg-linear-to-r from-transparent via-white/20 to-transparent"
            initial={{ scaleX: 0 }}
            whileInView={{ scaleX: 1 }}
            transition={{ duration: 1.5 }}
            viewport={{ once: true }}
          />
        </div>
      </motion.div>
    </div>
  );
}