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
| **Background (Base)** | `#020008` | Primary background for dark mode. |
| **Surface (Raised)** | `#0A0A0C` | Card and modal surfaces. |
| **Surface (Floating)** | `#121214` | High-elevation overlays. |
| **Accent (Primary - Light/App Default)** | `#842DFF` | Brand color, primary actions in light mode. |
| **Accent (Primary - Dark/App Mode)** | `#C39DFF` | Brand color override for dark app-shell surfaces. |
| **Accent (Muted)** | `#C79FFF` | Secondary accents, badges. |
| **Border (Subtle)** | `rgba(255,255,255,0.06)` | Standard 1px borders. |
| **Border (Focus)** | `rgba(132,45,255,0.4)` | Active/Focus states. |

**Semantic States:**
- **Success:** `#10B981` (Emerald)
- **Warning:** `#F59E0B` (Amber)
- **Error:** `#EF4444` (Rose)
- **Info:** `#3B82F6` (Blue)

### Elevation & Depth
Depth is created using **1px borders** and **layered shadows** rather than color shifts.
- **Flat:** `border border-white/5`
- **Raised:** `border border-white/10 shadow-[0_8px_30px_rgb(0,0,0,0.12)]`
- **Floating:** `border border-white/20 bg-white/5 backdrop-blur-xl shadow-2xl`

---

## 2. Typography

We use **DM Sans** as our primary typeface for its geometric clarity and readability.

### Type Scale (1.250 Major Third)
Mathematical scaling ensures a hierarchy that feels intentional.

| Level | Size | Weight | Tracking | Usage |
| :--- | :--- | :--- | :--- | :--- |
| **Display** | 96px | 900 (Black) | `-0.05em` | Hero headings |
| **Heading 1** | 64px | 800 (Extra Bold) | `-0.04em` | Main section titles |
| **Heading 2** | 48px | 700 (Bold) | `-0.03em` | Sub-sections |
| **Heading 3** | 32px | 600 (Semi Bold) | `-0.02em` | Card titles |
| **Body (LG)** | 18px | 400 (Regular) | `normal` | Featured text |
| **Body (MD)** | 16px | 400 (Regular) | `normal` | Default paragraph |
| **Caption** | 12px | 600 (Semi Bold) | `0.1em` | Labels / Badges |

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

---

## 5. Motion & Interaction

### Easing Curve
All animations must use the **Industrial Ease**:
`cubic-bezier(0.16, 1, 0.3, 1)` (The "Apple/Stripe" quint-ease).

### Page Entry
1. **Opacity 0 → 1**
2. **TranslateY 20px → 0px**
3. **Stagger delay of 0.1s** between child elements.

---

## 6. Implementation Guide (The "UnFold" Rulebook)

1. **Avoid Pure Black:** Use `#020008` as the base. It feels "deeper" and more premium.
2. **Respect the Grid:** If you are adding margin/padding, ask yourself: "Is this a multiple of 8?"
3. **Typography First:** If a section feels "off," it's usually the tracking or line-height. Check the scale.
4. **Subtle Over Obvious:** A 1px border is better than a thick background color shift.
5. **Consistency = Professionalism:** If you use a `12px` radius for a button, use it for inputs and small cards too.


# 2. Architecture Reference

> This document explains **why** the project is structured the way it is. It is written for a fresh AI or engineer who needs system-level understanding without re-scanning the codebase.

---

## Theme System

The app uses `next-themes` with `attribute="class"` and `defaultTheme="dark"`. The `.dark` class is applied to `<html>` and drives CSS variable overrides in `globals.css`.

| Context | Mode | Navbar |
|---|---|---|
| `/`, `/about`, `/contact` | Always dark (explicit colors) | `(marketing)/_components/navbar.tsx` |
| `/login`, `/register`, `/forgetPass` | Always dark, no navbar | None (minimal auth layout) |
| `/student/*`, `/company/*` | Theme-aware (light default → toggle) | `components/common/navbar.tsx` |

**Color tokens** — defined in `globals.css` as CSS custom properties on `:root` (light) and `.dark`:
- Light: `#F8F9FC` background, `#0F172A` foreground, `#FFFFFF` card
- Dark: `#020008` background, `#ffffff` foreground, `#0A0A0C` card
- Primary is mode-aware: light app mode uses `#842DFF`, dark app mode uses `#C39DFF`, while semantic colors (`--success`, `--warning`, `--error`) stay shared.

The `ThemeToggle` component lives in `app-navbar.tsx` only — marketing pages are intentionally always dark and have no toggle.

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
- **Recent work:** HyperSaaS theme system + folder restructure → production-ready
- **Branch:** `feature/home-page`

---

## Key Decisions (HyperSaaS Standard)

### Marketing Pages (Always Dark)
- Color palette: `#020008` bg, `#ffffff` text
- No theme switching
- Optimized for conversion (focus)
- Variables prevent future rebranding pain

### App Pages (Light by Default)
- Color palette: `#F8F9FC` bg, `#0F172A` text
- Theme toggle (light/dark) on app navbar only
- Completely separate from marketing
- Uses different CSS variables (not marketing ones)

### Folder Structure (Stripe/Vercel Pattern)
```
src/app/
├── (marketing)/     ← Public, SEO, conversion
│   ├── page.tsx     ← Landing home
│   ├── about/
│   ├── contact/
│   ├── home/        ← All home sections
│   └── layout.tsx   ← navbar + footer (marketing-only)
├── (auth)/          ← Login, signup, forgot-pass
│   └── layout.tsx   ← Uses marketing navbar
├── (pages)/         ← Authenticated app
│   ├── student/     ← Protected routes
│   ├── company/     ← Protected routes
│   └── layout.tsx   ← app-navbar (different)
```

---

