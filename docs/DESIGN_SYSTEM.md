# Design System: Industrial Luxury

This document defines the visual language and structural foundations for the **UnFold** project. Our goal is to achieve the "industrial luxury" aesthetic synonymous with Vercel and Stripe—focusing on mathematical precision, high-contrast typography, and refined depth.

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

**Semantic States:**
- **Success:** `#10B981` (Emerald)
- **Warning:** `#F59E0B` (Amber)
- **Error:** `#EF4444` (Rose)
- **Info:** `#3B82F6` (Blue)

### Color-Mix Strategy
For components with varied accent colors (e.g., Task Cards, Badges), we use the `color-mix` CSS function:
- **Soft BG:** `color-mix(in srgb, var(--accent) 8%, transparent)`
- **Border:** `color-mix(in srgb, var(--accent) 20%, transparent)`
- **Glow:** `color-mix(in srgb, var(--accent) 15%, transparent)`

### Elevation & Depth
- **Flat:** `border border-white/5`
- **Raised:** `border border-white/10 shadow-[0_8px_30px_rgb(0,0,0,0.12)]`
- **Floating:** `border border-white/20 bg-white/5 backdrop-blur-xl shadow-2xl`

---

## 2. Typography

Primary Typeface: **DM Sans** (Geometric clarity).
Secondary/Display: **Satoshi Black** (For brand marks).

### Type Scale (1.250 Major Third)

| Level | Size | Weight | Tracking | Usage |
| :--- | :--- | :--- | :--- | :--- |
| **Display** | 128px | 800 | `-0.04em` | Hero headings |
| **Heading 1** | 96px | 800 | `-0.03em` | Main section titles |
| **Heading 2** | 64px | 700 | `-0.02em` | Sub-sections |
| **Heading 3** | 32px | 600 | `-0.01em` | Card titles |
| **Body (LG)** | 18px | 200 | `-0.01em` | Featured text |
| **Body (MD)** | 16px | 200 | `normal` | Default paragraph |
| **Caption** | 10px | 800 | `0.4em` | MODULE // Labels |

---

## 3. Grid & Spacing

All spacing must be a multiple of **8px**.
- **4px / 8px / 16px / 32px / 64px / 128px**

---

## 4. Animation & Motion

### Libraries
- **GSAP + ScrollTrigger**: Scroll-driven choreography (scrub, pin, stagger, 3D card entry).
- **Framer Motion**: Hover/tap micro-interactions, layout transitions.

### Easing Curves
- **Industrial Ease**: `cubic-bezier(0.16, 1, 0.3, 1)`
- **GSAP Smooth**: `power4.out`
- **GSAP Snap**: `back.out(1.7)`

### 3D Standards
- **Perspective**: `1000px` to `1200px`.
- **Card Tilt**: Max `10deg` with `translateZ(20px)` on hover.

---

## 5. UI Components

### Buttons
- **Border Radius**: `12px` or `14px`.
- **Primary (Light)**: `#842DFF`.
- **Primary (Dark)**: `#C39DFF`.
- **Interaction**: `active:scale-95` for haptic feel.

### Glassmorphism
Use `backdrop-blur-xl` combined with low-opacity backgrounds (`bg-white/5`) and subtle borders (`border-white/10`).
