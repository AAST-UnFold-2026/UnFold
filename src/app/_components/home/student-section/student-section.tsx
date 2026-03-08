'use client';

import React, { useRef, useMemo } from 'react';
import { motion } from 'framer-motion';
import { Globe, Award, ArrowRight } from 'lucide-react';
import Image from 'next/image';
import TaskCarousel from './task-carousel';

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
  const particles = useMemo(() => generateStableParticles(), []);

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

      {/* Multi-layer grid */}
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

      {/* Blob System */}
      {[
        {
          x: -32,
          y: 0,
          size: 96,
          duration: 8.3,
          delay: 0,
          color: 'from-cyan-500',
          secondary: 'to-blue-500',
        },
        {
          x: 0,
          y: -24,
          size: 80,
          duration: 10,
          delay: 2,
          color: 'from-purple-500',
          secondary: 'to-pink-500',
        },
        {
          x: 32,
          y: 0,
          size: 72,
          duration: 6.7,
          delay: 4,
          color: 'from-emerald-500',
          secondary: 'to-teal-500',
        },
        {
          x: 0,
          y: 32,
          size: 88,
          duration: 9.3,
          delay: 1,
          color: 'from-orange-500',
          secondary: 'to-red-500',
        },
      ].map((blob, i) => (
        <div
          key={`blob-${i}`}
          className={`absolute rounded-full blur-3xl bg-linear-to-br ${blob.color} ${blob.secondary}`}
          style={{
            width: `${blob.size * 4}px`,
            height: `${blob.size * 4}px`,
            right: `${blob.x}%`,
            top: `${blob.y}%`,
            opacity: 0.12,
          }}
        />
      ))}

      {/* Static radial glow */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          background: 'radial-gradient(circle at 50% 30%, rgba(6, 182, 212, 0.12) 0%, rgba(139, 92, 246, 0.06) 25%, transparent 48%)',
        }}
      />

      {/* Performance Circles */}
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

interface Project {
  id: number;
  title: string;
  description: string;
  image: string;
  tags: string[];
  award1: {
    title: string;
    date: string;
  };
  award2: {
    title: string;
    date: string;
  };
}

const projects: Project[] = [
  {
    id: 1,
    title: 'Real Task Marketplace',
    description: 'Platform connecting students with real projects',
    image: 'https://images.unsplash.com/photo-1552664730-d307ca884978?w=1392&h=860&fit=crop',
    tags: ['Web Design', 'Full Stack'],
    award1: {
      title: 'Featured Project',
      date: 'September 2024',
    },
    award2: {
      title: 'Best Platform',
      date: 'August 2024',
    },
  },
  {
    id: 2,
    title: 'Portfolio Builder',
    description: 'Create professional portfolios with ease',
    image: 'https://images.unsplash.com/photo-1517694712202-14dd9538aa97?w=1391&h=860&fit=crop',
    tags: ['UI/UX Design', 'Development'],
    award1: {
      title: 'UI Excellence',
      date: 'July 2024',
    },
    award2: {
      title: 'Design Award',
      date: 'June 2024',
    },
  },
  {
    id: 3,
    title: 'Mentorship Network',
    description: '1-on-1 guidance from industry experts',
    image: 'https://images.unsplash.com/photo-1552664730-d307ca884978?w=1392&h=860&fit=crop',
    tags: ['Community', 'Education'],
    award1: {
      title: 'Best Community',
      date: 'May 2024',
    },
    award2: {
      title: 'Innovation Award',
      date: 'April 2024',
    },
  },
];

export default function StudentsSection() {
  const sectionRef = useRef<HTMLElement>(null);

  return (
    <div className="relative w-full overflow-hidden bg-black">
      <StableBackground />

      {/* SECTION 1: TITLE HEADER */}
      <section 
        ref={sectionRef}
        className="relative z-10 w-full py-4"
      >
        {/* Header Content */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="w-full flex flex-col items-center justify-center px-4 text-center max-w-5xl mx-auto"
        >
          {/* Badge */}
          <div
            className="inline-flex items-center gap-3 mb-8 px-5 py-3 rounded-full border border-white/20 bg-white/5 backdrop-blur-xl"
            initial={{ opacity: 0, y: 20 }}
          >
            <Globe className="w-5 h-5 text-cyan-400" />
            <span className="text-xs md:text-sm tracking-[2px] text-white/70 uppercase font-semibold">
              For Students
            </span>
            <Award className="w-5 h-5 text-emerald-400" />
          </div>

          {/* Title */}
          <motion.div
            className="relative w-full"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2, duration: 0.8 }}
            viewport={{ once: true }}
          >
            <h2 className="text-5xl md:text-7xl lg:text-8xl font-black text-white mb-6 tracking-tighter leading-tight">
              <span className="bg-linear-to-r from-cyan-400 via-white to-emerald-400 bg-clip-text text-transparent">
                Gain Real Experience
              </span>
            </h2>
          </motion.div>

          {/* Decorative line */}
          <motion.div
            initial={{ scaleX: 0 }}
            whileInView={{ scaleX: 1 }}
            transition={{ delay: 0.6, duration: 0.8 }}
            viewport={{ once: true }}
            className="h-px bg-linear-to-r from-transparent via-white/20 to-transparent mt-6 w-full max-w-2xl"
          />
        </motion.div>
      </section>

      {/* SECTION 2: PROJECT CARDS */}
      <div className="relative z-10 w-full py-0 px-6 md:px-8 lg:px-12">
        {/* Projects Grid */}
        <div className="w-full max-w-full">
          <div className="space-y-0">
            {projects.map((project, index) => {
              const scales = [0.98, 0.98, 0.98];
              const scale = scales[index] || 0.9;

              return (
                <motion.div
                  key={project.id}
                  initial={{ opacity: 0, y: 80, filter: 'blur(10px)' }}
                  whileInView={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
                  transition={{ 
                    delay: index * 0.25, 
                    duration: 1.2,
                    ease: [0.16, 1, 0.3, 1] // cubic bezier for smooth easing
                  }}
                  viewport={{ once: true, margin: '-150px' }}
                  style={{ scale, originY: 0 }}
                  className="w-full"
                >
                  <a href="#" className="group block w-full rounded-[56px] overflow-hidden cursor-pointer">
                    <div className="relative bg-linear-to-br from-white/35 to-white/8 rounded-[56px] overflow-hidden border border-white/50 backdrop-blur-3xl shadow-2xl hover:border-white/70 hover:from-white/45 hover:to-white/15 transition-all duration-400">
                      {index === 0 ? (
                        <div className="relative w-full min-h-117.5 overflow-hidden sm:min-h-140 lg:min-h-175">
                          <TaskCarousel variant="embedded" />
                          <div className="pointer-events-none absolute inset-0 bg-linear-to-t from-slate-950/55 via-slate-950/10 to-transparent" />
                        </div>
                      ) : (
                        <div className="relative w-full min-h-117.5 overflow-hidden sm:min-h-140 lg:min-h-175">
                          <Image
                            src={project.image}
                            alt={project.title}
                            fill
                            quality={64}
                            sizes="(max-width: 768px) 92vw, 1200px"
                            className="object-cover group-hover:scale-105 transition-transform duration-500"
                          />
                          <div className="absolute inset-0 bg-linear-to-t from-black/40 via-transparent to-transparent" />

                          {/* Top Section - Tags and Awards */}
                          <div className="absolute inset-0 flex flex-col justify-between p-8">
                            <div className="flex gap-3 self-start">
                              {project.tags.map((tag, idx) => (
                                <div
                                  key={idx}
                                  className="px-4 py-2 rounded-full bg-white/10 backdrop-blur-xl border border-white/20 text-white text-sm font-medium"
                                >
                                  {tag}
                                </div>
                              ))}
                            </div>

                            <div className="flex flex-col gap-4 self-end">
                              {[project.award1, project.award2].map((award, idx) => (
                                <div key={idx} className="flex items-center gap-3">
                                  <div className="w-12 h-12 rounded-lg bg-white/10 backdrop-blur-xl border border-white/20 flex items-center justify-center shrink-0">
                                    <svg width="24" height="24" viewBox="0 0 24 24" fill="white" opacity="0.7">
                                      <circle cx="12" cy="12" r="10" fill="none" stroke="white" strokeWidth="1.5" />
                                    </svg>
                                  </div>
                                  <div>
                                    <p className="text-white text-xs font-semibold leading-tight">{award.title}</p>
                                    <p className="text-white/50 text-xs">{award.date}</p>
                                  </div>
                                </div>
                              ))}
                            </div>
                          </div>
                        </div>
                      )}

                      <div
                        className={`pointer-events-none absolute inset-x-5 z-20 md:inset-x-8 ${
                          index === 0 ? 'bottom-8 sm:bottom-10 lg:bottom-14' : 'bottom-14 sm:bottom-20 lg:bottom-24'
                        }`}
                      >
                        <div className="max-w-4xl">
                          <p className="mb-3 text-sm font-medium tracking-[0.18em] text-white/62 uppercase md:text-base">
                            {project.description}
                          </p>

                          <h2 className="text-3xl font-black leading-none md:text-5xl lg:text-6xl">
                            <span className="bg-linear-to-r from-white via-slate-100 to-slate-300 bg-clip-text text-transparent drop-shadow-[0_10px_30px_rgba(0,0,0,0.4)]">
                              {project.title}
                            </span>
                          </h2>
                        </div>

                        <div className="mt-5 flex items-center justify-between gap-4">
                          <div className="flex flex-wrap gap-2">
                            {project.tags.map((tag, idx) => (
                              <div
                                key={idx}
                                className="rounded-full border border-white/16 bg-white/8 px-3 py-1.5 text-[11px] font-medium uppercase tracking-[0.16em] text-white/85 backdrop-blur-xl md:text-xs"
                              >
                                {tag}
                              </div>
                            ))}
                          </div>

                          <div className="flex h-11 w-11 items-center justify-center rounded-full border border-white/20 bg-white/10 text-white/90 shadow-[0_12px_30px_rgba(0,0,0,0.25)] backdrop-blur-xl transition-transform duration-300 group-hover:translate-x-1 group-hover:-translate-y-1">
                            <ArrowRight size={18} />
                          </div>
                        </div>
                      </div>
                    </div>
                  </a>
                </motion.div>
              );
            })}
          </div>
        </div>

        {/* View All Projects Button */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3, duration: 0.6 }}
          viewport={{ once: true }}
          className="flex justify-center mt-12"
        >
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className="px-8 py-4 rounded-full bg-linear-to-b from-white to-gray-300 text-black font-bold text-lg flex items-center gap-3 hover:shadow-xl hover:shadow-white/30 transition-shadow"
          >
            View All Projects
            <ArrowRight size={20} />
          </motion.button>
        </motion.div>
      </div>
    </div>
  );
}