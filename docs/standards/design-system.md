# UnFold Design System & HyperSaaS Guidelines

# UnFold Developer Guide

This document is a unified reference for the UnFold project containing design tokens, architecture details, agent handoffs, and project history.

# 1. Design System
## Aesthetic: Industrial Luxury

This document defines the visual language and structural foundations for the **UnFold** project. Our goal is to achieve the "industrial luxury" aesthetic synonymous with Vercel and Stripe—focusing on mathematical precision, high-contrast typography, and refined depth.

---

## 1. Foundations

### Color Palette
We use a monochromatic core with a high-saturation **Violet** accent.

| Layer | HEX | Usage |
| :--- | :--- | :--- |
| **Marketing BG (Base)** | `#09090B` | Zinc-950 base for all marketing sections. |
| **Marketing BG (Surface)**| `#111113` | One step up — used for alternating sections. |
| **Marketing BG (Raised)** | `#1A1A1E` | Card surfaces and feature blocks. |
| **Accent (Primary)** | `#9B4DFF` | "Electric Violet" for interactive accents. |
| **Accent (Glow)** | `rgba(124,34,255,0.28)` | Hero/Section radial bloom. |
| **Border (Subtle)** | `rgba(255,255,255,0.08)` | Standard 1px marketing borders. |
| **Border (Gradient)** | `linear-gradient` | Premium 3D-ring effect for cards. |

**Semantic States:**
- **Success:** `#10B981` (Emerald)
- **Warning:** `#F59E0B` (Amber)
- **Error:** `#EF4444` (Rose)
- **Info:** `#3B82F6` (Blue)

### Color-Mix Strategy (Dynamic Components)
For components with varied accent colors (e.g., Task Cards, Badges), we use the `color-mix` CSS function to derive "soft" backgrounds and borders from a single base HEX:
- **Soft BG:** `color-mix(in srgb, var(--accent) 8%, transparent)`
- **Border:** `color-mix(in srgb, var(--accent) 20%, transparent)`
- **Glow:** `color-mix(in srgb, var(--accent) 15%, transparent)`
This ensures theme-compliance and visual harmony without hardcoding dozens of variants.

### Elevation & Depth
Depth is created using **1px borders** and **layered shadows** rather than color shifts.
- **Flat:** `border border-white/5`
- **Raised:** `border border-white/10 shadow-[0_8px_30px_rgb(0,0,0,0.12)]`
- **Floating:** `border border-white/20 bg-white/5 backdrop-blur-xl shadow-2xl`
- **Marketing Shell:** Every marketing layout must have `data-marketing-shell` on its root `div` to sync viewport chrome and background behavior.

---

## 2. Typography

We use **DM Sans** as our primary typeface for its geometric clarity and readability.

### Type Scale (1.250 Major Third)
Mathematical scaling ensures a hierarchy that feels intentional.

| Level | Size | Weight | Tracking | Usage |
| :--- | :--- | :--- | :--- | :--- |
| **Display** | 128px | 800 (ExtraBold) | `-0.04em` | Hero headings |
| **Heading 1** | 96px | 800 (ExtraBold) | `-0.03em` | Main section titles |
| **Heading 2** | 64px | 700 (Bold) | `-0.02em` | Sub-sections |
| **Heading 3** | 32px | 600 (Semi Bold) | `-0.01em` | Card titles |
| **Body (LG)** | 18px | 200 (Light) | `-0.01em` | Featured text |
| **Body (MD)** | 16px | 200 (Light) | `normal` | Default paragraph |
| **Caption** | 10px | 800 (ExtraBold) | `0.4em` | MODULE // Labels |

---

## 3. Grid & Spacing

All spacing must be a multiple of **8px**.

- **4px (0.5u):** Tiny gaps, internal padding.
- **8px (1u):** Standard component padding.
- **16px (2u):** Standard section gutter.
- **32px (4u):** Layout spacing between items.
- **64px (8u):** Vertical section spacing.
- **128px (16u):** Large layout breaks.

---

## 4. Component Library

### Buttons
Refined geometry with subtle interactions.
- **Border Radius:** `12px` or `14px` (Modern rounded corner).
- **Primary (Light/App Default):** Background `#842DFF`, hover brightness increase, 1px top highlight.
- **Primary (Dark/App Mode):** Background `#C39DFF`, hover brightness increase, 1px top highlight.
- **Ghost:** Border `white/10`, hover `bg-white/5`.
- **Interaction:** `active:scale-95` (Haptic feel).

### Inputs
Minimalist and high-contrast.
- **Base:** `bg-white/5 border-white/10`.
- **Focus:** `border-violet-500/50 shadow-[0_0_20px_rgba(132,45,255,0.15)]`.
- **Placeholder:** `text-slate-500`.

### Cards
Interactive "containers" for information.
- **Strategy:** Use `hover:border-white/20` and `transition-all` over `500ms`.
- **Glassmorphism:** Use `backdrop-blur-xl` for floating elements to create depth.

### Layout Wrappers (SmoothPageWrapper)
- **Purpose:** Universal entry animation and background grid for all authenticated pages.
- **Visuals:** 40px technical grid (linear-gradient), subtle 10px slide-up transition, and fixed ambient glows.
- **Stability:** Uses `overflow-x-hidden` and `min-h-full` to prevent "infinity scroll" bugs and ensure proper layout growth.

### Data Visualization (Odometer)
- **Purpose:** High-fidelity, industrial-luxury numeric counters.
- **Visuals:** Smooth per-digit transitions with eased motion. Used for Task counts, XP, and Success scores.

---

## 5. Motion & Interaction

### Motion Libraries
- **GSAP + ScrollTrigger:** Used for all scroll-driven choreography (scrub, pin, stagger, 3D card entry).
- **Framer Motion:** Used for hover/tap micro-interactions, layout transitions, and simple `AnimatePresence`.

### Easing Curves
- **Industrial Ease:** `cubic-bezier(0.16, 1, 0.3, 1)` (Standard).
- **GSAP Smooth:** `power4.out` (For reveals).
- **GSAP Snap:** `back.out(1.7)` (For bouncy entries).

### 3D Perspective Standards
We use CSS 3D transforms coupled with GSAP for depth:
- **Hero Perspective:** `1200px` (Deeper focus).
- **Section Perspective:** `1000px` (Standard depth).
- **Card Tilt:** `rotateX`/`rotateY` max `10deg` with `translateZ(20px)` on hover.

### Page Entry (GSAP Character Reveal)
1. **Per-character stagger:** Words reveal with `rotateX(-80deg) → 0` and `y: 110% → 0`.
2. **Scrub Exit:** As user scrolls away, Hero content dissolves with `scale`, `blur`, and `z-push`.

---

## 6. Implementation Guide (The "UnFold" Rulebook)

1. **Avoid Pure Black:** Use `#09090B` (Zinc-950) as the marketing base. It feels cleaner and more modern.
2. **Respect the Grid:** All spacing (margin/padding) must be a multiple of 8px.
3. **3D Choreography:** Use GSAP ScrollTrigger to coordinate multi-element entrances.
4. **Text as Motion:** Headlines should be split into characters/words for staggered reveals.
5. **Subtle Depth:** Use `perspective` and `preserve-3d` to make cards feel physical, not flat.
6. **Interaction Feedback:** Every button should have a `MagneticButton` wrapper or a haptic scale effect.
7. **Executive Precision:** For company dashboards, prioritize compact "Command Headers" over oversized heroes. Focus on surgical alignment and high-density metric side-cars.
8. **Theme Contrast Safety:** Use global `outline` and `ghost` variants carefully. Ensure `hover:text-accent-foreground` is respected to avoid unreadable white-on-light or dark-on-dark text.


# 2. Architecture Reference

> This document explains **why** the project is structured the way it is. It is written for a fresh AI or engineer who needs system-level understanding without re-scanning the codebase.

---

## Theme System

The app uses `next-themes` with `attribute="class"` and `defaultTheme="dark"`. The `.dark` class is applied to `<html>` and drives CSS variable overrides in `globals.css`.

| Context | Mode | Navbar |
|---|---|---|
| `/student/*`, `/company/*` | Theme-aware (light default → toggle) | `student-navbar.tsx` or `company-navbar.tsx` |

**Color tokens** — defined in `globals.css` as CSS custom properties on `:root` (light) and `.dark`:
- Light: `#F8F9FC` background, `#0F172A` foreground, `#FFFFFF` card
- Dark: `#020008` background, `#ffffff` foreground, `#0A0A0C` card
- Primary is mode-aware: light app mode uses `#842DFF`, dark app mode uses `#C39DFF`, while semantic colors (`--success`, `--warning`, `--error`) stay shared.

**Navbar Behavior:**
- **Marketing Navbar (`fixed`):** Always overlays the Hero section with `bg-transparent` at scroll 0. Must have `data-marketing-top-nav` attribute.
- **App Navbars (`sticky`):** Used in dashboards to maintain layout flow while keeping navigation accessible.

The `ThemeToggle` component lives in `student-navbar.tsx` or `company-navbar.tsx` only — marketing pages are intentionally always dark and have no toggle.

---

## Agent Operating Rules For This Work

1. Do not make broad refactors and security changes in one PR.
2. Ship in small slices:
   - Slice A: security/access
   - Slice B: route/layout integrity
   - Slice C: theme/perf/CI
3. For every slice:
   - include before/after behavior notes,
   - include risk and rollback notes,
   - update docs in same change.

---

## Definition of "HyperSaaS Pass"

The project can be considered HyperSaaS-ready when:

- protected namespaces are enforced server-side,
- role routing is centralized and consistent,
- auth tokens are not exposed to JS runtime storage,
- layout ownership has no pathname/CSS hide hacks,
- token-first styling is consistent,
- CI quality gates exist and run on every PR.


# 4. Project History

> Running log of major decisions, refactors, and milestones. Each entry is dated and briefly explains the **why**, not just the **what**. Append new entries at the top.

---

## Current Status

- **Project:** UnFold — graduation project, two-sided talent marketplace (students ↔ companies)
- **Stack:** Next.js 16 (App Router) · TypeScript 5 · Tailwind CSS 4 · NextAuth v4 (JWT) · custom Express backend at `localhost:5001`
- **Team:** Shared project (multiple contributors working on different sections)
- **Recent work:** Company Dashboard "Executive Command" Refactor + Global SmoothPageWrapper Implementation + Odometer Consolidation.
- **Branch:** `feature/home-page`

---

## 2026-04-25: Company Dashboard & Global Theme Stability (Executive Pass)
- **Problem:** Company dashboard was inconsistent and used hardcoded dark colors. Global transitions were fragmented across different wrappers.
- **Solution:** 
    - Renamed and centralized `SmoothPageWrapper` in the root `(pages)` layout for app-wide consistency.
    - Consolidated `Odometer` into `common/components`.
    - Refactored Company Dashboard to a compact "Executive Command Header" style.
    - Fixed global button contrast issues for `outline` and `ghost` variants.
- **Innovation:**
    - **Executive Command Standard:** A dashboard layout philosophy focusing on high-density data and surgical alignment rather than cinematic marketing-style heroes.
    - **Global Motion Sync:** One wrapper to rule them all—ensuring every sub-page entry feels identical.
- **Result:** Professional, enterprise-grade dashboard experience that is fully theme-aware and visually cohesive.

---

## 2026-04-25: Student Tasks & Recommended Tasks Refactor (HyperSaaS Pass)
- **Problem:** Core student dashboard pages had hardcoded dark gradients and light-themed components that ignored the theme toggle.
- **Solution:** Refactored `tasks` and `recommended-tasks` pages to use `bg-background`, `text-foreground`, and `next-themes`.
- **Innovation:** 
    - Introduced the **Color-Mix Strategy** for dynamic accents in task cards.
    - Implemented **Orbital AI Visuals** for the recommended tasks "Coming Soon" state.
- **Result:** Full Industrial Luxury pass on the student task experience with glassmorphism and refined motion.

---

## Key Decisions (HyperSaaS Standard)

### Marketing Pages (Always Dark)
- Color palette: `#020008` bg, `#ffffff` text
- No theme switching
- Optimized for conversion (focus)
- Variables prevent future rebranding pain

### Marketing Landing Page — Section Flow (Current)

The landing page follows a deliberately curated narrative arc. Every section earns its place:

| # | Section | File | Purpose |
|---|---|---|---|
| 1 | **Hero** | `hero.tsx` | Cinematic first impression — 3D text reveal, parallax scroll, sparkle canvas, aurora mouse glow |
| 2 | **Company Ticker** | `company-ticker.tsx` | Trust signal — dual-track CSS marquee logos, zero reading required |
| 3 | **GitHub → CV** | `github-cv-section.tsx` | **Core differentiator #1** — animated GitHub profile card → ATS-ready CV card with connecting beam |
| 4 | **Gamification** | `gamification-section.tsx` | **Core differentiator #2** — badge grid (Common→Legendary), XP progress preview, rarity labels |
| 5 | **How It Works** | `how-it-works.tsx` | 3-step process — animated dashboard mockups, auto-play with progress rings |
| 6 | **Stats** | `stats-counter.tsx` | Social proof numbers — animated counters, breathing space |
| 7 | **Testimonials** | `testimonials.tsx` | Social proof stories — carousel with image cards, spring slide transitions |
| 8 | **Bottom CTA** | `bottom-cta.tsx` | Conversion — scroll-driven scale entrance, mouse-reactive gradient orb |

**Removed sections:** `why-unfold.tsx` and `unified-feature-section/` were consolidated — their content was redundant with the two new spotlight sections. Fewer sections = every section gets read.

### Marketing Motion Patterns (Cinematic Standard)

| Pattern | Usage | Implementation |
|---|---|---|
| **3D Scroll Pinning** | How It Works | `ScrollTrigger.create({ pin: true, scrub: 1 })` with manual step logic |
| **Character 3D Reveal** | Headlines | GSAP `splitText` util + stagger `rotateX(-80)` and `y: 110%` |
| **3D Card Choreography** | GitHub→CV | GSAP timeline with `x`/`rotateY` scrub linked to scroll |
| **3D Tilt Cards** | Bento grids, badges | Framer Motion `useMotionValue` → `rotateX`/`rotateY` (Interactive) |
| **Word-by-Word Reveal** | Testimonials | GSAP `.quote-word` stagger with `filter: blur` + `y` offset |
| **Scrub-Linked Count** | Stats Counter | GSAP `val` tween with `onUpdate` scroll-scrubbed (or auto-play) |
| **Ambient 3D Float** | Hero backgrounds | CSS `@keyframes float-3d` with `translateZ` and `rotate` |
| **XP Orb Particles** | Gamification | GSAP `setInterval` spawning + `y` translation + `opacity` fade |
| **Ripple Pulse** | Bottom CTA | CSS `@keyframes ripple-pulse` triggered by `onEnter` |

### App Pages (Light by Default)
- Color palette: `#F8F9FC` bg, `#0F172A` text
- Theme toggle (light/dark) on app navbar only
- Completely separate from marketing
- Uses different CSS variables (not marketing ones)

### Folder Structure (Stripe/Vercel Pattern)
```
src/app/
├── (marketing)/          ← Public, SEO, conversion
│   ├── page.tsx          ← Landing page (composes sections)
│   ├── about/
│   ├── contact/
│   ├── _components/      ← Marketing-only UI (navbar, footer, cursor, magnetic-button)
│   ├── home/             ← Landing page sections
│   │   ├── hero.tsx               ← Cinematic hero with 3D text reveal + sparkle canvas
│   │   ├── company-ticker.tsx     ← Dual-track CSS logo marquee
│   │   ├── github-cv-section.tsx  ← ★ Core feature: GitHub→ATS CV side-by-side
│   │   ├── gamification-section.tsx ← ★ Core feature: Badges + XP progress
│   │   ├── how-it-works.tsx       ← 3-step process with animated dashboard mockups
│   │   ├── stats-counter.tsx      ← Animated metric counters
│   │   ├── testimonials.tsx       ← Image carousel with spring transitions
│   │   ├── bottom-cta.tsx         ← Scroll-driven CTA with mouse-reactive orb
│   │   └── _components/           ← Section sub-components (particle-canvas)
│   └── layout.tsx        ← navbar + footer (marketing-only)
├── (auth)/               ← Login, signup, forgot-pass
│   └── layout.tsx        ← Uses marketing navbar
├── (pages)/              ← Authenticated app
│   ├── student/          ← Protected routes
│   ├── company/          ← Protected routes
│   └── layout.tsx        ← app-navbar (different)
```

---

