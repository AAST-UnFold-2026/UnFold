'use client';

import { useState, useEffect, useMemo } from 'react';
import Image from 'next/image';
import { motion, AnimatePresence } from 'framer-motion';
import { ChevronLeft, ChevronRight, Star, Zap, TrendingUp, Users, Sparkles, ArrowRight } from '@/lib/icons';
import { tokens } from '@/lib/design-tokens';

const EASE = tokens.motion.easing.default;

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

const buildUnsplashImage = (photoId: string, width: number, height: number) =>
  `https://images.unsplash.com/${photoId}?auto=format&fit=crop&w=${width}&h=${height}&q=70`;

const testimonials: Testimonial[] = [
  {
    id: 1,
    name: 'Mostafa A.',
    role: 'CS Student',
    company: 'Unfold',
    avatar: buildUnsplashImage('photo-1507003211169-0a1dd7228f2d', 240, 240),
    quote:
      'I shipped my first production Go ticket on UnFold and had 3 interview requests within 48 hours. The feedback from the Google engineers on my PR was worth more than a semester of classes.',
    quote_accent: '3 interview requests within 48 hours',
    image: buildUnsplashImage('photo-1507003211169-0a1dd7228f2d', 720, 900),
    miniImages: [],
    metrics: {
      satisfaction: 98,
      engagement: 142,
      growth: 210,
      revenue: 0,
    },
    color_accent: 'from-violet-500 to-accent',
    color_secondary: 'from-violet-400 to-accent',
    verified: true,
    rating: 5,
    testimonial_type: 'client',
    year: 2024,
    duration: '6 months',
    industry: 'Engineering',
  },
  {
    id: 2,
    name: 'Farah H.',
    role: 'Frontend Dev',
    company: 'Unfold',
    avatar: buildUnsplashImage('photo-1494790108377-be9c29b29330', 240, 240),
    quote:
      'UnFold is the only platform that actually proves you can ship. My verified record of work at Vercel and Linear got me a Senior offer before I even graduated.',
    quote_accent: 'Senior offer before I even graduated',
    image: buildUnsplashImage('photo-1494790108377-be9c29b29330', 720, 900),
    miniImages: [],
    metrics: {
      satisfaction: 97,
      engagement: 158,
      growth: 275,
      revenue: 0,
    },
    color_accent: 'from-violet-500 to-accent',
    color_secondary: 'from-violet-400 to-accent',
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
    role: 'Backend Student',
    company: 'Unfold',
    avatar: buildUnsplashImage('photo-1500648767791-00dcc994a43e', 240, 240),
    quote:
      'The transition from tutorial hell to production environments was instant. I learned how to handle scale, security, and clean code by working on tickets that actually mattered.',
    quote_accent: 'tickets that actually mattered',
    image: buildUnsplashImage('photo-1500648767791-00dcc994a43e', 720, 900),
    miniImages: [],
    metrics: {
      satisfaction: 96,
      engagement: 165,
      growth: 289,
      revenue: 0,
    },
    color_accent: 'from-violet-500 to-accent',
    color_secondary: 'from-violet-400 to-accent',
    verified: true,
    rating: 5,
    testimonial_type: 'client',
    year: 2024,
    duration: '10 months',
    industry: 'Backend',
  },
  {
    id: 4,
    name: 'Rana S.',
    role: 'Team Lead',
    company: 'Unfold',
    avatar: buildUnsplashImage('photo-1438761681033-6461ffad8d80', 240, 240),
    quote:
      'We stopped looking at resumes. Now we just look at UnFold profiles. It de-risks our hiring process by showing exactly what a candidate can ship in a real environment.',
    quote_accent: 'de-risks our hiring process',
    image: buildUnsplashImage('photo-1438761681033-6461ffad8d80', 720, 900),
    miniImages: [],
    metrics: {
      satisfaction: 99,
      engagement: 187,
      growth: 340,
      revenue: 0,
    },
    color_accent: 'from-violet-500 to-accent',
    color_secondary: 'from-violet-400 to-accent',
    verified: true,
    rating: 5,
    testimonial_type: 'partner',
    year: 2024,
    duration: '12 months',
    industry: 'Engineering',
  },
];

// Advanced metrics display with animations
const MetricsDisplay = ({ metrics }: { metrics: TestimonialMetrics }) => {
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  const metricsData = [
    {
      label: 'Performance',
      value: metrics.satisfaction,
      icon: Star,
      color: 'text-zinc-500',
      gradient: 'from-accent to-accent/60',
    },
    {
      label: 'Throughput',
      value: metrics.engagement,
      icon: TrendingUp,
      color: 'text-accent',
      gradient: 'from-accent to-accent/80',
    },
    {
      label: 'Rank',
      value: metrics.growth,
      icon: Zap,
      color: 'text-zinc-400',
      gradient: 'from-accent to-accent/40',
    },
  ];

  if (!mounted) {
    return (
      <div className="grid grid-cols-3 gap-4 my-8 h-[100px]" />
    );
  }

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
            <div
              className="absolute -inset-1.5 rounded-xl opacity-0 group-hover:opacity-100 transition duration-500"
              style={{ background: 'linear-gradient(135deg, rgba(255,255,255,0.1), rgba(255,255,255,0.04))' }}
            />

            <div className="relative p-4 bg-black/40 backdrop-blur-xl border border-white/10 rounded-lg group-hover:border-white/30 transition duration-300">
              <motion.div
                className="flex items-center justify-between mb-2"
                whileHover={{ scale: 1.05 }}
              >
                <Icon className={`w-5 h-5 ${metric.color}`} />
                <span
                  className={`text-2xl font-black bg-linear-to-r ${metric.gradient} bg-clip-text text-transparent`}
                >
                  {metric.value}%
                </span>
              </motion.div>

              <div className="w-full h-1.5 bg-white/10 rounded-full overflow-hidden">
                <motion.div
                  className={`h-full bg-linear-to-r ${metric.gradient}`}
                  initial={{ width: 0 }}
                  animate={{ width: `${metric.value}%` }}
                  transition={{ duration: 1.5, ease: 'easeOut' }}
                />
              </div>

              <div className="text-xs text-zinc-400 mt-2 font-medium">{metric.label}</div>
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
  for (let i = 0; i < 18; i++) {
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

// Lightweight static background
const StableBackground = () => {
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  const particles = useMemo(() => generateStableParticles(), []);

  if (!mounted) return null;

  return (
    <>
      {/* Starfield Background */}
      <div className="absolute inset-0">
        {particles.map((particle) => (
          <div
            key={`star-${particle.id}`}
            className="absolute rounded-full bg-white"
            style={{
              width: `${particle.size}px`,
              height: `${particle.size}px`,
              left: `${particle.x}%`,
              top: `${particle.y}%`,
              opacity: 0.5,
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
          color: 'from-violet-500/20',
          secondary: 'to-transparent',
        },
        {
          x: 32,
          y: 0,
          size: 72,
          duration: 20,
          delay: 4,
          color: 'from-accent/10',
          secondary: 'to-transparent',
        }
      ].map((blob, i) => (
        <div
          key={`blob-${i}`}
          className={`absolute rounded-full blur-[120px] bg-linear-to-br ${blob.color} ${blob.secondary}`}
          style={{
            width: `${blob.size * 4}px`,
            height: `${blob.size * 4}px`,
            right: `${blob.x}%`,
            top: `${blob.y}%`,
            opacity: 0.15,
          }}
        />
      ))}

      {/* Static radial glow */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          background: 'radial-gradient(circle at 50% 32%, rgba(139, 92, 246, 0.12) 0%, rgba(139, 92, 246, 0.06) 24%, transparent 48%)',
        }}
      />

      {/* Performance Circles - STABLE */}
      <div
        className="absolute -top-40 -right-40 w-96 h-96 rounded-full border border-white/5"
        style={{ opacity: 0.2 }}
      />

      <div
        className="absolute -top-24 -right-24 w-72 h-72 rounded-full border border-white/3"
        style={{ opacity: 0.15 }}
      />
    </>
  );
};

export default function Testimonials() {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [direction, setDirection] = useState(0);
  const [isAutoPlay, setIsAutoPlay] = useState(true);

  const current = testimonials[currentIndex];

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
    <div className="relative w-full min-h-screen overflow-hidden bg-marketing-bg">
      {/* Premium Divider */}
      <div className="absolute top-0 inset-x-0 h-px bg-linear-to-r from-transparent via-white/10 to-transparent z-20" />
      <StableBackground />

      {/* Main Content */}
      <motion.div
        className="relative z-10 flex items-center justify-center min-h-screen px-4 md:px-8 py-10"
      >
        <div className="w-full max-w-7xl">
          {/* Section Header */}
          <div className="flex flex-col items-center text-center space-y-6 mb-20">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8, ease: EASE }}
              className="inline-flex items-center gap-2.5 px-4 py-2 rounded-full bg-white/[0.03] border border-white/[0.08]"
            >
              <Sparkles size={14} className="text-accent" />
              <span className="text-[10px] font-black uppercase tracking-[0.4em] text-zinc-500">
                Testimonials
              </span>
            </motion.div>

            <motion.h2
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8, delay: 0.1, ease: EASE }}
              className="text-5xl md:text-7xl lg:text-8xl font-black font-display text-white leading-[0.9] tracking-[-0.03em]"
            >
              Exceptional <br />
              <span className="text-zinc-500">Results.</span>
            </motion.h2>

            <motion.p
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8, delay: 0.2, ease: EASE }}
              className="text-zinc-400 font-medium text-lg md:text-xl max-w-2xl leading-relaxed"
            >
              Real transformations. Measurable impact. Proven excellence across industries.
            </motion.p>
          </div>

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
                  <div className="absolute -inset-3 bg-gradient-to-r from-violet-500/30 via-purple-500/20 to-violet-500/30 rounded-3xl blur-3xl opacity-0 group-hover:opacity-100 transition duration-700" />

                  {/* Animated gradient border */}
                  <div
                    className="absolute -inset-1 rounded-3xl opacity-0 group-hover:opacity-100 transition duration-700"
                    style={{ background: 'linear-gradient(135deg, rgba(139, 92, 246, 0.35), rgba(139, 92, 246, 0.28), rgba(16, 185, 129, 0.35))' }}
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
                        quality={68}
                        sizes="(max-width: 768px) 92vw, (max-width: 1280px) 44vw, 640px"
                        className="object-cover"
                      />

                      <div className="absolute inset-0 bg-linear-to-t from-black via-black/60 to-transparent" />
                      <div className="absolute inset-0 bg-linear-to-b from-black/50 via-transparent to-transparent" />

                      <div
                        className={`absolute inset-0 bg-gradient-to-r ${current.color_accent || 'from-violet-500/0 to-emerald-500/0'}`}
                        style={{ opacity: 0.18 }}
                      />
                    </motion.div>

                    {/* Verified badge */}
                    {current.verified && (
                      <div
                        className="absolute top-6 right-6 z-20 flex items-center gap-2 px-5 py-2.5 rounded-full bg-gradient-to-r from-emerald-500/25 to-violet-500/25 backdrop-blur-xl border border-white/30"
                      >
                        <Sparkles className="w-4 h-4 text-emerald-300" />
                        <span className="text-xs font-bold text-white">Premium Client</span>
                      </div>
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
                          <h3 className="text-4xl md:text-5xl font-black font-display text-white mb-2 tracking-tight">
                            {current.name}
                          </h3>
                          <p className="text-white/80 text-sm md:text-base font-semibold mb-3">
                            {current.role}
                          </p>

                          {current.duration && (
                            <div className="flex items-center gap-4 text-xs text-zinc-400">
                              <span className="flex items-center gap-1">
                                <Users className="w-3 h-3" /> {current.duration}
                              </span>
                              {current.year && <span>• {current.year}</span>}
                            </div>
                          )}

                          {current.rating && (
                            <div className="flex items-center gap-2 mt-3">
                              {[...Array(current.rating)].map((_, i) => (
                                <div key={i}>
                                  <Star className="w-4 h-4 fill-yellow-400 text-yellow-400" />
                                </div>
                              ))}
                            </div>
                          )}
                        </div>

                        <motion.div
                          className="shrink-0 w-24 h-24 rounded-full border-3 border-white/40 flex flex-col items-center justify-center backdrop-blur-xl bg-white/8 hover:bg-white/15 transition duration-300 relative group/counter"
                          whileHover={{
                            boxShadow: '0 0 40px rgba(139,92,246,0.4)',
                            borderColor: 'rgba(139,92,246,0.8)',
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
                  <span className="text-8xl md:text-8xl text-white/10 font-serif shrink-0 mt-2">
                    &quot;
                  </span>
                  <div>
                    <p className="text-sm md:text-base lg:text-2xl font-light text-white leading-relaxed tracking-tight">
                      {current.quote.split(current.quote_accent || '').map((part, idx) => (
                        <span key={idx}>
                          {part}
                          {idx === 0 && current.quote_accent && (
                            <span className={`bg-gradient-to-r ${current.color_accent || 'from-violet-400 to-emerald-400'} bg-clip-text text-transparent font-semibold`}>
                              {current.quote_accent}
                            </span>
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
                    <div className="absolute inset-0 bg-gradient-to-r from-violet-500/0 via-violet-500/20 to-violet-500/0 opacity-0 group-hover:opacity-100 transition" />
                    <ChevronLeft className="w-5 h-5 text-white/70 group-hover:text-white transition relative z-10" />
                  </motion.button>

                  <motion.button
                    onClick={() => paginate(1)}
                    className="relative group w-14 h-14 rounded-full bg-gradient-to-r from-violet-500 to-purple-500 transition duration-300 flex items-center justify-center shadow-xl hover:shadow-2xl hover:shadow-violet-500/60"
                    whileHover={{
                      scale: 1.1,
                      boxShadow: '0 0 40px rgba(139,92,246,0.8)',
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
                          className="absolute inset-0 rounded-full bg-gradient-to-r from-violet-400 to-purple-400"
                          layoutId="indicator"
                          style={{ boxShadow: '0 0 24px rgba(139,92,246,0.45)' }}
                        />
                      )}
                    </motion.button>
                  ))}
                </motion.div>

                <motion.div
                  className="text-sm text-zinc-500 font-semibold tracking-[0.4em] whitespace-nowrap"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                >
                  {String(currentIndex + 1).padStart(2, '0')} /
                  {String(testimonials.length).padStart(2, '0')}
                </motion.div>
              </motion.div>

              {/* Footer */}
              <div
                className="pt-8 border-t border-white/10"
              >
                <p className="text-xs text-zinc-500 uppercase tracking-[3px] font-semibold flex items-center gap-2">
                  <span>
                    <ArrowRight className="w-3 h-3" />
                  </span>
                  Trusted by Fortune 500 Companies • Proven Track Record
                </p>
              </div>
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