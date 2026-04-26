'use client';

import { useRef, useState, useEffect, type ReactNode } from 'react';
import Link from 'next/link';
import { motion, useInView, useReducedMotion } from 'framer-motion';
import { tokens } from '@/lib/design-tokens';
import { Button } from '@/components/ui/button';

const EASE = [0.16, 1, 0.3, 1] as const;

const TIMING = {
  EDITORIAL: 0,
  CARD: 0.2,
  SCAN: 0.6,
  HEADER: 0.9,
  SUMMARY_START: 1.4,
  SUMMARY_L2: 1.9,
  SUMMARY_VERIFY: 2.2,
  EXP_START: 2.6,
  EXP_E1_L2: 3.0,
  EXP_E1_TAGS: 3.2,
  EXP_E2_START: 3.4,
  EXP_E2_COMPLETE: 3.9,
  EXP_E3_START: 4.2,
  EXP_E3_COMPLETE: 4.7,
  EXP_VERIFY: 5.0,
  SKILLS_START: 5.2,
  SKILLS_VERIFY: 5.9,
  TOP_CO_LABEL: 6.1,
  TYPING_LINE: 6.3,
  LOGOS: 6.7,
  CO_GLOW: 7.3,
  ATS_RESULT: 7.4,
};

// Canonical app-light accent (matches tokens.colors.accent.appLight = #7C22FF, rgb 124,34,255).
// The card simulates an app-light surface, so all violets inside the SVG must use this accent.
const ACCENT = 'var(--accent-light)';
const ACCENT_RGB = '124, 34, 255';
const SUCCESS = 'var(--success)';
const SUCCESS_DEEP = '#047857';
const SUCCESS_TINT_BG = '#ECFDF5';
const SUCCESS_TINT_BORDER = '#A7F3D0';
const TEXT_PRIMARY_INK = '#0D0D12';
const TEXT_BODY_INK = '#3F3F46';
const TEXT_MUTED_INK = '#52525B';
const TEXT_SUBTLE_INK = '#A1A1AA';
const HAIRLINE = 'rgba(0, 0, 0, 0.07)';
const CARD_BG = '#F9F9FB';
const CARD_BORDER = 'rgba(0, 0, 0, 0.09)';

const COMPANY_LOGOS: { name: string; bo: string; icon: ReactNode }[] = [
  {
    name: 'Google',
    bo: 'rgba(66,133,244,0.25)',
    icon: (
      <g transform="translate(11, 11) scale(0.75)">
        <path d="M23.745 12.27c0-.79-.07-1.54-.19-2.27h-11.3v4.51h6.47c-.29 1.48-1.14 2.73-2.4 3.58v3h3.86c2.26-2.08 3.56-5.17 3.56-8.82z" fill="#4285F4" />
        <path d="M12.255 24c3.24 0 5.95-1.08 7.93-2.91l-3.86-3c-1.08.72-2.45 1.16-4.07 1.16-3.13 0-5.78-2.11-6.73-4.96h-3.98v3.09C3.515 21.3 7.615 24 12.255 24z" fill="#34A853" />
        <path d="M5.525 14.29c-.25-.72-.38-1.49-.38-2.29s.14-1.57.38-2.29V6.62h-3.98a11.86 11.86 0 000 10.76l3.98-3.09z" fill="#FBBC05" />
        <path d="M12.255 4.75c1.77 0 3.35.61 4.6 1.8l3.42-3.42C18.205 1.19 15.495 0 12.255 0c-4.64 0-8.74 2.7-10.71 6.62l3.98 3.09c.95-2.85 3.6-4.96 6.73-4.96z" fill="#EA4335" />
      </g>
    ),
  },
  {
    name: 'Notion',
    bo: 'rgba(0,0,0,0.12)',
    icon: (
      <g transform="translate(12, 12) scale(0.667)">
        <path d="M4.459 4.208c.746.606 1.026.56 2.428.466l13.215-.793c.28 0 .047-.28-.046-.326L17.86 1.968c-.42-.326-.981-.7-2.055-.607L3.01 2.295c-.466.046-.56.28-.374.466zm.793 3.08v13.904c0 .747.373 1.027 1.214.98l14.523-.84c.841-.046.935-.56.935-1.167V6.354c0-.606-.233-.933-.748-.887l-15.177.887c-.56.047-.747.327-.747.933zm14.337.745c.093.42 0 .84-.42.888l-.7.14v10.264c-.608.327-1.168.514-1.635.514-.748 0-.935-.234-1.495-.933l-4.577-7.186v6.952L12.21 19s0 .84-1.168.84l-3.222.186c-.093-.186 0-.653.327-.746l.84-.233V9.854L7.822 9.76c-.094-.42.14-1.026.793-1.073l3.456-.233 4.764 7.279v-6.44l-1.215-.14c-.093-.514.28-.887.747-.933zM1.936 1.035l13.31-.98c1.634-.14 2.055-.047 3.082.7l4.249 2.986c.7.513.934.653.934 1.213v16.378c0 1.026-.373 1.634-1.68 1.726l-15.458.934c-.98.047-1.448-.093-1.962-.747l-3.129-4.06c-.56-.747-.793-1.306-.793-1.96V2.667c0-.839.374-1.54 1.447-1.632z" fill="#000000" />
      </g>
    ),
  },
  {
    name: 'Anthropic',
    bo: 'rgba(212,162,122,0.25)',
    icon: (
      <text x="20" y="28" textAnchor="middle" fontFamily="Georgia, serif" fontSize="20" fontWeight="700" fill="#92400E">A</text>
    ),
  },
  {
    name: 'Apple',
    bo: 'rgba(0,0,0,0.18)',
    icon: (
      <g transform="translate(11, 9) scale(0.85)">
        <path d="M17.05 20.28c-.98.95-2.05.8-3.08.35-1.09-.46-2.09-.48-3.24 0-1.44.62-2.2.44-3.06-.35C2.79 15.25 3.51 7.59 9.05 7.31c1.35.07 2.29.74 3.08.8 1.18-.24 2.31-.93 3.57-.84 1.51.12 2.65.72 3.4 1.8-3.12 1.87-2.38 5.98.48 7.13-.57 1.5-1.31 2.99-2.54 4.09zM12.03 7.25c-.15-2.23 1.66-4.07 3.74-4.25.29 2.58-2.34 4.5-3.74 4.25z" fill="#0D0D12" />
      </g>
    ),
  },
  {
    name: 'Linear',
    bo: 'rgba(94,106,210,0.30)',
    icon: (
      <g transform="translate(11, 11)" stroke="#5E6AD2" strokeWidth="2" strokeLinecap="round" fill="none">
        <path d="M0 14.5 L14.5 0" />
        <path d="M3 17.5 L17.5 3" />
        <path d="M9 18 L18 9" />
        <path d="M14 18 L18 14" />
      </g>
    ),
  },
];

export default function GithubAtsSection() {
  const containerRef = useRef<HTMLElement>(null);
  const isInView = useInView(containerRef, { once: true, amount: 0.15 });
  const shouldReduceMotion = useReducedMotion();
  const [replayKey, setReplayKey] = useState(0);

  return (
    <section
      ref={containerRef}
      className="relative py-16 overflow-hidden bg-marketing-bg"
    >
      {/* Premium Divider */}
      <div className="absolute top-0 inset-x-0 h-px bg-linear-to-r from-transparent via-white/10 to-transparent" />
      <div className="max-w-7xl mx-auto px-6 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-[45%_55%] gap-12 lg:gap-16 items-center">

          {/* Editorial Column */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.8, ease: EASE, delay: TIMING.EDITORIAL }}
            className="flex flex-col items-start gap-8"
          >
            {/* Overline badge */}
            <div className="inline-flex items-center gap-2.5 px-4 py-2 rounded-full bg-white/[0.03] border border-white/[0.08]">
              <svg width="16" height="16" viewBox="0 0 16 16" fill="none" style={{ color: tokens.colors.accent.DEFAULT }}>
                <path d="M 8 2 L 14 5 L 14 11 C 14 14 8 17 8 17 C 8 17 2 14 2 11 L 2 5 Z" stroke="currentColor" strokeWidth="1.5" fill="none" />
              </svg>
              <span
                className="text-[10px] font-black uppercase tracking-[0.4em]"
                style={{ color: tokens.colors.marketing.text.secondary }}
              >
                YOUR AUTOMATIC ATS CV
              </span>
            </div>

            {/* Headline — h2 token (clamp 2.5–5rem, weight 900, leading 0.95, tracking -0.03em) */}
            <h2
              className="font-display font-black text-[clamp(2.5rem,6vw,5rem)] leading-[0.9] tracking-[-0.03em] max-w-md"
              style={{ color: tokens.colors.marketing.text.primary }}
            >
              Watch your CV write itself.
            </h2>

            {/* Lead paragraph — body-lg token (1.25rem / 1.65) */}
            <p
              className="text-xl leading-relaxed max-w-xl font-body"
              style={{ color: tokens.colors.marketing.text.secondary }}
            >
              UnFold reads your GitHub, LinkedIn, and existing CV. Then writes a verified, ATS-optimized profile in real time — while you watch.
            </p>

            {/* Proof points — body / list */}
            <ul className="flex flex-col gap-3 mt-2">
              {[
                'Every line verified against production history',
                'Every keyword mapped to high-intent roles',
                'Cleared for top-tier ATS bars instantly',
                'One document. Trusted globally.',
              ].map((text) => (
                <li key={text} className="flex items-center gap-4">
                  <svg width="20" height="20" viewBox="0 0 20 20" fill="none" className="shrink-0" aria-hidden="true">
                    <path
                      d="M 3 10 L 7 14 L 14 6"
                      stroke={SUCCESS}
                      strokeWidth="2.5"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                  </svg>
                  <span
                    className="text-base font-medium"
                    style={{ color: tokens.colors.marketing.text.primary }}
                  >
                    {text}
                  </span>
                </li>
              ))}
            </ul>

            {/* CTAs — Button primitive with marketing-pill overrides */}
            <div className="flex flex-wrap items-center gap-4 mt-6">
              <Link href="/student/profile/ats" className="contents">
                <Button
                  className="h-14 px-8 rounded-full bg-white text-black font-black uppercase tracking-widest text-sm hover:bg-white shadow-[0_8px_24px_rgba(255,255,255,0.10)] hover:shadow-[0_8px_32px_rgba(255,255,255,0.18)]"
                >
                  Watch yours generate
                </Button>
              </Link>
              <Button
                variant="ghost"
                onClick={() => setReplayKey((k) => k + 1)}
                className="h-14 px-8 rounded-full border border-white/20 text-white font-black uppercase tracking-widest text-sm hover:bg-white/5 hover:border-white/40 hover:text-white"
              >
                Replay generation
              </Button>
            </div>
          </motion.div>

          {/* Visual Column */}
          <motion.div
            initial={{ opacity: 0, y: 28, scale: 0.97 }}
            animate={isInView ? { opacity: 1, y: 0, scale: 1 } : {}}
            transition={{ duration: 0.8, delay: TIMING.CARD, ease: EASE }}
            className="relative flex items-center justify-center lg:justify-end w-full"
          >
            <div className="w-full max-w-[480px] lg:max-w-none flex justify-center">
              <OutputCardSVG key={replayKey} isInView={isInView} shouldReduceMotion={!!shouldReduceMotion} />
            </div>
          </motion.div>

        </div>
      </div>
    </section>
  );
}

/**
 * Character-by-character reveal for SVG text.
 */
function TypedLine({
  text,
  x,
  y,
  delay,
  fontSize,
  fontWeight,
  fill,
  textAnchor = 'start',
  isInView,
  className = '',
}: {
  text: string;
  x: number;
  y: number;
  delay: number;
  fontSize: number;
  fontWeight?: number;
  fill: string;
  textAnchor?: 'start' | 'middle' | 'end' | 'inherit';
  isInView: boolean;
  className?: string;
}) {
  const shouldReduceMotion = useReducedMotion();

  if (shouldReduceMotion) {
    return (
      <text x={x} y={y} fontSize={fontSize} fontWeight={fontWeight} fill={fill} textAnchor={textAnchor} className={className}>
        {text}
      </text>
    );
  }

  return (
    <motion.text
      x={x}
      y={y}
      fontSize={fontSize}
      fontWeight={fontWeight}
      fill={fill}
      textAnchor={textAnchor}
      className={className}
      initial="hidden"
      animate={isInView ? 'visible' : 'hidden'}
      variants={{
        hidden: {},
        visible: {
          transition: { staggerChildren: 0.035, delayChildren: delay },
        },
      }}
    >
      {text.split('').map((char, i) => (
        <motion.tspan
          key={i}
          variants={{
            hidden: { opacity: 0 },
            visible: { opacity: 1, transition: { duration: 0 } },
          }}
        >
          {char}
        </motion.tspan>
      ))}
    </motion.text>
  );
}

/**
 * High-Fidelity Output Card SVG.
 */
function OutputCardSVG({ isInView, shouldReduceMotion }: { isInView: boolean; shouldReduceMotion: boolean }) {
  const [animatedScore, setAnimatedScore] = useState(0);
  const atsScore = shouldReduceMotion ? 98 : animatedScore;

  useEffect(() => {
    if (shouldReduceMotion || !isInView) return;

    const startTime = performance.now() + TIMING.ATS_RESULT * 1000;
    const duration = 800;
    let raf = 0;

    const tick = (now: number) => {
      if (now < startTime) {
        raf = requestAnimationFrame(tick);
        return;
      }
      const elapsed = now - startTime;
      const progress = Math.min(elapsed / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 4); // easeOutQuart
      setAnimatedScore(Math.floor(eased * 98));
      if (progress < 1) {
        raf = requestAnimationFrame(tick);
      }
    };

    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [isInView, shouldReduceMotion]);

  return (
    <div className="w-full flex justify-center overflow-visible">
      <svg
        viewBox="0 0 480 840"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className="w-full h-auto overflow-visible"
        aria-hidden="true"
        style={{ maxWidth: '480px' }}
      >
        <defs>
          <filter id="clean-shadow" x="-10%" y="-10%" width="120%" height="130%">
            <feDropShadow dx="0" dy="4" stdDeviation="12" floodOpacity="0.08" />
            <feDropShadow dx="0" dy="12" stdDeviation="32" floodOpacity="0.12" />
          </filter>

          <linearGradient id="ats-grad" x1="0" y1="0" x2="1" y2="0">
            <stop offset="0%" stopColor="#10B981" />
            <stop offset="100%" stopColor="#34D399" />
          </linearGradient>

          <linearGradient id="companyGlow" x1="0" y1="0" x2="1" y2="0">
            <stop offset="0%" stopColor="transparent" />
            <stop offset="50%" stopColor={`rgba(${ACCENT_RGB}, 0.20)`} />
            <stop offset="100%" stopColor="transparent" />
          </linearGradient>
        </defs>

        {/* Card base — 480 × 840 */}
        <rect x="0" y="0" width="480" height="840" rx="16" fill={CARD_BG} filter="url(#clean-shadow)" />
        <rect x="0" y="0" width="480" height="840" rx="16" stroke={CARD_BORDER} />

        {/* ─── SECTION 1 — HEADER ────────────── */}
        <g transform="translate(24, 32)">
          <text y="22" style={{ fontFamily: 'var(--font-display)', fontWeight: 900 }} fill={TEXT_PRIMARY_INK} fontSize="24" letterSpacing="-0.03em">
            Alex K.
          </text>

          <TypedLine
            text="Senior Software Engineer"
            x={0} y={46} fontSize={13} fill={TEXT_MUTED_INK}
            delay={TIMING.SUMMARY_START}
            isInView={isInView}
          />

          <g transform="translate(0, 76)">
            {/* Pulsing indicators removed as per user request */}
          </g>
        </g>

        <line x1="24" y1="144" x2="456" y2="144" stroke={HAIRLINE} />

        {/* ─── SECTION 2 — SUMMARY ──────────── */}
        <g transform="translate(24, 160)">
          <text y="0" fill={TEXT_SUBTLE_INK} fontSize="9" fontWeight="600" letterSpacing="0.10em">SUMMARY</text>

          <motion.g
            transform="translate(432, -4)"
            initial={{ opacity: 0 }}
            animate={isInView ? { opacity: 1 } : {}}
            transition={{ delay: TIMING.SUMMARY_VERIFY }}
          >
            <path d="M -10 6 L -7.5 8.5 L -3.5 3.5" stroke={SUCCESS_DEEP} strokeWidth="1.5" strokeLinecap="round" fill="none" />
          </motion.g>

          <TypedLine
            text="Staff-level engineer with 6+ years across"
            x={0} y={22} fontSize={12} fill={TEXT_BODY_INK}
            delay={TIMING.SUMMARY_START}
            isInView={isInView}
          />
          <TypedLine
            text="infrastructure, payments, and growth systems."
            x={0} y={42} fontSize={12} fill={TEXT_BODY_INK}
            delay={TIMING.SUMMARY_L2}
            isInView={isInView}
          />
        </g>

        <line x1="24" y1="240" x2="456" y2="240" stroke={HAIRLINE} />

        {/* ─── SECTION 3 — EXPERIENCE ──────── */}
        <g transform="translate(24, 256)">
          <text y="0" fill={TEXT_SUBTLE_INK} fontSize="9" fontWeight="600" letterSpacing="0.10em">EXPERIENCE</text>

          <motion.g
            transform="translate(432, -4)"
            initial={{ opacity: 0 }}
            animate={isInView ? { opacity: 1 } : {}}
            transition={{ delay: TIMING.EXP_VERIFY }}
          >
            <path d="M -10 6 L -7.5 8.5 L -3.5 3.5" stroke={SUCCESS_DEEP} strokeWidth="1.5" strokeLinecap="round" fill="none" />
          </motion.g>

          {/* Entry 1 */}
          <g transform="translate(0, 20)">
            <rect width="26" height="26" rx="6" fill={`rgba(${ACCENT_RGB}, 0.08)`} stroke={`rgba(${ACCENT_RGB}, 0.20)`} />
            <path d="M 13 6 L 19 13 L 13 20 L 7 13 Z" stroke={ACCENT} strokeWidth="1.5" fill="none" />

            <TypedLine text="Senior Software Engineer" x={34} y={11} fontSize={12} fontWeight={600} fill={TEXT_PRIMARY_INK} delay={TIMING.EXP_START} isInView={isInView} />
            <TypedLine text="Series B Infrastructure Co." x={34} y={26} fontSize={11} fill={TEXT_MUTED_INK} delay={TIMING.EXP_E1_L2} isInView={isInView} />
            <text x="432" y="11" textAnchor="end" fill={TEXT_SUBTLE_INK} fontSize="10">2022 – Present</text>

            <motion.g
              transform="translate(34, 36)"
              initial={{ opacity: 0 }}
              animate={isInView ? { opacity: 1 } : {}}
              transition={{ delay: TIMING.EXP_E1_TAGS }}
            >
              {renderTags(['Go', 'Kubernetes', 'Distributed Systems'])}
            </motion.g>
          </g>

          {/* Entry 2 */}
          <g transform="translate(0, 116)">
            <rect width="26" height="26" rx="6" fill="rgba(16,185,129,0.08)" stroke="rgba(16,185,129,0.20)" />
            <circle cx="13" cy="13" r="5" stroke="#059669" strokeWidth="1.5" fill="none" />
            <circle cx="13" cy="13" r="1.5" fill="#059669" />

            <TypedLine text="Software Engineer, Payments" x={34} y={11} fontSize={12} fontWeight={600} fill={TEXT_PRIMARY_INK} delay={TIMING.EXP_E2_START} isInView={isInView} />
            <TypedLine text="Fintech Unicorn · YC S19" x={34} y={26} fontSize={11} fill={TEXT_MUTED_INK} delay={TIMING.EXP_E2_COMPLETE} isInView={isInView} />
            <text x="432" y="11" textAnchor="end" fill={TEXT_SUBTLE_INK} fontSize="10">2020 – 2022</text>

            <motion.g
              transform="translate(34, 36)"
              initial={{ opacity: 0 }}
              animate={isInView ? { opacity: 1 } : {}}
              transition={{ delay: TIMING.EXP_E2_COMPLETE + 0.3 }}
            >
              {renderTags(['TypeScript', 'System Design', 'APIs'])}
            </motion.g>
          </g>

          {/* Entry 3 */}
          <g transform="translate(0, 212)">
            <rect width="26" height="26" rx="6" fill="rgba(245,158,11,0.08)" stroke="rgba(245,158,11,0.20)" />
            <path d="M 13 7 L 19 19 L 7 19 Z" stroke="#D97706" strokeWidth="1.5" fill="none" />

            <TypedLine text="Software Engineer" x={34} y={11} fontSize={12} fontWeight={600} fill={TEXT_PRIMARY_INK} delay={TIMING.EXP_E3_START} isInView={isInView} />
            <TypedLine text="Consumer Growth Platform" x={34} y={26} fontSize={11} fill={TEXT_MUTED_INK} delay={TIMING.EXP_E3_COMPLETE} isInView={isInView} />
            <text x="432" y="11" textAnchor="end" fill={TEXT_SUBTLE_INK} fontSize="10">2018 – 2020</text>

            <motion.g
              transform="translate(34, 36)"
              initial={{ opacity: 0 }}
              animate={isInView ? { opacity: 1 } : {}}
              transition={{ delay: TIMING.EXP_E3_COMPLETE + 0.3 }}
            >
              {renderTags(['React', 'Node.js', 'A/B Testing'])}
            </motion.g>
          </g>
        </g>

        <line x1="24" y1="552" x2="456" y2="552" stroke={HAIRLINE} />

        {/* ─── SECTION 4 — SKILLS ──────────── */}
        <g transform="translate(24, 568)">
          <text y="0" fill={TEXT_SUBTLE_INK} fontSize="9" fontWeight="600" letterSpacing="0.10em">SKILLS</text>

          <motion.g
            transform="translate(432, -4)"
            initial={{ opacity: 0 }}
            animate={isInView ? { opacity: 1 } : {}}
            transition={{ delay: TIMING.SKILLS_VERIFY }}
          >
            <path d="M -10 6 L -7.5 8.5 L -3.5 3.5" stroke={SUCCESS_DEEP} strokeWidth="1.5" strokeLinecap="round" fill="none" />
          </motion.g>

          {/* Row 1 */}
          <g transform="translate(0, 14)">
            {renderSkillRow(['TypeScript', 'Go', 'Python', 'Rust'], TIMING.SKILLS_START, isInView)}
          </g>

          {/* Row 2 */}
          <g transform="translate(0, 46)">
            {renderSkillRow(['React', 'PostgreSQL', 'AWS', 'Docker'], TIMING.SKILLS_START + 0.32, isInView)}
          </g>
        </g>

        <line x1="24" y1="664" x2="456" y2="664" stroke={HAIRLINE} />

        {/* ─── SECTION 5 — TOP COMPANY READY ───────────────── */}
        <g transform="translate(24, 680)">
          <motion.text
            y="0"
            fill={ACCENT}
            fontSize="9"
            fontWeight="600"
            letterSpacing="0.12em"
            initial={{ opacity: 0 }}
            animate={isInView ? { opacity: 1 } : {}}
            transition={{ delay: TIMING.TOP_CO_LABEL }}
          >
            TOP COMPANY READY
          </motion.text>

          <TypedLine
            text="This profile meets hiring bar requirements at:"
            x={0} y={20} fontSize={10} fill={TEXT_MUTED_INK}
            delay={TIMING.TYPING_LINE}
            isInView={isInView}
          />

          {/* Logo row */}
          <g transform="translate(0, 34)">
            {COMPANY_LOGOS.map((comp, i) => (
              <g key={comp.name} transform={`translate(${i * 58}, 0)`}>
                <motion.g
                  initial={{ opacity: 0, scale: 0.8, y: 8 }}
                  animate={isInView ? { opacity: 1, scale: 1, y: 0 } : {}}
                  transition={{ delay: TIMING.LOGOS + i * 0.12, type: 'spring', stiffness: 400, damping: 25 }}
                >
                  <rect width="44" height="44" rx="11" fill="#FFFFFF" stroke={comp.bo} strokeWidth="1.25" />
                  <g transform="translate(2, 2)">{comp.icon}</g>
                  <motion.circle
                    cx="38" cy="38" r="9"
                    fill="white" stroke="rgba(0,0,0,0.08)"
                    initial={{ scale: 0 }}
                    animate={isInView ? { scale: 1 } : {}}
                    transition={{ delay: TIMING.LOGOS + i * 0.12 + 0.4 }}
                  />
                  <motion.path
                    d="M 34.5 38 L 33 40.5 L 37.5 31.5"
                    stroke="#10B981" strokeWidth="1.8" strokeLinecap="round" fill="none"
                    initial={{ pathLength: 0 }}
                    animate={isInView ? { pathLength: 1 } : {}}
                    transition={{ delay: TIMING.LOGOS + i * 0.12 + 0.5 }}
                  />
                </motion.g>
              </g>
            ))}
          </g>

          {/* Sweep glow over the logo row */}
          <motion.rect
            x="0" y="34"
            width="60" height="44"
            fill="url(#companyGlow)"
            initial={{ x: -60, opacity: 0 }}
            animate={isInView ? { x: 420, opacity: [0, 1, 1, 0] } : {}}
            transition={{
              duration: 0.9,
              delay: TIMING.CO_GLOW,
              ease: 'linear',
              times: [0, 0.15, 0.85, 1],
            }}
            style={{ pointerEvents: 'none' }}
          />

          {/* ATS Score row */}
          <g transform="translate(0, 96)">
            <text y="0" fill={TEXT_SUBTLE_INK} fontSize="10">ATS Score</text>
            <rect x="60" y="-8" width="340" height="4" rx="2" fill="#E4E4E7" />
            <motion.rect
              x="60" y="-8" height="4" rx="2"
              fill="url(#ats-grad)"
              initial={{ width: 0 }}
              animate={isInView ? { width: 333.2 } : {}}
              transition={{ duration: 0.8, delay: TIMING.ATS_RESULT, ease: 'easeOut' }}
            />
            <text x="432" y="0" textAnchor="end" fill={SUCCESS_DEEP} fontSize="11" fontWeight={700}>{atsScore}%</text>
          </g>
        </g>

        {/* Footer */}
        <line x1="24" y1="800" x2="456" y2="800" stroke={HAIRLINE} />
      </svg>
    </div>
  );
}

/**
 * Render a row of skill chips.
 */
function renderSkillRow(skills: string[], baseDelay: number, isInView: boolean) {
  let offset = 0;
  return skills.map((skill, i) => {
    const width = Math.max(skill.length * 8 + 30, 64);
    const x = offset;
    offset += width + 12;
    return (
      <g key={skill} transform={`translate(${x}, 0)`}>
        <motion.rect
          width={width}
          height="26"
          rx="8"
          fill={`rgba(${ACCENT_RGB}, 0.08)`}
          stroke={`rgba(${ACCENT_RGB}, 0.18)`}
          initial={{ opacity: 0 }}
          animate={isInView ? { opacity: 1 } : {}}
          transition={{ duration: 0.4, delay: baseDelay + i * 0.08, ease: 'easeOut' }}
        />
        <motion.text
          x={width / 2}
          y="17"
          textAnchor="middle"
          fill={ACCENT}
          fontSize="11"
          fontWeight={600}
          initial={{ opacity: 0 }}
          animate={isInView ? { opacity: 1 } : {}}
          transition={{ duration: 0.4, delay: baseDelay + i * 0.08 + 0.05, ease: 'easeOut' }}
        >
          {skill}
        </motion.text>
      </g>
    );
  });
}

/**
 * Render small tags.
 */
function renderTags(tags: string[]) {
  let offset = 0;
  return tags.map((tag) => {
    const width = tag.length * 4.8 + 14;
    const x = offset;
    offset += width + 6;
    return (
      <g key={tag} transform={`translate(${x}, 0)`}>
        <rect width={width} height="14" rx="3" fill={`rgba(${ACCENT_RGB}, 0.07)`} stroke={`rgba(${ACCENT_RGB}, 0.15)`} />
        <text x={width / 2} y="10" textAnchor="middle" fill={ACCENT} fontSize="9" fontWeight={500}>{tag}</text>
      </g>
    );
  });
}
