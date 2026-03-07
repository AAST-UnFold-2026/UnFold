'use client';

import { motion, useInView } from 'framer-motion';
import { useRef, useEffect, useState } from 'react';

const stats = [
  { value: 5000,  suffix: '+',  label: 'Active Students'   },
  { value: 500,   suffix: '+',  label: 'Partner Companies' },
  { value: 12000, suffix: '+',  label: 'Tasks Completed'   },
  { value: 85,    suffix: '%',  label: 'Success Rate'      },
];

// ── Animated number counter ───────────────────────────────────────────────────
function Counter({ target, suffix, inView }: { target: number; suffix: string; inView: boolean }) {
  const [display, setDisplay] = useState(0);

  useEffect(() => {
    if (!inView) return;
    const duration = 2000;
    const start    = performance.now();

    const tick = (now: number) => {
      const progress = Math.min((now - start) / duration, 1);
      const eased    = 1 - Math.pow(1 - progress, 4); // ease-out-quart
      setDisplay(Math.floor(target * eased));
      if (progress < 1) requestAnimationFrame(tick);
      else setDisplay(target);
    };

    requestAnimationFrame(tick);
  }, [inView, target]);

  const formatted = display >= 1000 ? display.toLocaleString() : display;
  return <>{formatted}{suffix}</>;
}

// ── Vertical divider ──────────────────────────────────────────────────────────
function Divider({ delay }: { delay: number }) {
  return (
    <motion.div
      className="flex-shrink-0 self-center"
      style={{ width: '1px', height: '90px', background: 'rgba(255,255,255,0.22)' }}
      initial={{ scaleY: 0, opacity: 0 }}
      whileInView={{ scaleY: 1, opacity: 1 }}
      viewport={{ once: true }}
      transition={{ duration: 0.7, delay, ease: [0.23, 1, 0.32, 1] }}
    />
  );
}

// ── Particle dot (stable, pre-generated) ──────────────────────────────────────
const PARTICLES = Array.from({ length: 18 }, (_, i) => ({
  left:     `${(i * 5.8) % 100}%`,
  delay:    i * 0.38,
  size:     2 + (i % 3) * 1.5,
  duration: 4 + (i % 4),
}));

function Particle({ left, delay, size, duration }: typeof PARTICLES[number]) {
  return (
    <motion.div
      className="absolute rounded-full pointer-events-none"
      style={{ width: size, height: size, left, bottom: -6, background: 'rgba(255,255,255,0.25)' }}
      animate={{ y: [0, -390], opacity: [0, 0.9, 0], scale: [0.4, 1, 0.2] }}
      transition={{ duration, repeat: Infinity, delay, ease: 'easeOut', repeatDelay: 0.5 }}
    />
  );
}

// ── Main export ───────────────────────────────────────────────────────────────
export default function StatsSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const inView     = useInView(sectionRef, { once: true, margin: '-80px' });

  return (
    <motion.section
      ref={sectionRef}
      className="w-full relative overflow-hidden"
      style={{ height: '378px', background: '#842DFF' }}
      initial={{ opacity: 0 }}
      whileInView={{ opacity: 1 }}
      viewport={{ once: true }}
      transition={{ duration: 0.6 }}
    >
      {/* Grid texture */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          backgroundImage:
            'linear-gradient(rgba(255,255,255,0.07) 1px, transparent 1px),' +
            'linear-gradient(90deg, rgba(255,255,255,0.07) 1px, transparent 1px)',
          backgroundSize: '40px 40px',
        }}
      />

      {/* Shimmer sweep on enter */}
      <motion.div
        className="absolute inset-0 pointer-events-none"
        style={{ background: 'linear-gradient(105deg, transparent 25%, rgba(255,255,255,0.1) 50%, transparent 75%)' }}
        initial={{ x: '-100%' }}
        animate={inView ? { x: '220%' } : {}}
        transition={{ duration: 1.3, delay: 0.25, ease: 'easeInOut' }}
      />

      {/* Top highlight line */}
      <motion.div
        className="absolute top-0 left-0 right-0 h-[2px] pointer-events-none"
        style={{ background: 'linear-gradient(90deg, transparent, rgba(255,255,255,0.7), transparent)' }}
        initial={{ scaleX: 0 }}
        animate={inView ? { scaleX: 1 } : {}}
        transition={{ duration: 1.1, delay: 0.2 }}
      />

      {/* Bottom highlight line */}
      <motion.div
        className="absolute bottom-0 left-0 right-0 h-[1px] pointer-events-none"
        style={{ background: 'linear-gradient(90deg, transparent, rgba(255,255,255,0.35), transparent)' }}
        initial={{ scaleX: 0 }}
        animate={inView ? { scaleX: 1 } : {}}
        transition={{ duration: 1.1, delay: 0.35 }}
      />

      {/* Left ambient orb */}
      <motion.div
        className="absolute rounded-full blur-[140px] pointer-events-none"
        style={{ width: 500, height: 500, top: '-60%', left: '-8%', background: 'rgba(255,255,255,0.13)' }}
        animate={{ scale: [1, 1.3, 1], opacity: [0.5, 0.9, 0.5] }}
        transition={{ duration: 9, repeat: Infinity, ease: 'easeInOut' }}
      />

      {/* Right ambient orb */}
      <motion.div
        className="absolute rounded-full blur-[110px] pointer-events-none"
        style={{ width: 380, height: 380, bottom: '-50%', right: '5%', background: 'rgba(255,255,255,0.09)' }}
        animate={{ scale: [1.2, 1, 1.2], opacity: [0.4, 0.75, 0.4] }}
        transition={{ duration: 11, repeat: Infinity, ease: 'easeInOut', delay: 3 }}
      />

      {/* Floating particles */}
      {PARTICLES.map((p, i) => <Particle key={i} {...p} />)}

      {/* ── Stats row ── */}
      <div className="absolute inset-0 flex items-center justify-center px-6">
        <div
          className="flex flex-row items-center justify-center w-full"
          style={{ maxWidth: '1493px', gap: '0px' }}
        >
          {stats.map(({ value, suffix, label }, i) => (
            <>
              <motion.div
                key={label}
                className="flex flex-col items-center flex-1"
                style={{ gap: '10px' }}
                initial={{ opacity: 0, y: 36, scale: 0.88 }}
                whileInView={{ opacity: 1, y: 0, scale: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.75, delay: i * 0.14, ease: [0.23, 1, 0.32, 1] }}
              >
                {/* Glow halo behind number */}
                <div className="relative flex flex-col items-center" style={{ gap: '10px' }}>
                  <motion.div
                    className="absolute rounded-full blur-[50px] pointer-events-none -z-10"
                    style={{ width: 140, height: 70, background: 'rgba(255,255,255,0.25)', top: '10px', left: '50%', transform: 'translateX(-50%)' }}
                    animate={{ scale: [1, 1.4, 1], opacity: [0.45, 0.9, 0.45] }}
                    transition={{ duration: 3.5, repeat: Infinity, ease: 'easeInOut', delay: i * 0.5 }}
                  />

                  {/* Counting number */}
                  <motion.span
                    className="text-center text-white tabular-nums"
                    style={{
                      fontFamily: 'Inter, sans-serif',
                      fontWeight: 700,
                      fontSize: 'clamp(32px, 3.8vw, 64px)',
                      lineHeight: '77px',
                      whiteSpace: 'nowrap',
                      textShadow: '0 2px 30px rgba(255,255,255,0.35)',
                    }}
                    whileHover={{ scale: 1.07, textShadow: '0 2px 50px rgba(255,255,255,0.65)' }}
                    transition={{ duration: 0.2 }}
                  >
                    <Counter target={value} suffix={suffix} inView={inView} />
                  </motion.span>

                  {/* Label */}
                  <motion.span
                    style={{
                      fontFamily: 'Inter, sans-serif',
                      fontWeight: 600,
                      fontSize: 'clamp(14px, 1.9vw, 32px)',
                      lineHeight: '39px',
                      color: 'rgba(255,255,255,0.82)',
                      whiteSpace: 'nowrap',
                      letterSpacing: '0.01em',
                    }}
                    initial={{ opacity: 0, y: 8 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: i * 0.14 + 0.4, duration: 0.5 }}
                  >
                    {label}
                  </motion.span>
                </div>
              </motion.div>

              {/* Divider — not after last item */}
              {i < stats.length - 1 && (
                <Divider key={`div-${i}`} delay={i * 0.14 + 0.25} />
              )}
            </>
          ))}
        </div>
      </div>
    </motion.section>
  );
}