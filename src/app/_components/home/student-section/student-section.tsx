'use client';

import React, { useMemo, useRef } from 'react';
import { motion } from 'framer-motion';
import { Award, ArrowRight, Globe } from 'lucide-react';
import Image from 'next/image';
import TaskCarousel from './task-carousel';

const generateStableParticles = () => {
  const particles = [];
  for (let i = 0; i < 18; i++) {
    particles.push({
      id: i,
      x: Math.random() * 100,
      y: Math.random() * 100,
      size: Math.random() * 2 + 0.5,
      color: 'rgba(255,255,255,0.5)',
    });
  }
  return particles;
};

const StableBackground = () => {
  const particles = useMemo(() => generateStableParticles(), []);

  return (
    <>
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

      <div className="absolute inset-0 opacity-[0.02]">
        <svg className="h-full w-full" xmlns="http://www.w3.org/2000/svg">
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

      {[
        { x: -32, y: 0, size: 96, color: 'from-cyan-500', secondary: 'to-blue-500' },
        { x: 0, y: -24, size: 80, color: 'from-purple-500', secondary: 'to-pink-500' },
        { x: 32, y: 0, size: 72, color: 'from-emerald-500', secondary: 'to-teal-500' },
        { x: 0, y: 32, size: 88, color: 'from-orange-500', secondary: 'to-red-500' },
      ].map((blob, i) => (
        <div
          key={`blob-${i}`}
          className={`absolute rounded-full bg-linear-to-br blur-3xl ${blob.color} ${blob.secondary}`}
          style={{
            width: `${blob.size * 4}px`,
            height: `${blob.size * 4}px`,
            right: `${blob.x}%`,
            top: `${blob.y}%`,
            opacity: 0.12,
          }}
        />
      ))}

      <div
        className="pointer-events-none absolute inset-0"
        style={{
          background: 'radial-gradient(circle at 50% 30%, rgba(6, 182, 212, 0.12) 0%, rgba(139, 92, 246, 0.06) 25%, transparent 48%)',
        }}
      />

      <div className="absolute -top-40 -right-40 h-96 w-96 rounded-full border border-white/5" style={{ opacity: 0.2 }} />
      <div className="absolute -top-24 -right-24 h-72 w-72 rounded-full border border-white/3" style={{ opacity: 0.15 }} />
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

      <section ref={sectionRef} className="relative z-10 w-full py-4">
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="mx-auto flex w-full max-w-5xl flex-col items-center justify-center px-4 text-center"
        >
          <motion.div
            className="mb-8 inline-flex items-center gap-3 rounded-full border border-white/20 bg-white/5 px-5 py-3 backdrop-blur-xl"
            initial={{ opacity: 0, y: 20 }}
          >
            <Globe className="h-5 w-5 text-cyan-400" />
            <span className="text-xs font-semibold uppercase tracking-[2px] text-white/70 md:text-sm">
              For Students
            </span>
            <Award className="h-5 w-5 text-emerald-400" />
          </motion.div>

          <motion.div
            className="relative w-full"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2, duration: 0.8 }}
            viewport={{ once: true }}
          >
            <h2 className="mb-6 text-5xl font-black leading-tight tracking-tighter text-white md:text-7xl lg:text-8xl">
              <span className="bg-linear-to-r from-cyan-400 via-white to-emerald-400 bg-clip-text text-transparent">
                Gain Real Experience
              </span>
            </h2>
          </motion.div>

          <motion.div
            initial={{ scaleX: 0 }}
            whileInView={{ scaleX: 1 }}
            transition={{ delay: 0.6, duration: 0.8 }}
            viewport={{ once: true }}
            className="mt-6 h-px w-full max-w-2xl bg-linear-to-r from-transparent via-white/20 to-transparent"
          />
        </motion.div>
      </section>

      <div className="relative z-10 w-full px-6 py-0 md:px-8 lg:px-12">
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
                    ease: [0.16, 1, 0.3, 1],
                  }}
                  viewport={{ once: true, margin: '-150px' }}
                  style={{ scale, originY: 0 }}
                  className="w-full"
                >
                  {index === 0 ? (
                    <div className="group block w-full overflow-hidden rounded-[56px]">
                      <div className="relative overflow-hidden rounded-[56px] border border-white/50 bg-linear-to-br from-white/35 to-white/8 backdrop-blur-3xl shadow-2xl transition-all duration-400 hover:border-white/70 hover:from-white/45 hover:to-white/15">
                        <div className="relative w-full min-h-117.5 overflow-hidden sm:min-h-140 lg:min-h-175">
                          <TaskCarousel variant="embedded" />
                          <div className="pointer-events-none absolute inset-0 bg-linear-to-t from-slate-950/55 via-slate-950/10 to-transparent" />
                        </div>

                        <div className="pointer-events-none absolute inset-x-5 bottom-8 z-20 md:inset-x-8 sm:bottom-10 lg:bottom-14">
                          <div className="max-w-4xl">
                            <p className="mb-3 text-sm font-medium uppercase tracking-[0.18em] text-white/62 md:text-base">
                              {project.description}
                            </p>

                            <h2 className="text-3xl font-black leading-none md:text-5xl lg:text-6xl">
                              <span className="bg-linear-to-r from-white via-slate-100 to-slate-300 bg-clip-text text-transparent drop-shadow-[0_10px_30px_rgba(0,0,0,0.4)]">
                                {project.title}
                              </span>
                            </h2>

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
                      </div>
                    </div>
                  ) : (
                    <a href="#" className="group block w-full cursor-pointer overflow-hidden rounded-[56px]">
                      <div className="relative overflow-hidden rounded-[56px] border border-white/50 bg-linear-to-br from-white/35 to-white/8 backdrop-blur-3xl shadow-2xl transition-all duration-400 hover:border-white/70 hover:from-white/45 hover:to-white/15">
                        <div className="relative w-full min-h-117.5 overflow-hidden sm:min-h-140 lg:min-h-175">
                          <Image
                            src={project.image}
                            alt={project.title}
                            fill
                            quality={64}
                            sizes="(max-width: 768px) 92vw, 1200px"
                            className="object-cover transition-transform duration-500 group-hover:scale-105"
                          />
                          <div className="absolute inset-0 bg-linear-to-t from-black/40 via-transparent to-transparent" />

                          <div className="absolute inset-0 flex flex-col justify-between p-8">
                            <div className="flex gap-3 self-start">
                              {project.tags.map((tag, idx) => (
                                <div
                                  key={idx}
                                  className="rounded-full border border-white/20 bg-white/10 px-4 py-2 text-sm font-medium text-white backdrop-blur-xl"
                                >
                                  {tag}
                                </div>
                              ))}
                            </div>

                            <div className="flex flex-col gap-4 self-end">
                              {[project.award1, project.award2].map((award, idx) => (
                                <div key={idx} className="flex items-center gap-3">
                                  <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-lg border border-white/20 bg-white/10 backdrop-blur-xl">
                                    <svg width="24" height="24" viewBox="0 0 24 24" fill="white" opacity="0.7">
                                      <circle cx="12" cy="12" r="10" fill="none" stroke="white" strokeWidth="1.5" />
                                    </svg>
                                  </div>
                                  <div>
                                    <p className="text-xs font-semibold leading-tight text-white">{award.title}</p>
                                    <p className="text-xs text-white/50">{award.date}</p>
                                  </div>
                                </div>
                              ))}
                            </div>
                          </div>
                        </div>

                        <div className="pointer-events-none absolute inset-x-5 bottom-14 z-20 md:inset-x-8 sm:bottom-20 lg:bottom-24">
                          <div className="max-w-4xl">
                            <p className="mb-3 text-sm font-medium uppercase tracking-[0.18em] text-white/62 md:text-base">
                              {project.description}
                            </p>

                            <h2 className="text-3xl font-black leading-none md:text-5xl lg:text-6xl">
                              <span className="bg-linear-to-r from-white via-slate-100 to-slate-300 bg-clip-text text-transparent drop-shadow-[0_10px_30px_rgba(0,0,0,0.4)]">
                                {project.title}
                              </span>
                            </h2>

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
                      </div>
                    </a>
                  )}
                </motion.div>
              );
            })}
          </div>
        </div>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3, duration: 0.6 }}
          viewport={{ once: true }}
          className="mt-12 flex justify-center"
        >
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className="flex items-center gap-3 rounded-full bg-linear-to-b from-white to-gray-300 px-8 py-4 text-lg font-bold text-black transition-shadow hover:shadow-xl hover:shadow-white/30"
          >
            View All Projects
            <ArrowRight size={20} />
          </motion.button>
        </motion.div>
      </div>
    </div>
  );
}