/**
 * UnFold Design Tokens — canonical TypeScript source of truth.
 * Every color, spacing, radius, motion, elevation, and z-index value lives here.
 * See docs/DESIGN_SYSTEM.md for the full spec and rationale.
 * See tailwind.config.ts for Tailwind class exposure.
 *
 * Usage:
 *   import { tokens } from '@/lib/design-tokens'
 *   tokens.colors.accent.DEFAULT  // '#9B4DFF'
 *   tokens.motion.easing.default  // 'cubic-bezier(0.16, 1, 0.3, 1)'
 */

export const tokens = {
  colors: {
    // ── Marketing shell (always dark) ────────────────────────────────────────
    marketing: {
      base: {
        background: '#09090B',  // Zinc-950 — canonical base. Replace all #020008 occurrences.
        surface1:   '#111113',  // subtle card lift
        surface2:   '#1A1A1E',  // elevated cards, modals
        surface3:   '#0F0F12',  // hover state surface
      },
      text: {
        primary:   '#FAFAFA',
        secondary: '#A1A1AA',  // Zinc-400
        tertiary:  '#71717A',  // Zinc-500
        disabled:  '#3F3F46',  // Zinc-700
      },
      border: {
        subtle:  'rgba(255, 255, 255, 0.04)',
        DEFAULT: 'rgba(255, 255, 255, 0.08)',
        strong:  'rgba(255, 255, 255, 0.12)',
        accent:  'rgba(155, 77, 255, 0.30)',
      },
    },

    // ── App shell (light/dark switchable) ────────────────────────────────────
    app: {
      light: {
        background:      '#F7F8FC',
        surfaceRaised:   '#FFFFFF',
        surfaceFloating: '#FFFFFF',
        surfaceSunken:   '#EEF0F7',
      },
      dark: {
        background:      '#06030F',
        surfaceRaised:   '#0F0A1E',
        surfaceFloating: '#17102B',
        surfaceSunken:   '#040210',
      },
    },

    // ── Accent ────────────────────────────────────────────────────────────────
    accent: {
      DEFAULT:  '#9B4DFF',  // marketing / dark context
      appLight: '#7C22FF',  // app shell light context
      // opacity scale
      80: 'rgba(155, 77, 255, 0.80)',
      60: 'rgba(155, 77, 255, 0.60)',
      40: 'rgba(155, 77, 255, 0.40)',
      20: 'rgba(155, 77, 255, 0.20)',
      15: 'rgba(155, 77, 255, 0.15)',
      10: 'rgba(155, 77, 255, 0.10)',
      '05': 'rgba(155, 77, 255, 0.05)',
    },

    // ── Glow (box-shadow stacks) ──────────────────────────────────────────────
    glow: {
      sm:      '0 0 20px rgba(155, 77, 255, 0.25)',
      md:      '0 0 40px rgba(155, 77, 255, 0.30), 0 0 80px rgba(155, 77, 255, 0.15)',
      lg:      '0 0 60px rgba(155, 77, 255, 0.35), 0 0 120px rgba(155, 77, 255, 0.20), 0 0 200px rgba(155, 77, 255, 0.10)',
      whiteSm: '0 0 20px rgba(255, 255, 255, 0.10)',
      whiteMd: '0 0 40px rgba(255, 255, 255, 0.15), 0 0 80px rgba(255, 255, 255, 0.05)',
    },

    // ── Canonical gradients ───────────────────────────────────────────────────
    gradient: {
      // Hero ambient bloom — bumped to 0.38 center opacity for proper monitor visibility
      heroBg: 'radial-gradient(ellipse 90% 55% at 50% -5%, rgba(124, 34, 255, 0.38) 0%, rgba(124, 34, 255, 0.12) 45%, transparent 70%)',
      // White → purple — logo and wordmark moments
      textBrand:  'linear-gradient(135deg, #FFFFFF 0%, #C084FC 50%, #7C22FF 100%)',
      // Violet shimmer — NO CYAN. Violet-300 → white → violet-200.
      textAccent: 'linear-gradient(to right, #C4B5FD, #FFFFFF, #DDD6FE)',
      // Glow border gradient
      borderGlow: 'linear-gradient(135deg, rgba(155,77,255,0.60) 0%, rgba(255,255,255,0.15) 50%, rgba(155,77,255,0.30) 100%)',
      // Elevated card background
      card: 'linear-gradient(145deg, #1A1A1E 0%, #141417 100%)',
    },

    // ── Semantic states ───────────────────────────────────────────────────────
    semantic: {
      success: { dark: '#10B981', light: '#059669' },
      warning: { dark: '#F59E0B', light: '#D97706' },
      error:   { dark: '#F87171', light: '#DC2626' },
      info:    '#60A5FA',
    },
  },

  // ── Spacing (8px base) ──────────────────────────────────────────────────────
  spacing: {
    xs:   '4px',
    sm:   '8px',
    md:   '16px',
    lg:   '24px',
    xl:   '32px',
    '2xl': '48px',
    '3xl': '64px',
    '4xl': '96px',
    '5xl': '128px',
    '6xl': '160px',
  },

  // ── Border radius ───────────────────────────────────────────────────────────
  radius: {
    sm:   '6px',
    md:   '8px',
    lg:   '12px',
    xl:   '16px',
    '2xl': '24px',
    '3xl': '40px',  // cinematic large — replaces hardcoded rounded-[40px]
    full: '9999px',
  },

  // ── Motion ──────────────────────────────────────────────────────────────────
  motion: {
    duration: {
      instant:   '0ms',
      fast:      '150ms',
      normal:    '300ms',
      slow:      '500ms',
      cinematic: '800ms',
      dramatic:  '1200ms',
    },
    easing: {
      default:  [0.16, 1, 0.3, 1] as [number, number, number, number],  // the industrial ease — ALL primary animations
      enter:    [0.0, 0.0, 0.2, 1] as [number, number, number, number],
      exit:     [0.4, 0.0, 1, 1] as [number, number, number, number],
      dramatic: [0.22, 1, 0.36, 1] as [number, number, number, number],
      linear:   'linear',
      // Framer Motion spring config (not a CSS value — spread into transition prop)
      spring:   { type: 'spring', stiffness: 500, damping: 35 },
    },
    // Text animation specs — use these exact values in all text entrance components
    textAnimation: {
      lineReveal: {
        duration:     0.7,
        ease:         [0.16, 1, 0.3, 1] as [number, number, number, number],
        staggerDelay: 0.08,
      },
      characterStagger: {
        duration:     0.5,
        ease:         [0.16, 1, 0.3, 1] as [number, number, number, number],
        staggerDelay: 0.03,
      },
      wordReveal: {
        duration:     0.6,
        ease:         [0.16, 1, 0.3, 1] as [number, number, number, number],
        staggerDelay: 0.06,
      },
      fadeUp: {
        duration:     0.8,
        ease:         [0.16, 1, 0.3, 1] as [number, number, number, number],
        y:            20,
      },
      itemStagger: 0.1,
    },
  },

  // ── Elevation ───────────────────────────────────────────────────────────────
  elevation: {
    // Glassmorphism levels — marketing dark cards only
    glass: {
      dim: {
        background: 'rgba(255, 255, 255, 0.03)',
        border:     'rgba(255, 255, 255, 0.08)',
        blur:       'none',
      },
      base: {
        background: 'rgba(255, 255, 255, 0.05)',
        border:     'rgba(255, 255, 255, 0.10)',
        blur:       'blur(24px)',
      },
      raised: {
        background: 'rgba(255, 255, 255, 0.08)',
        border:     'rgba(255, 255, 255, 0.12)',
        blur:       'blur(48px)',
      },
    },
    // Decorative background glow blur — not glassmorphism
    blur: {
      sm: '80px',
      md: '120px',
      lg: '180px',
    },
    // Shadow levels
    shadow: {
      flat:     'none',
      raised:   '0 1px 3px rgba(0,0,0,0.30), 0 1px 2px rgba(0,0,0,0.20)',
      floating: '0 4px 12px rgba(0,0,0,0.35), 0 2px 4px rgba(0,0,0,0.20)',
      overlay:  '0 12px 32px rgba(0,0,0,0.45), 0 4px 8px rgba(0,0,0,0.25)',
      modal:    '0 16px 48px rgba(0,0,0,0.60), 0 4px 12px rgba(0,0,0,0.35)',
    },
    // Glow card variant
    glowCard: {
      border:          '1px solid rgba(155, 77, 255, 0.30)',
      background:      'rgba(255, 255, 255, 0.03)',
      boxShadow:       '0 0 40px rgba(155, 77, 255, 0.15)',
      hoverBorder:     '1px solid rgba(155, 77, 255, 0.50)',
      hoverBoxShadow:  '0 0 40px rgba(155, 77, 255, 0.30), 0 0 80px rgba(155, 77, 255, 0.15)',
    },
  },

  // ── Z-index scale ───────────────────────────────────────────────────────────
  zIndex: {
    base:     0,
    raised:   10,
    dropdown: 100,
    sticky:   200,
    overlay:  500,
    modal:    1000,
    cursor:   9999,
  },

  // ── Typography ──────────────────────────────────────────────────────────────
  typography: {
    scale: {
      display:  { size: 'clamp(5rem, 14vw, 11rem)',    weight: '900', lineHeight: '0.85', letterSpacing: '-0.04em' },
      h1:       { size: 'clamp(3rem, 9vw, 7rem)',      weight: '900', lineHeight: '0.88', letterSpacing: '-0.04em' },
      h2:       { size: 'clamp(2.5rem, 6vw, 5rem)',    weight: '900', lineHeight: '0.95', letterSpacing: '-0.03em' },
      h3:       { size: 'clamp(1.5rem, 3vw, 2.5rem)',  weight: '700', lineHeight: '1.05', letterSpacing: '-0.02em' },
      h4:       { size: '1.125rem',                    weight: '700', lineHeight: '1.25', letterSpacing: '-0.01em' },
      bodyLg:   { size: '1.25rem',                     weight: '400', lineHeight: '1.65', letterSpacing: '0' },
      body:     { size: '0.9375rem',                   weight: '400', lineHeight: '1.60', letterSpacing: '0' },
      bodySm:   { size: '0.875rem',                    weight: '400', lineHeight: '1.55', letterSpacing: '0' },
      caption:  { size: '0.6875rem',                   weight: '700', lineHeight: '1.40', letterSpacing: '0.2em' },
      label:    { size: '0.625rem',                    weight: '800', lineHeight: '1.00', letterSpacing: '0.4em' },
      code:     { size: '0.875rem',                    weight: '400', lineHeight: '1.60', letterSpacing: '0' },
    },
    // Canonical tracking values — only these two for uppercase text
    tracking: {
      label:   '0.4em',   // all badge labels, category markers, input labels
      caption: '0.2em',   // caption-level uppercase text
      tight:   '-0.04em', // display/h1 headings
      tighter: '-0.03em', // h2 headings
    },
    // Canonical line-height values
    leading: {
      display: '0.85',
      h1:      '0.88',
      h2:      '0.95',
      body:    '1.60',
    },
    // Font family CSS variable references
    font: {
      display:     'var(--font-display)',      // Cabinet Grotesk
      body:        'var(--font-body)',         // Inter
      serifAccent: 'var(--font-serif-accent)', // Cormorant Garamond 300 italic — editorial moments only
      wordmark:    'var(--font-wordmark)',     // Satoshi — logo ONLY
    },
  },

  // ── Cursor ──────────────────────────────────────────────────────────────────
  cursor: {
    // Marketing shell only. Native cursor in app shell.
    defaultSize:       12,
    hoverSize:         48,
    pressSize:         8,
    hoverBackground:   'rgba(155, 77, 255, 0.20)',
    hoverBorder:       '1px solid rgba(155, 77, 255, 0.50)',
    defaultBorder:     '1px solid rgba(255, 255, 255, 0.80)',
    pressBackground:   'rgba(255, 255, 255, 0.80)',
    transitionDuration: '150ms',
    lerpFactor:        0.15,
  },

  // ── Lenis ───────────────────────────────────────────────────────────────────
  lenis: {
    duration:        1.2,
    smoothWheel:     true,
    touchMultiplier: 2,
    // easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t))  — expo out, defined in provider
  },

  // ── Copy ────────────────────────────────────────────────────────────────────
  copy: {
    heroHeadline:    'Your career, unfolded.',
    heroSubheadline: 'The talent marketplace built for students who want real work and companies who want real talent.',
    pageTitle:       'UnFold — Your career, unfolded.',
  },
} as const

export type Tokens = typeof tokens
