import type { Config } from 'tailwindcss'

const config: Config = {
  darkMode: 'class',
  content: [
    './src/pages/**/*.{js,ts,jsx,tsx,mdx}',
    './src/components/**/*.{js,ts,jsx,tsx,mdx}',
    './src/app/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      // ── Font families ────────────────────────────────────────────────────────
      fontFamily: {
        display:      ['var(--font-display)', 'CabinetGroteskFallback', 'Arial', 'sans-serif'],
        body:         ['var(--font-body)', 'system-ui', 'sans-serif'],
        sans:         ['var(--font-body)', 'system-ui', 'sans-serif'],
        'serif-accent': ['var(--font-serif-accent)', 'Georgia', 'serif'],
        wordmark:     ['var(--font-wordmark)', 'sans-serif'],
      },

      // ── Colors ───────────────────────────────────────────────────────────────
      colors: {
        // Marketing backgrounds
        'marketing-bg':         '#09090B',
        'marketing-bg-secondary':'#111113',
        'marketing-bg-raised':   '#1A1A1E',
        'marketing-bg-hover':    '#0F0F12',

        // Marketing text
        'marketing-text':        '#FAFAFA',
        'marketing-text-muted':  '#A1A1AA',
        'marketing-text-subtle': '#71717A',

        // Accent (single brand color, two contrast-ratio variants)
        accent: {
          DEFAULT: '#9B4DFF',
          light:   '#7C22FF',
        },

        // Jira color tokens
        jira: {
          blue: {
            DEFAULT: "#0052CC",
            hover: "#0065FF",
            light: "#DEEBFF",
            dark: "#003884",
          },
          purple: {
            DEFAULT: "#6554C0",
            light: "#EAE6FF",
          },
          green: {
            DEFAULT: "#36B37E",
            light: "#E3FCEF",
          },
          red: {
            DEFAULT: "#FF5630",
            light: "#FFEBE6",
          },
          yellow: {
            DEFAULT: "#FFAB00",
            light: "#FFFAE6",
          },
          teal: "#00B8D9",
          orange: "#FF8B00",
        },

        // Keep slate (used across codebase)
        slate: {
          50:  '#f8fafc',
          100: '#f1f5f9',
          200: '#e2e8f0',
          300: '#cbd5e1',
          400: '#94a3b8',
          500: '#64748b',
          600: '#475569',
          700: '#334155',
          800: '#1e293b',
          900: '#0f172a',
          950: '#020617',
        },
      },

      // ── Spacing (8px base) ───────────────────────────────────────────────────
      spacing: {
        // Named tokens matching design-tokens.ts
        'token-xs':  '4px',
        'token-sm':  '8px',
        'token-md':  '16px',
        'token-lg':  '24px',
        'token-xl':  '32px',
        'token-2xl': '48px',
        'token-3xl': '64px',
        'token-4xl': '96px',
        'token-5xl': '128px',
        'token-6xl': '160px',
        // Numeric aliases kept for height/width utilities
        '66.25':  '530px',
        '162.5':  '650px',
        '120.75': '483px',
      },

      // ── Border radius ─────────────────────────────────────────────────────────
      borderRadius: {
        // 3xl is 40px — maps to the cinematic large card radius
        // (Tailwind's default 3xl is 24px; this override makes it 40px to match our spec)
        '3xl': '40px',
        // 2xl stays at 24px (Tailwind default matches spec)
      },

      // ── Box shadows (glow system + elevation) ────────────────────────────────
      boxShadow: {
        'glow-sm':       '0 0 20px rgba(155, 77, 255, 0.25)',
        'glow-md':       '0 0 40px rgba(155, 77, 255, 0.30), 0 0 80px rgba(155, 77, 255, 0.15)',
        'glow-lg':       '0 0 60px rgba(155, 77, 255, 0.35), 0 0 120px rgba(155, 77, 255, 0.20), 0 0 200px rgba(155, 77, 255, 0.10)',
        'glow-white-sm': '0 0 20px rgba(255, 255, 255, 0.10)',
        'glow-white-md': '0 0 40px rgba(255, 255, 255, 0.15), 0 0 80px rgba(255, 255, 255, 0.05)',
        'elevated':      '0 1px 3px rgba(0,0,0,0.30), 0 1px 2px rgba(0,0,0,0.20)',
        'floating':      '0 4px 12px rgba(0,0,0,0.35), 0 2px 4px rgba(0,0,0,0.20)',
        'overlay':       '0 12px 32px rgba(0,0,0,0.45), 0 4px 8px rgba(0,0,0,0.25)',
        'modal':         '0 16px 48px rgba(0,0,0,0.60), 0 4px 12px rgba(0,0,0,0.35)',
      },

      // ── Z-index scale ────────────────────────────────────────────────────────
      zIndex: {
        'raised':   '10',
        'dropdown': '100',
        'sticky':   '200',
        'overlay':  '500',
        'modal':    '1000',
        'cursor':   '9999',
      },

      // ── Backdrop blur (decorative glow sizes) ────────────────────────────────
      backdropBlur: {
        'glow-sm': '80px',
        'glow-md': '120px',
        'glow-lg': '180px',
      },

      // ── Animation durations ──────────────────────────────────────────────────
      transitionDuration: {
        'fast':      '150ms',
        'normal':    '300ms',
        'slow':      '500ms',
        'cinematic': '800ms',
        'dramatic':  '1200ms',
      },

      // ── Timing functions ─────────────────────────────────────────────────────
      transitionTimingFunction: {
        'industrial': 'cubic-bezier(0.16, 1, 0.3, 1)',
        'enter':      'cubic-bezier(0.0, 0.0, 0.2, 1)',
        'exit':       'cubic-bezier(0.4, 0.0, 1, 1)',
        'dramatic':   'cubic-bezier(0.22, 1, 0.36, 1)',
      },

      // ── Animations ───────────────────────────────────────────────────────────
      animation: {
        'slide-in-left': 'slideInLeft 0.6s cubic-bezier(0.16, 1, 0.3, 1) forwards',
        'fade-in-up':    'fadeInUp 0.5s cubic-bezier(0.16, 1, 0.3, 1) forwards',
        'shimmer':       'shimmer 3s ease-in-out infinite',
        'fade-up':       'fadeUp 0.8s cubic-bezier(0.16, 1, 0.3, 1) forwards',
      },

      keyframes: {
        slideInLeft: {
          from: { opacity: '0', transform: 'translateX(-20px)' },
          to:   { opacity: '1', transform: 'translateX(0)' },
        },
        fadeInUp: {
          from: { opacity: '0', transform: 'translateY(12px)' },
          to:   { opacity: '1', transform: 'translateY(0)' },
        },
        shimmer: {
          from: { transform: 'translateX(-100%)' },
          to:   { transform: 'translateX(200%)' },
        },
        fadeUp: {
          from: { opacity: '0', transform: 'translateY(20px)' },
          to:   { opacity: '1', transform: 'translateY(0)' },
        },
      },
    },
  },
  plugins: [],
}

export default config
