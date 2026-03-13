'use client';

import React, { useRef, useState, useCallback, useMemo } from 'react';
import { motion } from 'framer-motion';
import Image from 'next/image';
import helmetImage from '@/assets/person3.jpeg';
import MazenImage from '@/assets/person1.jpeg';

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
          background: 'radial-gradient(circle at 52% 36%, rgba(6, 182, 212, 0.14) 0%, rgba(139, 92, 246, 0.07) 25%, transparent 48%)',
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

export default function UnfoldHero() {
  const containerRef = useRef<HTMLDivElement>(null);
  const [mousePos, setMousePos] = useState({ x: 400, y: 300 });
  const [isHovering, setIsHovering] = useState(false);

  const handleMouseMove = useCallback((e: React.MouseEvent<HTMLDivElement>) => {
    if (!containerRef.current) return;
    const rect = containerRef.current.getBoundingClientRect();
    setMousePos({ x: e.clientX - rect.left, y: e.clientY - rect.top });
  }, []);

  const handleMouseEnter = useCallback(() => {
    setIsHovering(true);
  }, []);

  const handleMouseLeave = useCallback(() => {
    setIsHovering(false);
  }, []);

  const width = 500;
  const height = 680;
  const baseRevealRadius = 150;

  const revealX = isHovering ? (mousePos.x / width) * 100 : 50;
  const revealY = isHovering ? (mousePos.y / height) * 100 : 42;

  return (
    <div
      className="w-full min-h-screen bg-black flex flex-col items-center justify-center overflow-hidden relative"
    >
      {/* ══════════════ ADVANCED BACKGROUND ══════════════ */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <StableBackground />
      </div>

      {/* ══════════════ THREE-COLUMN LAYOUT ══════════════ */}
      <div
        className="relative z-10 w-full max-w-350 mx-auto flex items-center justify-center gap-12 xl:gap-20 px-8"
      >
        {/* ── LEFT TEXT PANEL ── */}
        <motion.div
          className="flex flex-col items-end text-right gap-8 flex-1 min-w-0"
          initial={{ opacity: 0, x: -50 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.9, delay: 0.2, ease: [0.23, 1, 0.32, 1] }}
        >
          <motion.p
            className="text-sm font-semibold tracking-widest uppercase"
            style={{ color: '#C79FFF' }}
            whileHover={{ scale: 1.05 }}
          >
            ✦ Career Platform
          </motion.p>

          <div className="space-y-4">
            <h1
              className="text-4xl xl:text-5xl 2xl:text-[56px] font-black leading-[1.1] tracking-tight"
              style={{ color: '#C79FFF' }}
            >
              <span className="block">Unfold Your</span>
              <span
                className="block"
                style={{
                  background: 'linear-gradient(135deg,#C79FFF 0%,#842DFF 55%,#a855f7 100%)',
                  WebkitBackgroundClip: 'text',
                  WebkitTextFillColor: 'transparent',
                  backgroundClip: 'text',
                }}
              >
                Career
              </span>
            </h1>
            <p className="text-white/80 text-base xl:text-lg font-semibold leading-relaxed max-w-65 ml-auto">
              Real‑world micro‑internships guided by expert mentors — built for students ready to grow.
            </p>
          </div>

          <div className="flex flex-col gap-5">
            {[
              { value: '380+', label: 'Companies' },
              { value: '210+', label: 'Mentors' },
            ].map((item, i) => (
              <motion.div
                key={item.label}
                className="flex flex-col items-end gap-0.5"
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.6, delay: 0.5 + i * 0.12 }}
              >
                <span className="text-3xl font-black text-white leading-none">{item.value}</span>
                <span
                  className="text-[10px] font-semibold tracking-widest uppercase"
                  style={{ color: 'rgba(199,159,255,0.5)' }}
                >
                  {item.label}
                </span>
              </motion.div>
            ))}
          </div>

          <motion.div
            className="w-16 h-px ml-auto"
            style={{ background: 'linear-gradient(to left,rgba(132,45,255,0.7),transparent)' }}
            initial={{ scaleX: 0, originX: 1 }}
            animate={{ scaleX: 1 }}
            transition={{ duration: 0.9, delay: 0.75 }}
          />
        </motion.div>

        {/* ── CENTER: BORDERLESS FLOATING WAVE REVEAL ── */}
        <div
          ref={containerRef}
          className="relative shrink-0"
          style={{
            width: `${width}px`,
            height: `${height}px`,
            cursor: isHovering ? 'none' : 'default',
            background: 'transparent',
            border: 'none',
            borderRadius: 0,
          }}
          onMouseMove={handleMouseMove}
          onMouseEnter={handleMouseEnter}
          onMouseLeave={handleMouseLeave}
        >
          {/* BASE — Student PNG floating on hero bg */}
          <div
            className="absolute inset-0"
            style={{ transform: isHovering ? 'scale(1.02)' : 'scale(1)', transition: 'transform 0.6s ease-out' }}
          >
            <Image
              src={MazenImage}
              alt="Student"
              fill
              className="object-contain object-bottom"
              quality={72}
              sizes="(max-width: 768px) 78vw, (max-width: 1280px) 420px, 500px"
              priority
              fetchPriority="high"
            />
          </div>

          {isHovering && (
            <>
              <motion.div
                className="absolute inset-0"
                style={{
                  mask: `radial-gradient(circle ${baseRevealRadius}px at ${revealX}% ${revealY}%, rgba(0,0,0,1) 0%, rgba(0,0,0,0.9) 70%, rgba(0,0,0,0) 100%)`,
                  WebkitMask: `radial-gradient(circle ${baseRevealRadius}px at ${revealX}% ${revealY}%, rgba(0,0,0,1) 0%, rgba(0,0,0,0.9) 70%, rgba(0,0,0,0) 100%)`,
                }}
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ duration: 0.25, ease: 'easeOut' }}
              >
                <Image
                  src={helmetImage}
                  alt="Professional"
                  fill
                  className="object-contain object-bottom"
                  quality={68}
                  sizes="(max-width: 768px) 78vw, (max-width: 1280px) 420px, 500px"
                />
              </motion.div>

              <motion.div
                className="absolute inset-0"
                style={{
                  mask: `radial-gradient(circle ${baseRevealRadius * 1.65}px at ${revealX}% ${revealY}%, rgba(0,0,0,0.7) 0%, rgba(0,0,0,0.2) 70%, rgba(0,0,0,0) 100%)`,
                  WebkitMask: `radial-gradient(circle ${baseRevealRadius * 1.65}px at ${revealX}% ${revealY}%, rgba(0,0,0,0.7) 0%, rgba(0,0,0,0.2) 70%, rgba(0,0,0,0) 100%)`,
                }}
                initial={{ opacity: 0 }}
                animate={{ opacity: 0.75 }}
                transition={{ duration: 0.35, ease: 'easeOut' }}
              >
                <Image
                  src={helmetImage}
                  alt="Professional Wave"
                  fill
                  className="object-contain object-bottom"
                  quality={68}
                  sizes="(max-width: 768px) 78vw, (max-width: 1280px) 420px, 500px"
                />
              </motion.div>

              <div
                className="absolute pointer-events-none"
                style={{
                  width: `${baseRevealRadius * 2.2}px`,
                  height: `${baseRevealRadius * 2.2}px`,
                  left: `${revealX}%`,
                  top: `${revealY}%`,
                  transform: 'translate(-50%,-50%)',
                  background: 'radial-gradient(circle, rgba(132,204,22,0.32) 0%, rgba(132,204,22,0.08) 45%, transparent 100%)',
                  filter: 'blur(32px)',
                  zIndex: 10,
                }}
              />
            </>
          )}
        </div>

        {/* ── RIGHT TEXT PANEL ── */}
        <motion.div
          className="flex flex-col items-start text-left gap-8 flex-1 min-w-0"
          initial={{ opacity: 0, x: 50 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.9, delay: 0.25, ease: [0.23, 1, 0.32, 1] }}
        >
          <motion.p
            className="text-white/40 text-sm font-semibold tracking-[0.18em] uppercase"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.6, delay: 0.5 }}
          >
            with real‑world experience
          </motion.p>

          <p className="text-white/75 text-base xl:text-lg font-semibold leading-relaxed max-w-65">
            Unfold connects university students with real companies — micro‑internships guided by mentors, designed to prepare you for the professional world.
          </p>

          {/* CTA */}
          <motion.button
            className="flex items-center gap-3 font-bold text-white text-lg px-10 py-5 rounded-[30px] cursor-pointer border-0 outline-none"
            style={{ background: '#842DFF', boxShadow: '0 8px 32px rgba(132,45,255,0.4)' }}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.55 }}
            whileHover={{ scale: 1.03, boxShadow: '0 16px 48px rgba(132,45,255,0.65)' }}
            whileTap={{ scale: 0.97 }}
          >
            Get Started
            <span>
              →
            </span>
          </motion.button>

          <div className="flex flex-col gap-5">
            {[
              { value: '2,400+', label: 'Students' },
              { value: '94%', label: 'Hired Rate' },
            ].map((item, i) => (
              <motion.div
                key={item.label}
                className="flex flex-col items-start gap-0.5"
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.6, delay: 0.6 + i * 0.12 }}
              >
                <span className="text-3xl font-black text-white leading-none">{item.value}</span>
                <span
                  className="text-[10px] font-semibold tracking-widest uppercase"
                  style={{ color: 'rgba(199,159,255,0.5)' }}
                >
                  {item.label}
                </span>
              </motion.div>
            ))}
          </div>

          <motion.div
            className="w-16 h-px"
            style={{ background: 'linear-gradient(to right,rgba(132,45,255,0.7),transparent)' }}
            initial={{ scaleX: 0, originX: 0 }}
            animate={{ scaleX: 1 }}
            transition={{ duration: 0.9, delay: 0.8 }}
          />
        </motion.div>
      </div>

      {/* ══════════════ BOTTOM STATUS ══════════════ */}
      <motion.div
        className="relative z-10 text-center mt-8 w-full"
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.6, duration: 0.6 }}
      >
        <p
          className="text-slate-400 font-medium text-xs tracking-widest uppercase mb-4"
        >
          {isHovering ? '✓ Wave Expanding' : '→ Hover to reveal'}
        </p>

        <div className="grid grid-cols-4 gap-4 max-w-xl mx-auto">
          {[
            { label: 'Wave 1', value: '0.4s Fast' },
            { label: 'Wave 2', value: '0.6s Medium' },
            { label: 'Wave 3', value: '0.8s Slow' },
            { label: 'Effect', value: 'Ripple' },
          ].map((stat, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.7 + index * 0.1, duration: 0.5 }}
            >
              <p className="text-slate-600 text-xs uppercase tracking-widest mb-1">{stat.label}</p>
              <p className="text-white/50 font-semibold text-xs">{stat.value}</p>
            </motion.div>
          ))}
        </div>
      </motion.div>
    </div>
  );
}