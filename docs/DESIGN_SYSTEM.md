# UnFold Design System

> **This is the law. Every page and component must comply. If something in the codebase contradicts this document, the codebase is wrong.**

This document is the single source of truth for every visual decision made in UnFold. It defines exactly what this product looks like — every color, every spacing value, every animation, every type size — with enough specificity that any developer or AI can produce pixel-identical output without guessing.

The aesthetic is **Industrial Luxury** — dark, cinematic, editorial, precise. References: linear.app, vercel.com, raycast.com, ramp.com, lenis.dev. Every pixel is intentional. Nothing is accidental. Nothing is generic.

The TypeScript source of truth lives in `src/lib/design-tokens.ts`. The Tailwind config at `tailwind.config.ts` exposes every token as a utility class. When in doubt, check those files.

---

## Contents

1. [Two Visual Contexts](#two-visual-contexts)
2. [Color System](#color-system)
3. [Typography System](#typography-system)
4. [Spacing System](#spacing-system)
5. [Border Radius System](#border-radius-system)
6. [Elevation & Depth System](#elevation--depth-system)
7. [Motion System](#motion-system)
8. [Text Animation Standards](#text-animation-standards)
9. [Custom Cursor Spec](#custom-cursor-spec)
10. [Lenis Scroll Configuration](#lenis-scroll-configuration)
11. [Page Transition & Loading Spec](#page-transition--loading-spec)
12. [Component Tokens](#component-tokens)
13. [Mobile Experience Spec](#mobile-experience-spec)
14. [Performance Budget](#performance-budget)
15. [Meta / OG Spec](#meta--og-spec)
16. [Hero Copy Direction](#hero-copy-direction)
17. [Known Violations](#known-violations)

---

## Two Visual Contexts

This codebase has two distinct visual environments. They are **not interchangeable**.

| Context | Where | Base | Mode |
|---|---|---|---|
| **Marketing shell** | Landing page, auth, public pages | `#09090B` (Zinc-950) | Always dark |
| **App shell** | Student/company dashboards | `#F7F8FC` / `#06030F` | Light/dark switchable |

The marketing layout applies `data-marketing-shell` to its root wrapper. This attribute is the selector for all marketing-scoped CSS rules. Do not use marketing tokens in the app shell. Do not use app tokens in the marketing shell.

---

## Color System

### Marketing Context (always dark)

```
base.background:    #09090B   ← Zinc-950. The canonical marketing base.
base.surface1:      #111113   ← Subtle lift for card backgrounds
base.surface2:      #1A1A1E   ← Elevated cards, modals, popovers
base.surface3:      #0F0F12   ← Hover state surface
```

**Known violations to fix:** `#020008`, `#020203`, `#070708`, `#0A0A0C` appear hardcoded. All must be replaced with `var(--marketing-bg)` or the appropriate surface token above.

### App Context

**Light mode:**
```
background:      #F7F8FC
surface-raised:  #FFFFFF
surface-floating:#FFFFFF
surface-sunken:  #EEF0F7
```

**Dark mode:**
```
background:      #06030F
surface-raised:  #0F0A1E
surface-floating:#17102B
surface-sunken:  #040210
```

### Accent (canonical)

The product has **one** accent color. There is no secondary accent. There is no cyan. There is no teal.

```
DEFAULT:    #9B4DFF   ← Marketing / dark context
app-light:  #7C22FF   ← App shell light context
```

Same brand color at different contrast ratios for their respective backgrounds.

**Opacity scale:**
```
80%:  rgba(155, 77, 255, 0.80)
60%:  rgba(155, 77, 255, 0.60)
40%:  rgba(155, 77, 255, 0.40)
20%:  rgba(155, 77, 255, 0.20)
15%:  rgba(155, 77, 255, 0.15)   ← card backgrounds
10%:  rgba(155, 77, 255, 0.10)   ← subtle fills
05%:  rgba(155, 77, 255, 0.05)   ← badge fills
```

### Text (marketing context)

```
primary:   #FAFAFA
secondary: #A1A1AA   ← Zinc-400
tertiary:  #71717A   ← Zinc-500
disabled:  #3F3F46   ← Zinc-700
```

### Border (marketing)

```
subtle:  rgba(255, 255, 255, 0.04)
DEFAULT: rgba(255, 255, 255, 0.08)
strong:  rgba(255, 255, 255, 0.12)
accent:  rgba(155, 77, 255, 0.30)
```

### Glow (box-shadow stacks)

Use these exact values. Do not invent ad-hoc shadow values.

```
glow.sm:       0 0 20px rgba(155, 77, 255, 0.25)
glow.md:       0 0 40px rgba(155, 77, 255, 0.30), 0 0 80px rgba(155, 77, 255, 0.15)
glow.lg:       0 0 60px rgba(155, 77, 255, 0.35), 0 0 120px rgba(155, 77, 255, 0.20), 0 0 200px rgba(155, 77, 255, 0.10)
glow.white-sm: 0 0 20px rgba(255, 255, 255, 0.10)
glow.white-md: 0 0 40px rgba(255, 255, 255, 0.15), 0 0 80px rgba(255, 255, 255, 0.05)
```

### Semantic States

```
success:  #10B981 (dark) / #059669 (light)
warning:  #F59E0B (dark) / #D97706 (light)
error:    #F87171 (dark) / #DC2626 (light)
info:     #60A5FA
```

**Cyan prohibition:** `#67E8F9`, `#22D3EE`, and any `cyan-*` Tailwind class is prohibited except in `info` semantic contexts. Cyan breaks the single-accent color discipline.

Replace:
- `from-violet-400 via-white to-cyan-400` → `from-violet-300 via-white to-violet-100`
- Any other cyan gradient stop → use violet equivalent or remove

### Canonical Gradients

```
gradient.hero-glow:
  radial-gradient(ellipse 90% 55% at 50% -5%,
    rgba(124, 34, 255, 0.38) 0%,
    rgba(124, 34, 255, 0.12) 45%,
    transparent 70%)

gradient.text-brand:
  linear-gradient(135deg, #FFFFFF 0%, #C084FC 50%, #7C22FF 100%)

gradient.text-accent:
  linear-gradient(to right, #C4B5FD, #FFFFFF, #DDD6FE)
  (violet-300 → white → violet-200 — NO CYAN)

gradient.border-glow:
  linear-gradient(135deg, rgba(155,77,255,0.60) 0%, rgba(255,255,255,0.15) 50%, rgba(155,77,255,0.30) 100%)

gradient.card:
  linear-gradient(145deg, #1A1A1E 0%, #141417 100%)
```

---

## Typography System

### Font Decision

| CSS Variable | Font | Role | Tailwind Class |
|---|---|---|---|
| `--font-display` | **Cabinet Grotesk** | display, h1, h2 only | `font-display` |
| `--font-body` | **Inter** | h3, h4, body, UI — everything below h2 | `font-body` / `font-sans` |
| `--font-serif-accent` | **Cormorant Garamond** | Single italic word inside hero display only | `font-serif-accent` |
| `--font-wordmark` | **Satoshi** | UNFOLD logo component only — nowhere else | `font-wordmark` |

**Cabinet Grotesk** was chosen over Clash Display because Clash maxes at Bold (700) — insufficient for the Black (900) weight this aesthetic demands. Fontshare, free commercial license. Download the variable font from fonts.fontshare.com/fonts/cabinet-grotesk → place at `public/fonts/cabinet-grotesk/CabinetGrotesk-Variable.woff2`.

**Cormorant Garamond** loads at weight **300 italic only**. Ultra-thin serif (300) against Cabinet Grotesk Black (900) is where the contrast drama lives. Adding heavier weights defeats the purpose.

**Satoshi** is exclusively the wordmark font. Never assign it to body copy, headings, labels, or UI text.

### Font Loading (Next.js)

```typescript
// src/app/layout.tsx
import localFont from 'next/font/local'
import { Inter, Cormorant_Garamond } from 'next/font/google'

const cabinetGrotesk = localFont({
  src: [{ path: '../../public/fonts/cabinet-grotesk/CabinetGrotesk-Variable.woff2', style: 'normal' }],
  variable: '--font-display',
  display: 'swap',
})

const inter = Inter({
  subsets: ['latin'],
  variable: '--font-body',
  display: 'swap',
})

const cormorantGaramond = Cormorant_Garamond({
  subsets: ['latin'],
  weight: ['300'],   // 300 ONLY
  style: ['italic'], // italic ONLY
  variable: '--font-serif-accent',
  display: 'swap',
})
```

### OpenType Font Feature Settings

**Cabinet Grotesk** (display/h1/h2):
```css
font-feature-settings: "kern" 1, "liga" 1, "ss01" 1, "case" 1;
```
- `ss01` — single-storey 'a' and 'g': cleaner, more geometric at large sizes
- `case` — case-sensitive forms: correct dashes, colons, parentheses in all-caps contexts

**Inter** (all body/UI):
```css
font-feature-settings: "kern" 1, "liga" 1, "calt" 1, "ss01" 1;
```
- `calt` — contextual alternates: arrow ligatures, number spacing
- `ss01` — rounded punctuation: cleaner at small sizes

**Cormorant Garamond** (serif editorial accent, italic only):
```css
font-feature-settings: "kern" 1, "liga" 1, "dlig" 1, "onum" 1;
```
- `dlig` — discretionary ligatures in italic
- `onum` — oldstyle figures

### CLS Prevention Fallback

Cabinet Grotesk swap causes layout shift without a metric-matched fallback:

```css
/* globals.css */
@font-face {
  font-family: 'CabinetGroteskFallback';
  src: local('Arial');
  size-adjust: 105%;
  ascent-override: 90%;
  descent-override: 22%;
  line-gap-override: 0%;
}
```

Use as second item in the `font-display` Tailwind stack:
```typescript
display: ['var(--font-display)', 'CabinetGroteskFallback', 'Arial', 'sans-serif'],
```

### Type Scale

| Token | Size | Font | Weight | Line-height | Letter-spacing | When to use |
|---|---|---|---|---|---|---|
| `display` | clamp(5rem, 14vw, 11rem) | Cabinet Grotesk | 900 | 0.85 | -0.04em | Hero headline, single use |
| `h1` | clamp(3rem, 9vw, 7rem) | Cabinet Grotesk | 900 | 0.88 | -0.04em | Page section hero |
| `h2` | clamp(2.5rem, 6vw, 5rem) | Cabinet Grotesk | 900 | 0.95 | -0.03em | Section headings |
| `h3` | clamp(1.5rem, 3vw, 2.5rem) | Inter | 700 | 1.05 | -0.02em | Subsection headings |
| `h4` | 1.125rem (18px) | Inter | 700 | 1.25 | -0.01em | Card headings |
| `body-lg` | 1.25rem (20px) | Inter | 400 | 1.65 | 0 | Lead paragraphs |
| `body` | 0.9375rem (15px) | Inter | 400 | 1.60 | 0 | Standard body text |
| `body-sm` | 0.875rem (14px) | Inter | 400 | 1.55 | 0 | Supporting text |
| `caption` | 0.6875rem (11px) | Inter | 700 | 1.40 | 0.2em | Secondary labels |
| `label` | 0.625rem (10px) | Inter | 800 | 1.00 | 0.4em | Uppercase badge labels |
| `code` | 0.875rem (14px) | Inter | 400 | 1.60 | 0 | Inline code |

**h4 (18px) and body-lg (20px) are intentionally different.** Never make them the same — identical sizing collapses hierarchy.

### Tracking Rules

All category labels, badge labels, and field labels use this exact pattern:
```
text-[10px] font-black uppercase tracking-[0.4em]
```

Two canonical tracking values only:
- `0.4em` — label/badge uppercase
- `0.2em` — caption level uppercase

### Editorial Moments

Cormorant Garamond 300 italic is used for **one italic word or short phrase embedded inside a Cabinet Grotesk display headline**. Rules:
- Applied via `<em>` or `<span className="font-serif-accent italic">` inside a display heading
- Never in body copy, section labels, or UI text
- `leading-[0.85]` only at display scale (11rem+), never below h1

---

## Spacing System

Base unit: 8px.

| Token | Value | Rem |
|---|---|---|
| `xs` | 4px | 0.25rem |
| `sm` | 8px | 0.5rem |
| `md` | 16px | 1rem |
| `lg` | 24px | 1.5rem |
| `xl` | 32px | 2rem |
| `2xl` | 48px | 3rem |
| `3xl` | 64px | 4rem |
| `4xl` | 96px | 6rem |
| `5xl` | 128px | 8rem |
| `6xl` | 160px | 10rem |

### Section Padding (canonical)

- **Standard section:** `py-32` (128px)
- **Hero section:** `pt-40 pb-24` (160px / 96px)
- **Tight section:** `py-24` (96px)

### Container

```
Standard:  max-w-7xl mx-auto px-6
Narrow:    max-w-5xl mx-auto px-6
Wide:      max-w-[1400px] mx-auto px-6
```

---

## Border Radius System

| Token | Value | Use |
|---|---|---|
| `sm` | 6px | Inputs, small tags |
| `md` | 8px | Standard UI |
| `lg` | 12px | Standard cards |
| `xl` | 16px | Elevated cards |
| `2xl` | 24px | Large cards, form containers |
| `3xl` | 40px | Hero cards, feature cards — the cinematic radius |
| `full` | 9999px | Pills, avatars, badges, CTAs |

`rounded-[40px]` hardcoded in components → replace with `rounded-3xl`.

---

## Elevation & Depth System

### Glassmorphism (marketing dark cards)

Three levels. No values in between.

| Level | Background | Border | Backdrop |
|---|---|---|---|
| `glass.dim` | `rgba(255,255,255,0.03)` | `rgba(255,255,255,0.08)` | none |
| `glass.base` | `rgba(255,255,255,0.05)` | `rgba(255,255,255,0.10)` | `backdrop-blur-xl` |
| `glass.raised` | `rgba(255,255,255,0.08)` | `rgba(255,255,255,0.12)` | `backdrop-blur-3xl` |

### Blur Scale (decorative background glows only)

```
blur.sm:  80px    ← small accent dots
blur.md:  120px   ← section ambient glows
blur.lg:  180px   ← hero / page-level backdrop
```

All other values (40px, 100px, 140px, 150px, 160px) must be rounded to the nearest canonical value.

### Shadow Levels

```
flat:     none
raised:   0 1px 3px rgba(0,0,0,0.30), 0 1px 2px rgba(0,0,0,0.20)
floating: 0 4px 12px rgba(0,0,0,0.35), 0 2px 4px rgba(0,0,0,0.20)
overlay:  0 12px 32px rgba(0,0,0,0.45), 0 4px 8px rgba(0,0,0,0.25)
modal:    0 16px 48px rgba(0,0,0,0.60), 0 4px 12px rgba(0,0,0,0.35)
```

### Glow Card Variant

```
border:     1px solid rgba(155, 77, 255, 0.30)
background: rgba(255, 255, 255, 0.03)
box-shadow: 0 0 40px rgba(155, 77, 255, 0.15)
on hover:   border → rgba(155,77,255,0.50), box-shadow → glow.md
```

### Z-Index Scale

Named tokens only. No arbitrary z-index values.

```
base:     0
raised:   10
dropdown: 100
sticky:   200
overlay:  500
modal:    1000
cursor:   9999
```

---

## Motion System

### Duration Tokens

```
instant:   0ms
fast:      150ms
normal:    300ms
slow:      500ms
cinematic: 800ms
dramatic:  1200ms
```

### Easing Tokens

```
default:   cubic-bezier(0.16, 1, 0.3, 1)   ← ALL primary animations use this
enter:     cubic-bezier(0.0, 0.0, 0.2, 1)
exit:      cubic-bezier(0.4, 0.0, 1, 1)
spring:    { type: 'spring', stiffness: 500, damping: 35 }
dramatic:  cubic-bezier(0.22, 1, 0.36, 1)
linear:    linear
```

GSAP: `default` = `power4.out`, `spring` = `back.out(1.7)`

### Library Assignment

- **Framer Motion:** viewport reveals, layout animations, hover/tap, AnimatePresence
- **GSAP:** scrub/pin sequences, path animations, counters, canvas
- **CSS transitions:** hover color/border/opacity changes — `transition-all duration-300`

### GSAP Scroll Scrub (canonical)

```javascript
ScrollTrigger.create({
  trigger: section,
  start: 'top top',
  end: '+=200%',
  pin: true,
  scrub: 1.2,  // ALWAYS 1.2
})
```

---

## Text Animation Standards

### Clip-Path Line Reveal (primary entrance)

```typescript
initial:    { clipPath: 'inset(100% 0% 0% 0%)', y: '100%' }
animate:    { clipPath: 'inset(0% 0% 0% 0%)', y: '0%' }
transition: { duration: 0.7, ease: [0.16, 1, 0.3, 1] }
delay:      lineIndex * 0.08
```
Wrap each line in `overflow-hidden`.

### Character Stagger (display/h1 only)

```typescript
// each character:
initial:    { opacity: 0, y: 30, rotateX: -30 }
animate:    { opacity: 1, y: 0, rotateX: 0 }
transition: { duration: 0.5, ease: [0.16, 1, 0.3, 1] }
delay:      charIndex * 0.03
```

### Word Reveal (h2 section headlines)

```typescript
// each word in overflow-hidden:
initial:    { y: '110%' }
animate:    { y: '0%' }
transition: { duration: 0.6, ease: [0.16, 1, 0.3, 1] }
delay:      wordIndex * 0.06
```

### Fade-Up (body text and cards)

```typescript
initial:    { opacity: 0, y: 20 }
animate:    { opacity: 1, y: 0 }
transition: { duration: 0.8, ease: [0.16, 1, 0.3, 1] }
viewport:   { once: true, margin: '-80px' }
delay:      index * 0.1
```

### Reduced Motion (required)

```css
@media (prefers-reduced-motion: reduce) {
  *, *::before, *::after {
    animation-duration: 0.01ms !important;
    transition-duration: 0.01ms !important;
  }
}
```

Check `useReducedMotion()` in Framer Motion at layout level and pass empty animation props when true. Entrance animations use `viewport: { once: true }` — never replay on scroll back.

---

## Custom Cursor Spec

**Scope: `[data-marketing-shell]` only.** The app shell uses the native system cursor. A custom cursor on a productivity dashboard slows users down.

```css
@media (hover: none) {
  .custom-cursor { display: none; }
}
```

Check `window.matchMedia('(hover: none)')` on mount — do not render on touch devices.

| State | Size | Background | Border |
|---|---|---|---|
| default | 12px | transparent | 1px solid rgba(255,255,255,0.8) |
| hover (interactive) | 48px | rgba(155,77,255,0.20) | 1px solid rgba(155,77,255,0.50) |
| hover (CTA label) | 48px | rgba(155,77,255,0.20) | same + 8px font-black uppercase tracking-[0.2em] label |
| click/press | 8px | rgba(255,255,255,0.8) | none |
| text/input | native I-beam | — | — |

Transition: `150ms` with `cubic-bezier(0.16, 1, 0.3, 1)`. Toggle `mix-blend-mode: difference` on light surfaces. Position via `mousemove` lerp factor 0.15. `position: fixed`, `pointer-events: none`, `z-index: 9999`.

---

## Lenis Scroll Configuration

Canonical config — do not deviate.

```javascript
// src/providers/lenis-provider.tsx
const lenis = new Lenis({
  duration: 1.2,
  easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
  smoothWheel: true,
  touchMultiplier: 2,
  infinite: false,
})

lenis.on('scroll', ScrollTrigger.update)
gsap.ticker.add((time) => { lenis.raf(time * 1000) })
gsap.ticker.lagSmoothing(0)
```

Disable on touch: `const isTouchDevice = window.matchMedia('(hover: none)').matches` — only initialize when `!isTouchDevice`.

---

## Page Transition & Loading Spec

**No preloader.** `font-display: swap` renders text immediately in fallback.

**First load:** Opacity 0→1, `duration: 400ms`, `ease: cubic-bezier(0.0, 0.0, 0.2, 1)`. No vertical movement.

**Route transitions (marketing pages):**
- Exit: opacity 1→0, `150ms`, `cubic-bezier(0.4, 0.0, 1, 1)`
- Enter: opacity 0→1 + y 12px→0, `350ms`, `cubic-bezier(0.0, 0.0, 0.2, 1)`

**Marketing → app shell:** Full crossfade, `400ms`. No slide or scale.

**No route-change loading bar.**

---

## Component Tokens

### Buttons

**Primary CTA:**
```
height:  h-14 (56px) | padding: px-8 | border-radius: rounded-full
bg:      bg-white (marketing) / bg-primary (app)
text:    text-black font-black uppercase tracking-widest text-sm
hover:   brightness-105 scale-[1.02] | active: scale-[0.98]
shadow:  shadow-[0_8px_24px_rgba(255,255,255,0.10)]
```

**Secondary / Ghost:**
```
height:  h-14 | padding: px-8 | border-radius: rounded-full (marketing) / rounded-xl (app)
bg:      transparent | border: border-white/20
hover:   border-white/40 bg-white/5
```

**Standard UI:**
```
height:  h-12 (48px) | padding: px-6 | border-radius: rounded-xl
uses:    .btn-primary (globals.css)
```

### Inputs

```
height:        h-14 (marketing) / h-12 (app)
border-radius: rounded-2xl (marketing) / rounded-xl (app)
background:    rgba(255,255,255,0.04) / var(--input)
border:        rgba(255,255,255,0.10) / var(--border)
placeholder:   rgba(255,255,255,0.30) ← DO NOT use slate-700 (#334155)
focus-ring:    border-violet-500/50 ring-violet-500/20
label:         text-[10px] font-black uppercase tracking-[0.4em] text-white/40
```

### Category Labels (above headings)

```
container: inline-flex items-center gap-2.5 px-4 py-2 rounded-full
           bg-white/[0.03] border border-white/[0.08]
text:      text-[10px] font-black uppercase tracking-[0.4em] text-slate-400
```

### Badges

```
padding: px-2 py-0.5 | border-radius: rounded-full | text: text-xs font-medium
variants: default, secondary, destructive, outline, ghost, link
```

### Dividers

```
marketing: 1px solid rgba(255, 255, 255, 0.08)
app:       1px solid var(--border)
```

### Film Grain Overlay

A fixed noise texture over the entire marketing shell. Signals premium.

```css
.grain-overlay {
  position: fixed;
  inset: 0;
  pointer-events: none;
  z-index: -1;  /* NEVER 1 — use -1 to avoid blocking pointer events */
  opacity: 0.035;
  mix-blend-mode: overlay;
}
@media (prefers-reduced-motion: reduce) {
  .grain-overlay { display: none; }
}
```

Values: `feTurbulence baseFrequency="0.65"`, `numOctaves="3"`. Opacity must not exceed 0.05.

### Scrollbar (Marketing Shell)

```css
[data-marketing-shell] ::-webkit-scrollbar { width: 5px; }
[data-marketing-shell] ::-webkit-scrollbar-track { background: transparent; }
[data-marketing-shell] ::-webkit-scrollbar-thumb {
  background: rgba(155, 77, 255, 0.30);
  border-radius: 9999px;
}
[data-marketing-shell] ::-webkit-scrollbar-thumb:hover {
  background: rgba(155, 77, 255, 0.50);
}
[data-marketing-shell] * {
  scrollbar-width: thin;
  scrollbar-color: rgba(155, 77, 255, 0.30) transparent;
}
```

### Selection Color

```css
::selection {
  background: rgba(155, 77, 255, 0.30);
  color: #FAFAFA;
}
```

---

## Mobile Experience Spec

### Animations — disable on mobile (`hover: none` / `< 768px`)

- GSAP pinned sequences: `pin: !isTouchDevice`, `scrub: isTouchDevice ? false : 1.2`
- Character stagger: replace with `fade-up`
- Magnetic button effects: disable entirely
- Lenis smooth scroll: disable — use native scroll on touch
- Custom cursor: hide (see cursor spec)

```javascript
const isTouchDevice = window.matchMedia('(hover: none)').matches
if (!isTouchDevice) { /* initialize Lenis */ }
```

### Animations — keep on mobile

- Word reveal, fade-up, clip-path line reveals
- Framer Motion viewport reveals with `once: true`
- Framer Motion layout / presence transitions

### Hover states on touch

Cards with hover glow: apply glow **permanently** on mobile. Every hover interaction must have a functional tap equivalent.

---

## Performance Budget

| Metric | Target |
|---|---|
| Lighthouse Performance (desktop) | ≥ 90 |
| Lighthouse Performance (mobile) | ≥ 75 |
| LCP | < 2.5s |
| CLS | < 0.1 |
| INP | < 200ms |

**Bundle splitting (required):**
- Three.js / WebGL: `dynamic(() => import(...), { ssr: false })`
- GSAP plugins: import only in the component that uses them
- Lenis: defer via `useEffect`

**Images:** First visible image gets `priority`. Below-fold images use `loading="lazy"`. WebP or AVIF.

---

## Meta / OG Spec

```typescript
// src/app/(marketing)/layout.tsx
export const metadata: Metadata = {
  title: 'UnFold — Your career, unfolded.',
  description: 'The talent marketplace built for students who want real work and companies who want real talent. No noise. No middlemen.',
  openGraph: {
    title: 'UnFold — Your career, unfolded.',
    description: 'The talent marketplace built for students who want real work and companies who want real talent.',
    images: [{ url: '/og-image.png', width: 1200, height: 630, alt: 'UnFold — Your career, unfolded.' }],
    type: 'website',
  },
  twitter: { card: 'summary_large_image', title: 'UnFold — Your career, unfolded.', images: ['/og-image.png'] },
}
```

**OG image** (`/public/og-image.png`, 1200×630px, static PNG):
- Background: `#09090B`
- UNFOLD wordmark in Satoshi, centered, white
- Radial purple bloom matching `gradient.hero-glow`
- Tagline in Cabinet Grotesk Black: "Your career, unfolded." — white, 32px
- Film grain at 0.035 opacity
- Static file — do not use `next/og` runtime

---

## Hero Copy Direction

**Canonical hero headline:** `Your career, unfolded.`

Three words, a comma, a period. Cabinet Grotesk Black at 11rem. The Cormorant Garamond 300 italic applies to **"unfolded"** — this is the serif accent word.

**Canonical subheadline:** `The talent marketplace built for students who want real work and companies who want real talent.`

**Page title:** `UnFold — Your career, unfolded.`

**Prohibited patterns:**
- Any form of "your career starts here"
- "revolutionize", "supercharge", "game-changing", "seamlessly", "next-level"
- "unlock your potential", "the future of [category]"
- Questions in the hero headline
- Exclamation marks anywhere visible

---

## Known Violations

Fix these file by file. Do not introduce new instances.

| Violation | Location | Fix |
|---|---|---|
| `bg-[#020008]` | error.tsx, loading.tsx, not-found.tsx, register/page.tsx, forget-pass/page.tsx | `var(--marketing-bg)` |
| `bg-[#020203]` | stats-section.tsx, how-it-works.tsx, latest-tasks.tsx | `var(--marketing-bg)` |
| `bg-[#070708]`, `bg-[#0A0A0C]` | how-it-works.tsx | `var(--marketing-bg-secondary)` |
| `#842DFF` | tailwind.config.ts `purple.primary` | Remove — superseded by `#9B4DFF` |
| `text-slate-700` placeholder | login/page.tsx, register/page.tsx | `placeholder:text-white/30` |
| `from-cyan-*` / `to-cyan-*` / `via-cyan-*` | testimonials.tsx, contact/page.tsx, about/page.tsx | Use violet equivalents |
| `tracking-[0.3em]` on input labels | login/page.tsx, register/page.tsx | `tracking-[0.4em]` |
| `rounded-[40px]` hardcoded | Multiple marketing sections | `rounded-3xl` |
| Blur values outside {80px, 120px, 180px} | Multiple components | Round to nearest canonical |
| Scrollbar at 10px | globals.css | Replace with 5px |
