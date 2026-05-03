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
   - [Italics — Prohibited](#italics--prohibited-canonical-2026-04-26)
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
17. [Component Patterns: Marketing Step Process](#component-patterns-marketing-step-process)
18. [Known Violations](#known-violations)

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

### Theme Support Strictness
**CRITICAL:** Under no circumstances should hardcoded hex colors (`#0D0A1A`, `#06030F`) or static dark-mode overrides (`text-white`, `bg-white/5`, `bg-slate-900`) be used in application components. Doing so breaks Light/Dark mode theme switching. 
- **Use Semantic Tokens:** Always use `bg-background`, `bg-muted/10`, `text-foreground`, `text-muted-foreground`, etc.
- **Opacity Modifiers:** Use Tailwind's fractional opacity syntax on semantic tokens (e.g., `bg-primary/10`, `text-muted-foreground/50`) instead of transparent white/black.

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

### Unified Marketing Background (Canonical)

Every section on the marketing page must use this exact 4-layer background system to ensure continuity and spatial depth:

1.  **Base Layer**: `bg-marketing-bg` (#09090B) with a `1px` gradient hairline (`via-white/10`) at the top.
2.  **Bloom Layer**: Ambient radial glows using `bg-violet-600/5` or `10` with `blur-[120px]`. These should be placed strategically behind content to create focus.
3.  **Dot Grid Layer**: 
    - `backgroundImage`: `radial-gradient(circle, white 1px, transparent 1px)`
    - `backgroundSize`: `48px 48px`
    - `opacity`: `0.03`
4.  **Noise Layer**: A fixed SVG noise texture (`feTurbulence`) at `opacity-[0.02]` or `0.03` to add filmic grain and prevent color banding.

```tsx
{/* Canonical Background Implementation */}
<div className="absolute inset-0 bg-marketing-bg overflow-hidden pointer-events-none">
  {/* 1. Hairline */}
  <div className="absolute top-0 inset-x-0 h-px bg-linear-to-r from-transparent via-white/10 to-transparent" />
  
  {/* 2. Blooms */}
  <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-violet-600/5 blur-[120px]" />
  
  {/* 3. Dot Grid */}
  <div 
    className="absolute inset-0 opacity-[0.03]" 
    style={{ backgroundImage: 'radial-gradient(circle, white 1px, transparent 1px)', backgroundSize: '48px 48px' }} 
  />
  
  {/* 4. Noise */}
  <svg className="absolute inset-0 w-full h-full opacity-[0.02] mix-blend-overlay">
    <filter id="noise">
      <feTurbulence type="fractalNoise" baseFrequency="0.65" numOctaves="3" stitchTiles="stitch" />
    </filter>
    <rect width="100%" height="100%" filter="url(#noise)" />
  </svg>
</div>
```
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

### Italics — Prohibited (Canonical, 2026-04-26)

**Italics are banned across the entire product.** This is the law.

This includes:
- No `italic` Tailwind utility, anywhere — marketing, app, auth, admin.
- No `<em>` tags. Use `<strong>` only when semantically required by accessibility; for visual emphasis use weight (`font-bold`, `font-black`) or the violet accent gradient (`bg-gradient-to-r from-violet-400 to-violet-200 bg-clip-text text-transparent`).
- No `<i>` tags for typographic styling (icon-font `<i>` tags are a separate concern and are not used in this codebase — all icons go through `@/lib/icons`).
- No `font-style: italic` in inline `style` props or CSS.
- No `font-serif-accent` Tailwind class. The token still exists in `design-tokens.ts` and `tailwind.config.ts` for legacy reference, but **it must not be applied in any component**. Treat it as a deprecated alias awaiting removal.
- The `Cormorant Garamond` font is no longer loaded as an editorial accent. If it appears in `layout.tsx`, leave it for now — it will be removed in a future cleanup pass — but do not import or reference it from new code.

**Rationale.** The single-italic-word-inside-a-display-headline pattern (the "editorial moment") was a signature for early hero variants but did not scale. Reference HyperSaaS aesthetics — Linear, Stripe, Vercel, Ramp, Raycast — use zero italics. Mixing weights is more disciplined and reads as more confident than mixing styles. Italics in this codebase now read as drift, not intent.

**How to express emphasis without italics:**

| Intent | Old (italic) | New (HyperSaaS) |
|---|---|---|
| Editorial accent on hero | `unfolded.` in italic serif | Violet gradient on `unfolded`, period in accent color |
| Inline emphasis in body | `<em>important</em>` | `<strong>important</strong>` or `<span className="text-white">important</span>` against `text-zinc-400` |
| Quoted phrase | `<em>quote_accent</em>` | Violet→white gradient text or `font-semibold text-white` |
| Brand-name quirk | `*Unfolded*` | `font-black tracking-tight` |

**Audit & enforcement.** A periodic grep is required:

```bash
grep -rn -E "italic|<em>|font-style.*italic|font-serif-accent" src/ \
  --include="*.tsx" --include="*.ts" --include="*.css"
```

Every match is a violation. The expected steady-state is **zero hits** across `src/`.

> Note: This rule supersedes the "Editorial Moments" pattern previously documented here. If older sections of this document or `HISTORY.md` reference italic accents, that text describes a deprecated state and is retained only for archaeological context.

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

- **Standard section:** `py-16` (64px)
- **Hero section:** `pt-24 pb-12` (96px / 48px)
- **Tight section:** `py-12` (48px)

### Section Header Standard (Canonical)

- **Container:** `flex flex-col items-center text-center space-y-6 mb-20`
- **Badge:** `inline-flex items-center gap-2.5 px-4 py-2 rounded-full bg-white/[0.03] border border-white/[0.08]`
- **Headline:** `text-5xl md:text-7xl lg:text-8xl font-black font-display tracking-[-0.03em] text-white leading-[0.9]`
- **Subheadline:** `text-zinc-400 font-medium text-lg md:text-xl max-w-2xl leading-relaxed`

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

### Ambient Glow Stages (Decorative)

Large fixed-dimension glows are used to create "stages" for content. These are **not** layout containers and must remain `pointer-events-none`.

| Stage Size | Token Reference | Use Case |
|---|---|---|
| `800px - 1200px` | `stage.xl` | Background for Hero or large feature sections |
| `400px - 600px` | `stage.lg` | Subsection highlights |
| `200px - 300px` | `stage.md` | Card-level hover glows |

Using fixed pixels for decorative glows ensures consistent blur density across different screen resolutions, preventing the "muddy" look of scaled percentage-based gradients.

### Premium Navbar Transition (Canonical)

Both Marketing and App navbars implement a smooth transition to maximize vertical space and signal premium quality while remaining full-width.

- **Initial State (ScrollY < 20):** Full width, `bg-transparent`, `border-transparent`.
- **Scrolled State (ScrollY >= 20):** 
  - **Surface:** `bg-background/80` (app) or `bg-marketing-bg/80` (marketing) with `backdrop-blur-xl`.
  - **Border:** `1px solid var(--border)` at bottom.
  - **Shadow:** `shadow-sm` for subtle lift.

---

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
default:   [0.16, 1, 0.3, 1]   ← ALL primary animations use this
enter:     [0.0, 0.0, 0.2, 1]
exit:      [0.4, 0.0, 1, 1]
navExpand: [0.4, 0.0, 0.2, 1]  ← HyperSaaS symmetrical easeInOut for expanding/collapsing pills (0.4s)
spring:    { type: 'spring', stiffness: 500, damping: 35 }
navSpring: { type: 'spring', bounce: 0.15, duration: 0.5 } ← Zero-bounce layout spring for nav active states
dramatic:  [0.22, 1, 0.36, 1]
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

## Branding Unification (Canonical)

To maintain a premium, editorial feel, the logo and core navigation typography must remain consistent across all platform entry points (Marketing & Student Shells).

### Logo Standards (`UnfoldLogo`)
- **Navbars**: `size={16}` | `markWrapper`: `38px x 38px`.
- **Footers**: `size={14}` | `markWrapper`: `26px x 26px`.
- **Animation**: Smooth spring transition (`bounce: 0.35`) with a subtle hover rotation (`-8deg`).

### Typography Standards
- **Nav Links (Pill)**: `text-sm font-semibold`.
- **Footer Headers**: `text-[10px] font-black uppercase tracking-[0.4em]`.
- **Footer Links**: `text-sm` with subtle horizontal hover offsets.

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

### Canonical touch-device hook

Use `useIsTouchDevice()` from `src/lib/hooks/use-is-touch-device.ts` — never re-implement `matchMedia('(hover: none)')` inline. The hook is SSR-safe, listens for `change` events, and is the single source of truth for "is the user on a pointer-less device." Pair it with `useReducedMotion()` from `framer-motion` (or `src/lib/hooks/use-reduced-motion.ts`); both must be respected.

```tsx
const isTouch = useIsTouchDevice();
const shouldReduceMotion = useReducedMotion();
const disableMouseEffects = isTouch || !!shouldReduceMotion;
```

### Animations — disable on touch (`hover: none`)

- **3D tilt** (`useMotionValue` → `rotateX`/`rotateY`): force `rotateX: 0, rotateY: 0` and no-op the `onMouseMove`/`onMouseLeave` handlers.
- **MagneticButton**: render children directly (`isTouch ? React.Fragment : MagneticButton`) — do not wrap.
- **Mouse-position radial glows** (`radial-gradient(... var(--mouse-x) ...)`): omit the layer entirely on touch.
- **Parallax via `useScroll`/`useSpring`**: feed static values (`y: 0`, `scale: 1`) instead of MotionValues.
- **`filter: blur(10px)` AnimatePresence variants**: replace with simple fade/translate — blur is GPU-prohibitive on mid-range mobile.
- **Auto-play progress rings** (`<motion.circle pathLength>`): hide on touch.
- **GSAP pinned sequences**: `pin: !isTouchDevice`, `scrub: isTouchDevice ? false : 1.2`.
- **Character stagger**: replace with `fade-up`.
- **Lenis smooth scroll**: disable — use native scroll on touch.
- **Custom cursor**: hide (see cursor spec).

### Animations — keep on touch

- Word reveal, fade-up, clip-path line reveals.
- Framer Motion viewport reveals with `once: true`.
- Framer Motion layout / presence transitions (without blur filters).
- SVG sequence animations (typed lines, verification pings, bar fills) — these are the payoff of payoff sections like `github-ats`.

### Hover states on touch

Cards with hover glow: apply glow **permanently** on mobile, or use `aria-pressed` to drive an "active" state. Every hover-only interaction must have a tap-equivalent. Hover-only CTAs (e.g. an `Apply` button that slides in on `group-hover`) must render an always-visible mobile variant via `md:hidden` / `hidden md:flex` paired siblings.

### Layout discipline (canonical)

**Two-column marketing sections must not collapse on mobile.** The desktop reading order — narrative left, artifact right — is preserved at all breakpoints by forcing the grid at every breakpoint and scaling internal spacing/typography instead.

```tsx
// ✓ Correct: side-by-side preserved at all widths
<div className="grid grid-cols-12 gap-4 md:gap-12 lg:gap-20">
  <div className="col-span-5">{/* narrative */}</div>
  <div className="col-span-7">{/* artifact */}</div>
</div>

// ✓ Also correct: percent grid
<div className="grid grid-cols-[45%_55%] gap-4 md:gap-12 lg:gap-16">

// ✗ Wrong: collapses to stack
<div className="grid grid-cols-1 lg:grid-cols-12">
```

This rule applies to `how-it-works.tsx`, `github-ats-section.tsx`, and any future "narrative + visual" pairing. Single-column layouts (testimonials image-card, ecosystem bento, gamification grid) may stack/reflow naturally — the rule is about explicit narrative+artifact pairings, not all grids.

### Responsive scale tokens (canonical)

These are the project-wide responsive ramps. Memorize them; do not invent new ones:

| Element | Mobile | Tablet (md) | Desktop (lg+) |
|---|---|---|---|
| Section padding | `py-16` | `py-16 md:py-24` | (same) |
| Container px | `px-4` | `px-4 md:px-6` | (same) |
| Section header h2 | `text-3xl sm:text-4xl` | `md:text-5xl` | `lg:text-6xl` |
| Hero h1 | `text-5xl sm:text-6xl` | `md:text-8xl` | `lg:text-[11rem]` |
| Body lead | `text-sm md:text-xl` | (same) | (same) |
| Body | `text-xs md:text-base` | (same) | (same) |
| CTA button | `h-12 md:h-14` | (same) | (same) |
| Button text | `text-xs md:text-sm` | (same) | (same) |
| Card padding | `p-3 md:p-7` or `p-4 md:p-8` | (same) | (same) |
| Card radius | `rounded-2xl md:rounded-3xl` | (same) | (same) |
| Uppercase label | `text-[9px] md:text-[10px]` | (same) | (same) |
| Uppercase tracking | `tracking-[0.3em] md:tracking-[0.4em]` | (same) | (same) |
| Icon (UI) | `size={12}` (mobile) | `md:size={14}` | (same) |
| Badge gap | `gap-2 md:gap-2.5` | (same) | (same) |
| Section header mb | `mb-10 md:mb-20` | (same) | (same) |

Mobile CTAs default to **full width** (`w-full sm:w-auto`) with vertical stacking (`flex-col sm:flex-row`).

### Section-specific mobile rules

- **`hero.tsx`**: drop `mt-40` to `mt-16 md:mt-40` for the metrics grid; CTAs full-width on touch.
- **`how-it-works.tsx`**: 5/7 grid preserved; right-column visual is `aspect-square` at all widths; decorative `-top-10 -right-10` corner brackets `hidden md:block` to prevent horizontal overflow.
- **`github-ats-section.tsx`**: 45/55 grid preserved; Replay CTA stacks below primary on mobile; SVG card scales naturally inside its column via `viewBox`.
- **`testimonials.tsx`**: drop `min-h-screen` on mobile (use `py-16 md:min-h-screen`); image card height `h-[60vh] sm:h-[70vh] md:h-150`.
- **`latest-tasks.tsx`**: hide `Clock` metadata via `hidden md:flex` to fit narrow rows; render an always-visible `md:hidden` Apply button instead of the hover-slide variant.
- **`ecosystem-grid.tsx`**: drop `auto-rows-[240px]` on mobile (cards become natural-height); "Explore" footer is `opacity-100` on touch (no hover dependence).
- **`gamification-section.tsx`**: grid is `grid-cols-2 md:grid-cols-3 lg:grid-cols-5` — never `grid-cols-1` on mobile.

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

## Component Patterns: Marketing Step Process

The "How it Works" section implements a high-fidelity vertical step process designed to bridge logic and visual depth.

### 1. The Container Grid
- **Desktop**: `grid-cols-12` with a `7/5` or `6/6` split. `items-stretch` ensures the step list and the visual mockup maintain equal height.
- **Gap**: `tokens.spacing['3xl']` (64px) for desktop, reducing to `xl` (32px) for mobile.
- **Justification**: `justify-start` to pull content leftward, preventing disconnected voids between columns.

### 2. Equal-Dimension Interactive Cards
- **Structure**: Cards must occupy identical widths within their column.
- **Logic**: Use `min-width: 0` on both the card and the internal text containers to prevent overflow expansion.
- **Shared Layout Transition**: The active state is indicated by a floating background `motion.div` with a unique `layoutId`. This allows the "active bubble" to slide smoothly between steps rather than snapping.
- **Padding**: `tokens.spacing.lg` (24px) for substantial internal breathing room.

### 3. Visual Mockup (Right Column)
- **Min-Height**: `520px` on desktop to ensure visual weight.
- **Aspect Ratio**: `aspect-square` with `max-w-[520px]` to maintain sharpness across resolutions.
- **Responsive**: Switches to `col-span-12` on mobile, appearing below the step list with `min-height: auto`.

### 4. Accessibility
- All step triggers must be `button` elements with `aria-pressed` reflecting the current state.
- Interactive cards must handle `MagneticButton` logic on pointer devices but fallback to standard touch interactions.

---

## Known Violations

Fix these file by file. Do not introduce new instances.

| Violation | Location | Fix |
|---|---|---|
| `bg-[#020008]` | error.tsx, loading.tsx, not-found.tsx, register/page.tsx, forget-pass/page.tsx | `var(--marketing-bg)` |
| `bg-[#020203]` | stats-section.tsx, how-it-works.tsx, latest-tasks.tsx | `var(--marketing-bg)` |
| `bg-[#070708]`, `bg-[#0A0A0C]` | how-it-works.tsx | `var(--marketing-bg-secondary)` |
| `#9B4DFF` | tailwind.config.ts `purple.primary` | Remove — superseded by `#9B4DFF` |
| `text-slate-700` placeholder | login/page.tsx, register/page.tsx | `placeholder:text-white/30` |
| `from-cyan-*` / `to-cyan-*` / `via-cyan-*` | testimonials.tsx, contact/page.tsx, about/page.tsx | Use violet equivalents |
| `tracking-[0.3em]` on input labels | login/page.tsx, register/page.tsx | `tracking-[0.4em]` |
| `rounded-[40px]` hardcoded | Multiple marketing sections | `rounded-3xl` |
| Blur values outside {80px, 120px, 180px} | Multiple components | Round to nearest canonical |
| Scrollbar at 10px | globals.css | Replace with 5px |
| Any `italic` / `<em>` / `font-serif-accent` usage | Anywhere in `src/` | Remove entirely — see Italics — Prohibited |

---

## Component Standards

> These rules apply to every component in `src/components/`. They are enforced as of 2026-04-25.

### 2A — Component Architecture Rules

Every component must follow this contract:

- Props are typed with a TypeScript interface named `[ComponentName]Props`
- All style variants are driven by a `variant` prop — never separate components per variant
- All size variants are driven by a `size` prop
- `className` is always accepted and always applied last so it can override
- `asChild` pattern is used wherever the rendered element type should be flexible
- No component hardcodes copy — all user-facing strings are props with sensible defaults
- Loading, error, and empty states are handled inside the component, not by the parent

**Standard prop naming:**

| Prop | Type | Purpose |
|------|------|---------|
| `variant` | string union | Visual style variant |
| `size` | `'sm' \| 'md' \| 'lg'` | Size scale |
| `isLoading` | boolean | Loading state |
| `isDisabled` | boolean | Disabled state (alias for `disabled` on custom components) |
| `label` | string | Primary visible label |
| `description` | string | Secondary descriptive text |
| `icon` | ReactNode | Icon element |
| `href` | string | When a component can render as a link |

### 2B — Interactive State Rules

Every interactive component must implement all states below, or document why one does not apply:

| State | Spec |
|-------|------|
| **Default** | Resting state |
| **Hover** | `duration-fast` (150ms), `easing-industrial`; always includes a subtle transform or glow — never color-only |
| **Focus-visible** | Keyboard focus ring using `ring-ring/50 ring-[3px]`; never removed |
| **Active / Pressed** | `scale-[0.98]` + reduced glow; `duration-fast` |
| **Loading** | Spinner or skeleton; layout does not collapse or shift |
| **Disabled** | `opacity-50 pointer-events-none cursor-not-allowed`; no hover state fires |
| **Error** | Destructive color variant; error message appears below using `text-destructive text-sm` |

**Tailwind classes for interactive base:**
```
active:scale-[0.98]
transition-[color,box-shadow,transform,background-color]
duration-fast
disabled:pointer-events-none
disabled:opacity-50
focus-visible:border-ring
focus-visible:ring-ring/50
focus-visible:ring-[3px]
```

### 2C — UX Writing & Human-First Copy

UnFold prioritizes clear, conversational, and deeply human UI copy. We reject the "AI/Robotic" terminal aesthetic in favor of a premium, approachable experience.

#### The UX Writing Standard

**Role & Tone:** 
You are an expert UX Writer. Your goal is to write clear, conversational, and deeply human UI copy. The tone should be friendly, approachable, and straightforward. 

**Strict Anti-Jargon Rules:**
1. **Zero "AI/Robotic" Language:** Never use terms like "Nodes," "Protocols," "Engines," "Modules," "Initiate," or "Task-specific." 
2. **Speak Plain English:** Write exactly how a human would speak to a user. Use everyday language. 
3. **Be Direct and Simple:** If a user needs to cancel, the button should say "Cancel," not "Terminate Protocol." If there are custom questions, call them "Custom Questions," not "Inquiry Engine Nodes."
4. **Clarity Over Cleverness:** Prioritize making the interface instantly understandable. Do not try to make it sound "techy" or futuristic.
5. **Audit Every Text Layer:** Do not stop at headings, buttons, or navigation links. You must deeply audit and rewrite ALL user-facing text, including:
   - Paragraphs and body text
   - Descriptions and subtext under headings
   - Form placeholders (e.g., inside `<input>` or `<textarea>`)
   - Helper text and tooltips
   - Empty states (e.g., "No tasks found" instead of "Task array null")
   - Toast notifications and success/error messages

**Context for this project:**
Keep headings simple (e.g., "Questions", "Details") and helper text highly practical (e.g., "Answer the questions below" instead of "Responses to task-specific technical inquiries").

#### Before & After Examples

| Bad / Robotic (Do Not Use) | Natural / Human (Use This) |
| :--- | :--- |
| Inquiry Engine Nodes | Custom Questions / Form Fields |
| Responses to task-specific technical inquiries. | Please answer the questions below. |
| Initiate Cancellation Protocol | Cancel |
| Mandatory | Required |
| Establish Connection | Connect |
| User Input Modification Module | Edit Profile |
| Please input parameters to initialize the user verification sequence. | Enter your details to verify your account. |
| Deploy the execution matrix for the selected task objective. | Assign this task to your team. |
| Mission fleet synchronized successfully. | Your tasks have been updated. |
| Utilize this module to specify talent parameters and filter the student registry. | Use these filters to find the right students for your role. |

#### Structural Copy Rules

| Context | Rule | Example |
|---------|------|---------|
| CTAs | Verb-first, present tense, specific | "Start building" ✓ / "Get started" ✗ |
| Navigation | Combine related links into Dropdowns (e.g., Talent, Create) to minimize horizontal sprawl | "Talent ▾" (Applicants, Find Talent) |
| Labels | Title case for navigation; sentence case for everything else | "Browse Tasks" / "Full name" |
| Placeholders | Examples, not instructions | `you@company.com` ✓ / `Enter your email` ✗ |
| Error messages | Human, non-technical, actionable | "That email is already in use — try signing in instead" |
| Empty states | Headline + one-line description + one CTA | Required |
| Loading states | Say what is loading | "Fetching your workspaces..." ✓ / "Loading..." ✗ |
| Tooltips | One sentence maximum, no period at the end | |
| Confirmation dialogs | State the consequence; destructive action is red; cancel is ghost | |

### 2D — Vocabulary & Glossary

To maintain a consistent and professional tone, UnFold uses a strict vocabulary for all user-facing copy. Inconsistencies (e.g., calling a company a "partner" in one place and a "brand" in another) are prohibited.

#### Standard Terms

| Context | Preferred Term | Avoid (Do Not Use) | Rationale |
| :--- | :--- | :--- | :--- |
| **Hiring Entity** | **Company** | Partner, Client, Enterprise, Brand, Business | Unifies the B2B side under one professional term. |
| **Primary User** | **Student** | Talent, Candidate, Applicant, User | Maintains focus on the core audience. |
| **Value Unit** | **Task** | Mission, Project, Challenge, Assignment | Simplifies the primary platform action. |
| **Long-Term Unit** | **Project** | Big Project, Enterprise Project, Mega Task | Simplifies terminology for long-term collaboration. |
| **Engagement** | **Application** | Submission, Proposal, Protocol | Standardizes the entry process. |
| **User Space** | **Dashboard** | Portal, HQ, Command Center, Nexus, Mission Control | Uses familiar, low-friction terminology over sci-fi jargon. |
| **Task Payment** | **Pay** | Compensation, Remuneration, Stipend, Salary | Plain English. "Compensation" is HR jargon. "What does it pay?" is how humans ask this. |

#### Usage Rules
1. **Company is Company:** Never refer to a hiring entity as a "Partner" unless specifically discussing a strategic business partnership.
2. **Find Talent Exception:** The "Find Talent" page and navigation labels are exempt from the "Student is Student" rule, as they refer to the sourcing of talented students.
3. **Student is Student:** In all other contexts, use "Student" instead of "Talent" (e.g., "Student Dashboard" ✓ / "Talent Dashboard" ✗).
4. **Tasks are Tasks:** Do not use "Mission" or "Project" for short-term work units. "Project" is reserved for long-term, multi-task student work.
5. **Pay is Pay:** Always use "Pay" for what a student earns from a task — never "Compensation", "Stipend", or "Remuneration". The API field `compensation` is internal and exempt from this rule.

### 2E — Icon System Rules

- **One source only**: `src/lib/icons.ts` — import from here, never directly from `lucide-react`
- **One library only**: Lucide React (`lucide-react` ^0.575.0)
- **Icon sizes**: 12px (inline text), 16px (default UI), 20px (prominent UI), 24px (large UI), 32px+ (decorative)
- Icons always use `currentColor` — never hardcoded fill colors
- Icons used as button icons: `aria-hidden="true"` on the icon; `aria-label` on the button
- Icons inline in text: explicit `width` and `height` matching surrounding `font-size`

### 2F — Animation Behavior Rules

| Component class | Spec |
|----------------|------|
| Modals / Sheets / Drawers | Fade + scale 0.95→1 on enter, reverse on exit. `duration-normal` (300ms). `ease-enter` / `ease-exit` |
| Dropdowns / Popovers | Fade + `translate-y-1→0` on enter. `duration-fast` (150ms). `ease-enter` |
| Toasts | Slide in from anchor edge. `duration-normal`. Spring easing |
| Page transitions | Fade only — no slides, no scales. `duration-slow` (500ms) |
| Skeleton loaders | Pulse using `surface2`/`surface3`. Never accent color |
| Card hover lift | `translateY(-2px)` + increased glow. `duration-fast` |
| Button hover glow | `box-shadow` → `glow-sm` token. `duration-fast` |
| Accordion | CSS `grid-template-rows` height animation. `duration-normal` |
| Number counters | Count-up animation. `duration-cinematic` (800ms) |
| Disabled states | No animation |

**`prefers-reduced-motion` rule**: every animation component must check `useReducedMotion()` from `src/lib/hooks/use-reduced-motion.ts`. When reduced motion is preferred, skip all transitions and display final state immediately.

---

## Component Standardization Log

**Date:** 2026-04-25

**Components audited:** 20 (all files in `src/components/`)

**Components restructured:**
- `breadcrumb.tsx` → `src/components/navigation/breadcrumb.tsx`
- `protected-route.tsx` → `src/components/layout/protected-route.tsx`
- `image-carousel.tsx` → `src/components/ui/image-carousel.tsx`

**Components modified:**
- `ui/button.tsx` — added `isLoading`, `isDisabled`, `active:scale-[0.98]`, hover glow on default variant
- `ui/input.tsx` — added `size` prop (sm/md/lg via CVA), `isDisabled`
- `ui/card.tsx` — added `variant` prop (default/interactive/glow/ghost via CVA)
- `ui/badge.tsx` — added `accent` variant
- `ui/spinner.tsx` — replaced `react-loader-spinner` ThreeDots with lucide `Loader2`
- `common/odometer.tsx` — wired `useReducedMotion()` hook

**New files created:**
- `src/lib/icons.ts` — single-source icon export for all lucide icons in the project
- `src/lib/hooks/use-reduced-motion.ts` — `prefers-reduced-motion` hook
- `src/components/navigation/breadcrumb.tsx` — token-aligned, accessible
- `src/components/layout/protected-route.tsx` — destructive tokens, copy fix
- `src/components/ui/image-carousel.tsx` — token-aligned, accessible

**Icon migrations performed:** 53 files migrated from `lucide-react` direct import to `@/lib/icons`

**Copy violations fixed:**
- `protected-route.tsx`: "Return to Home" → "Go to homepage" (verb-first)
- `protected-route.tsx`: "Authorizing Session" → "Authorizing session" (sentence case)

**Components flagged as missing (not yet implemented):**
- Modal / Sheet / Drawer
- Alert / Banner
- Skeleton / Progress
- EmptyState
- Pagination

**Compliance status by category:**

| Category | Status | Notes |
|----------|--------|-------|
| Primitives (Button, Input, Badge, Card, Avatar, Carousel, Dropdown, Field, Label, Separator, Spinner) | ✅ Compliant | All interactive states, tokens, icon source |
| Feedback (Toaster/Sonner) | ✅ Compliant | Lucide icons, theme-aware |
| Navigation (Breadcrumb, NavigationMenu) | ✅ Compliant | Token colors, aria labels |
| Common (Odometer, ThemeToggle) | ✅ Compliant | Reduced motion wired |
---

## Marketing Page Audit Log

**Date:** 2026-04-26

**Objective:** Anti-generic visual pass, copy rewrite, and design system compliance across the entire landing page.

**Jobs performed:**
1. **Visual Pass:** Restricted gradients to Violet/Neutral, broke perfect symmetry in spacing, scaled typography (Hero @ 11rem), and standardized all buttons (h-14, rounded-full) and badges.
2. **Compliance:** Replaced hardcoded hex values (violet/cyan/emerald/amber) with canonical tokens. Removed all misuse of Satoshi font from UI text. Purged all italics per user feedback.
3. **Audit:** Cut redundant proof points, removed generic marketing fluff, and sharpened the narrative arc.
4. **Copy Rewrite:** Every line rewritten to be sharp, human, and outcome-first (Confident & Direct voice).

**Sections audited & modified:**
- `hero.tsx`: Typography scale 11rem, removed italics, standardized magnetic buttons.
- `company-ticker.tsx`: [UPDATE] Restored 'Trusted by top companies' badge and compact headline. Standardized padding to `py-32`. Maintained 'Subtle Void' ticker row aesthetic with monochrome logos and edge masking.
- `unified-feature-section.tsx`: Purged emerald/amber/blue accents, mapped to `accent` token, sharpened copy.
- `browse-sections.tsx`: Removed italics, mapped all bento colors to Violet variants, sharpened industrial headers.
- `latest-tasks.tsx`: Sharpened copy ("Production Tickets"), standardized badge hierarchy.
- `github-ats-section.tsx`: Removed Satoshi misuse, fixed accent-light tokens, sharpened proof points.
- `gamification-section.tsx`: Fixed font-display violations, standardized rarity to Violet/Neutral glows.
- `testimonials.tsx`: Purged non-violet accents, sharpened quotes to be specific/earned, simplified background complexity.
- `bottom-cta.tsx`: Locked headline compliance ("Stop applying. Start working."), removed italics/gradients.
- `ecosystem-grid.tsx`: [NEW] Merged `browse-sections.tsx` and `unified-feature-section.tsx` into a single high-performance bento grid. Integrated `playTick`/`playClick` audio and grounded in real app routes. Headlines removed for a streamlined bento-first view.
- `stats-section.tsx`: [UPDATE] Converted emerald icon to violet-400. Reduced padding to `py-16`.
- **GLOBAL**: Reduced all section padding from `py-32` to `py-16` (halved) to prevent excessive whitespace between content blocks. Updated Hero to `pt-24 pb-12`. Standardized premium gradient dividers between all sections.
- **AUTH PAGES**: [AUDIT COMPLETE] Full refactor of `/login`, `/register`, `/forget-pass`, and `/team/join`. Purged italics, implemented `Field` primitives, and unified under the 4-layer spatial background system.
- **STUDENT SIGNUP**: [NEW] Implemented a 4-step progressive registration flow. 
    - **Step 0-1 (Required)**: Identity and Security. 
    - **Step 2-3 (Optional)**: Professional Persona (LinkedIn, GitHub, Title, Bio) and Academic Details (School, Skills). 
    - **Skip Mechanism**: Explicit "Skip for now" links on all optional steps to maintain a low-friction, premium onboarding experience.
    - **Sequential Persistence**: Integrated with `profile.services.ts` to ensure all data is persisted to the database immediately after account creation.
- **UPCOMING**: Dashboard Surface Precision Audit (Target: `(pages)/student` and `(pages)/company`).
- `gamification-section.tsx`: [UPDATE] Reduced excessive spacing to comply with standard section padding. Adjusted card aspect ratios and rarity colors (Rare: Blue, Legendary: Gold) per user request.
- **Background Unification**: [UPDATE] Unified all 8 marketing sections to use a consistent subtle dot pattern (48px, 0.03 opacity) and ambient violet glows. Removed inconsistent 3D grids and complex starfields.

**Compliance status:**
- **Single Accent Discipline:** ✅ Compliant.
- **Italics Prohibition:** ✅ Compliant (Verified via Grep in `(marketing)` and `(auth)`).
- **Typography Scale:** ✅ Compliant.
- **Spacing Standards:** ✅ Compliant.
- **Background Uniformity**: ✅ Compliant (Marketing & Auth unified).
- **Interactive Audio:** ✅ Compliant.
- **Form Primitives**: ✅ Compliant (Auth pages transitioned to `<Field />`).

