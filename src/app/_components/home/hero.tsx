'use client';

import React, { useRef, useState, useCallback, useMemo } from 'react';
import { motion } from 'framer-motion';
import Image from 'next/image';
import helmetImage from '@/assets/person3.jpeg';
import MazenImage from '@/assets/person1.jpeg';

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

      {/* Mouse Tracking Radial Gradient */}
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

export default function UnfoldHero() {
  const containerRef = useRef<HTMLDivElement>(null);
  const bgContainerRef = useRef<HTMLDivElement>(null);
  const [mousePos, setMousePos] = useState({ x: 400, y: 300 });
  const [bgMousePos, setBgMousePos] = useState({ x: 50, y: 50 });
  const [isHovering, setIsHovering] = useState(false);
  const hideTimeoutRef = useRef<NodeJS.Timeout | null>(null);

  const handleMouseMove = useCallback((e: React.MouseEvent<HTMLDivElement>) => {
    if (!containerRef.current) return;
    const rect = containerRef.current.getBoundingClientRect();
    setMousePos({ x: e.clientX - rect.left, y: e.clientY - rect.top });
  }, []);

  const handleBgMouseMove = useCallback((e: React.MouseEvent<HTMLDivElement>) => {
    if (!bgContainerRef.current) return;
    const rect = bgContainerRef.current.getBoundingClientRect();
    setBgMousePos({
      x: ((e.clientX - rect.left) / rect.width) * 100,
      y: ((e.clientY - rect.top) / rect.height) * 100,
    });
  }, []);

  const handleMouseEnter = useCallback(() => {
    setIsHovering(true);
    if (hideTimeoutRef.current) {
      clearTimeout(hideTimeoutRef.current);
      hideTimeoutRef.current = null;
    }
  }, []);

  const handleMouseLeave = useCallback(() => {
    setIsHovering(false);
    hideTimeoutRef.current = setTimeout(() => {}, 1500);
  }, []);

  const width = 500;
  const height = 680;
  const baseRevealRadius = 150;

  const revealPercentX = (mousePos.x / width) * 100;
  const revealPercentY = (mousePos.y / height) * 100;

  return (
    <div
      ref={bgContainerRef}
      onMouseMove={handleBgMouseMove}
      className="w-full min-h-screen bg-black flex flex-col items-center justify-center overflow-hidden relative"
    >
      {/* ══════════════ ADVANCED BACKGROUND ══════════════ */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <StableBackground mousePosition={bgMousePos} />
      </div>

      {/* ══════════════ THREE-COLUMN LAYOUT ══════════════ */}
      <motion.div
        className="relative z-10 w-full max-w-[1400px] mx-auto flex items-center justify-center gap-12 xl:gap-20 px-8"
        initial={{ opacity: 0, y: 40 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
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
            <p className="text-white/80 text-base xl:text-lg font-semibold leading-relaxed max-w-[260px] ml-auto">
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
        <motion.div
          ref={containerRef}
          className="relative flex-shrink-0"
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
          initial={{ opacity: 0, scale: 0.92, y: 20 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          transition={{ delay: 0.35, duration: 0.9, ease: [0.23, 1, 0.32, 1] }}
        >
          {/* BASE — Student PNG floating on hero bg */}
          <motion.div
            className="absolute inset-0"
            animate={{ scale: isHovering ? 1.02 : 1 }}
            transition={{ duration: 0.6, ease: 'easeOut' }}
          >
            <Image
              src={MazenImage}
              alt="Student"
              fill
              className="object-contain object-bottom"
              sizes="500px"
              priority
            />
          </motion.div>

          {/* WAVE 1 — tight / fastest */}
          <motion.div
            className="absolute inset-0"
            style={{
              mask: isHovering
                ? `radial-gradient(circle ${baseRevealRadius}px at ${revealPercentX}% ${revealPercentY}%, rgba(0,0,0,1) 0%, rgba(0,0,0,0.9) 70%, rgba(0,0,0,0) 100%)`
                : `radial-gradient(circle 0px at ${revealPercentX}% ${revealPercentY}%, rgba(0,0,0,0) 0%, rgba(0,0,0,0) 100%)`,
              WebkitMask: isHovering
                ? `radial-gradient(circle ${baseRevealRadius}px at ${revealPercentX}% ${revealPercentY}%, rgba(0,0,0,1) 0%, rgba(0,0,0,0.9) 70%, rgba(0,0,0,0) 100%)`
                : `radial-gradient(circle 0px at ${revealPercentX}% ${revealPercentY}%, rgba(0,0,0,0) 0%, rgba(0,0,0,0) 100%)`,
            }}
            animate={{ opacity: isHovering ? 1 : 0 }}
            transition={{ duration: 0.4, ease: 'easeOut' }}
          >
            <Image
              src={helmetImage}
              alt="Professional"
              fill
              className="object-contain object-bottom"
              sizes="500px"
              priority
            />
          </motion.div>

          {/* WAVE 2 — medium */}
          <motion.div
            className="absolute inset-0"
            style={{
              mask: isHovering
                ? `radial-gradient(circle ${baseRevealRadius * 1.5}px at ${revealPercentX}% ${revealPercentY}%, rgba(0,0,0,0.7) 0%, rgba(0,0,0,0.3) 70%, rgba(0,0,0,0) 100%)`
                : `radial-gradient(circle 0px at ${revealPercentX}% ${revealPercentY}%, rgba(0,0,0,0) 0%, rgba(0,0,0,0) 100%)`,
              WebkitMask: isHovering
                ? `radial-gradient(circle ${baseRevealRadius * 1.5}px at ${revealPercentX}% ${revealPercentY}%, rgba(0,0,0,0.7) 0%, rgba(0,0,0,0.3) 70%, rgba(0,0,0,0) 100%)`
                : `radial-gradient(circle 0px at ${revealPercentX}% ${revealPercentY}%, rgba(0,0,0,0) 0%, rgba(0,0,0,0) 100%)`,
            }}
            animate={{ opacity: isHovering ? 0.9 : 0 }}
            transition={{ duration: 0.6, ease: 'easeOut' }}
          >
            <Image
              src={helmetImage}
              alt="Professional Wave 2"
              fill
              className="object-contain object-bottom"
              sizes="500px"
              priority
            />
          </motion.div>

          {/* WAVE 3 — wide / slowest */}
          <motion.div
            className="absolute inset-0"
            style={{
              mask: isHovering
                ? `radial-gradient(circle ${baseRevealRadius * 2.2}px at ${revealPercentX}% ${revealPercentY}%, rgba(0,0,0,0.5) 0%, rgba(0,0,0,0.1) 70%, rgba(0,0,0,0) 100%)`
                : `radial-gradient(circle 0px at ${revealPercentX}% ${revealPercentY}%, rgba(0,0,0,0) 0%, rgba(0,0,0,0) 100%)`,
              WebkitMask: isHovering
                ? `radial-gradient(circle ${baseRevealRadius * 2.2}px at ${revealPercentX}% ${revealPercentY}%, rgba(0,0,0,0.5) 0%, rgba(0,0,0,0.1) 70%, rgba(0,0,0,0) 100%)`
                : `radial-gradient(circle 0px at ${revealPercentX}% ${revealPercentY}%, rgba(0,0,0,0) 0%, rgba(0,0,0,0) 100%)`,
            }}
            animate={{ opacity: isHovering ? 0.8 : 0 }}
            transition={{ duration: 0.8, ease: 'easeOut' }}
          >
            <Image
              src={helmetImage}
              alt="Professional Wave 3"
              fill
              className="object-contain object-bottom"
              sizes="500px"
              priority
            />
          </motion.div>

          {/* GLOW — follows cursor */}
          <motion.div
            className="absolute pointer-events-none"
            style={{
              width: `${baseRevealRadius * 2.5}px`,
              height: `${baseRevealRadius * 2.5}px`,
              left: `${revealPercentX}%`,
              top: `${revealPercentY}%`,
              transform: 'translate(-50%,-50%)',
              background: `radial-gradient(circle, rgba(132,204,22,0.45) 0%, rgba(132,204,22,0.12) 40%, transparent 100%)`,
              filter: 'blur(40px)',
              zIndex: 10,
            }}
            animate={{ opacity: isHovering ? 1 : 0, scale: isHovering ? [1, 1.1, 1] : 1 }}
            transition={{ opacity: { duration: 0.4 }, scale: { duration: 2.5, repeat: Infinity, ease: 'easeInOut' } }}
          />

          {/* BRIGHTNESS BOOST */}
          <motion.div
            className="absolute inset-0 pointer-events-none"
            style={{
              background: isHovering
                ? `radial-gradient(circle ${baseRevealRadius}px at ${revealPercentX}% ${revealPercentY}%, rgba(255,255,255,0.1) 0%, rgba(255,255,255,0.02) 50%, transparent 100%)`
                : 'transparent',
              zIndex: 11,
            }}
            animate={{ opacity: isHovering ? 1 : 0 }}
            transition={{ duration: 0.5 }}
          />

          {/* CUSTOM CURSOR */}
          <motion.div
            className="absolute pointer-events-none z-50"
            style={{ left: `${revealPercentX}%`, top: `${revealPercentY}%`, transform: 'translate(-50%,-50%)' }}
            animate={{ opacity: isHovering ? 1 : 0, scale: isHovering ? 1 : 0.5 }}
            transition={{ duration: 0.3, ease: 'easeOut' }}
          >
            <motion.div
              className="absolute border border-white/35 rounded-full"
              style={{ width: '34px', height: '34px', left: '-17px', top: '-17px' }}
              animate={{ scale: [1, 1.08, 1] }}
              transition={{ duration: 2.8, repeat: Infinity, ease: 'easeInOut' }}
            />
            <motion.div
              className="absolute border border-white/20 rounded-full"
              style={{ width: '22px', height: '22px', left: '-11px', top: '-11px' }}
              animate={{ scale: [1.08, 1, 1.08] }}
              transition={{ duration: 3.2, repeat: Infinity, ease: 'easeInOut', delay: 0.4 }}
            />
            <motion.div
              className="absolute w-1 h-1 bg-white/70 rounded-full"
              style={{ left: '-2px', top: '-2px' }}
              animate={{ scale: [1, 1.15, 1], opacity: [0.6, 0.9, 0.6] }}
              transition={{ duration: 2, repeat: Infinity, ease: 'easeInOut' }}
            />
          </motion.div>

          {/* SCAN LINES */}
          <motion.div
            className="absolute inset-0 pointer-events-none"
            style={{
              backgroundImage: `repeating-linear-gradient(0deg,rgba(132,204,22,0.015) 0px,rgba(132,204,22,0.015) 1px,transparent 1px,transparent 2px)`,
              zIndex: 12,
            }}
            animate={{ y: [0, 4] }}
            transition={{ duration: 4, repeat: Infinity, ease: 'linear' }}
          />
        </motion.div>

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

          <p className="text-white/75 text-base xl:text-lg font-semibold leading-relaxed max-w-[260px]">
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
            <motion.span
              animate={{ x: [0, 5, 0] }}
              transition={{ duration: 1.6, repeat: Infinity, ease: 'easeInOut' }}
            >
              →
            </motion.span>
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
      </motion.div>

      {/* ══════════════ BOTTOM STATUS ══════════════ */}
      <motion.div
        className="relative z-10 text-center mt-8 w-full"
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.6, duration: 0.6 }}
      >
        <motion.p
          className="text-slate-400 font-medium text-xs tracking-widest uppercase mb-4"
          animate={{ opacity: isHovering ? 1 : 0.6 }}
          transition={{ duration: 0.5 }}
        >
          {isHovering ? '✓ Wave Expanding' : '→ Hover to reveal'}
        </motion.p>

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