# Project History & Migration Log

This document is the canonical record of every major change, rename, and structural shift in the UnFold project. It exists to prevent AI hallucination and provide perfect context for future engineers.

---

## 1. Major File & Component Renames

If a file or component seems missing, it was likely renamed or moved as part of the "Industrial Luxury" refactor.

### Interfaces (`src/interfaces/`)
| Old Name | New Name | Reason |
| :--- | :--- | :--- |
| `brandi.ts` | `brand.ts` | Standardized suffix removal. |
| `categoriesi.ts` | `categories.ts` | Standardized suffix removal. |
| `decodedTokenTypei.ts` | `decoded-token-type.ts` | kebab-case enforcement. |
| `producti.ts` | `product.ts` | Standardized suffix removal. |
| `profile.interface.ts` | `profile.ts` | Standardized suffix removal. |

### Components (`src/components/` and `src/app/`)
| Old Name | New Name | Reason |
| :--- | :--- | :--- |
| `Breadcrumb.tsx` | `breadcrumb.tsx` | kebab-case enforcement. |
| `ImageCarousel.tsx` | `image-carousel.tsx` | kebab-case enforcement. |
| `ProtectedRoute.tsx` | `protected-route.tsx` | kebab-case enforcement. |
| `CompanyMarquee.tsx` | `company-marquee.tsx` | kebab-case enforcement. |
| `MetricCard.tsx` | `metric-card.tsx` | kebab-case enforcement. |
| `navbar_v1.tsx` | `marketing-navbar.tsx` | Role-based separation. |
| `home/` (marketing) | `_components/sections/` | Architecture cleanup. |
| `src/components/marketing/github-ats-section.tsx` | `src/app/(marketing)/_components/sections/github-ats-section.tsx` | Moved section to marketing-specific folder for consistency. |

### Utilities & Lib (`src/lib/` and `src/actions/`)
| Old Name | New Name | Reason |
| :--- | :--- | :--- |
| `authOptions.ts` | `_archive/archived-auth-options.ts` | Superceded by `lib/auth.ts`. |
| `cropImage.ts` | `crop-image.ts` | kebab-case enforcement. |
| `cart-Provider.tsx` | `cart-provider.tsx` | kebab-case enforcement. |
| `categories.actions.ts` | `categories.action.ts` | Suffix standardization. |
| `wishList.action.ts` | `wish-list.action.ts` | kebab-case enforcement. |
| `archive/` (root) | `_archive/` | Standardized archive folder naming. |

---

## 2. Replaced & Consolidated Sections

The marketing landing page evolved significantly to focus on core product value.

| Old Section | Replacement | Why? |
| :--- | :--- | :--- |
| `why-unfold.tsx` | `github-cv-section.tsx` | Replaced generic feature grids with a specific product differentiator (GitHub to CV). |
| `unified-feature-section/` | `gamification-section.tsx` | Replaced redundant lists with a high-fidelity badge/XP vault. |
| `(marketing)_legacy` | `sections/` | Entire folder archived to maintain a single canonical version of the landing page. |

---

## 3. Version History (Landing Page)

- **v1.0 - v8.0**: Experimental layouts, mixed themes, and hardcoded colors.
- **v9.0 (2026-04-23)**: "Pixel-Perfect Finality". Established fluid scroll flow, CSS marquees, and the weightless glass navbar.
- **v10.0 (2026-04-23)**: "Digital Masterpiece". Introduced the Three.js singularity, noise grain, and character-level 3D reveals.
- **v10.1 (2026-04-23)**: "Artistic Synthesis". Merged the v9.0 narrative clarity (GitHub Synthesis) with v10.0 visuals.
- **v10.2 (2026-04-25)**: "Editorial Synthesis". Final pass on display typography, asymmetric grids, and the "Rarity Vault" shader cards.
- **v10.3 (2026-04-26)**: "Surgical Refinement". Refactored GitHub-to-ATS section with high-fidelity SVG geometry, precise alignment, and removed redundant "blurred" filters for maximum clarity. Meta/Stripe logos removed for visual focus.
- **v10.4 (2026-04-26)**: "Platform Unification". Unified branding (UnfoldLogo), navigation typography, and footer metrics across Marketing and Student shells. Introduced the 4-layer Spatial Background System (Blooms, Dots, Noise) for consistent environmental depth. Refined the "How it Works" section with viewport-aware autoplay and editorial mockups.
- **v10.5 (2026-04-26)**: "Mobile HyperSaaS". Full mobile-parity audit across every marketing section. Introduced a canonical `useIsTouchDevice` hook (`src/lib/hooks/use-is-touch-device.ts`) that gates pointer-only effects (3D tilt, magnetic buttons, hover glows, parallax, AnimatePresence blur). Forced desktop side-by-side layout on mobile for `how-it-works` and `github-ats` (5/7 + 45/55 grids preserved at all breakpoints). Standardized responsive scale tokens: section padding `py-32 → py-16 md:py-24`, headlines `text-3xl sm:text-4xl md:text-5xl lg:text-6xl`, CTA buttons `h-12 md:h-14`, list/badge gaps halved on mobile, `tracking-[0.4em] → tracking-[0.3em] md:tracking-[0.4em]` for narrow uppercase labels. Eliminated `min-h-screen` viewport-locks on testimonials. Replaced hover-only "Apply" CTA in `latest-tasks` with always-visible touch variant. Disabled GPU-heavy `filter: blur()` AnimatePresence variants on touch devices.
- **v10.6 (2026-04-26)**: "Auth Surgical Audit". Full compliance pass on `/login`, `/register`, `/forget-pass`, and `/team/join`. Unified the background system via `(auth)/layout.tsx` (4-layer spatial system). Purged all prohibited italics. Refactored all form fields to use the `Field` primitive for consistent validation and accessibility. Updated all color tokens to Zinc-950/Zinc-400 standards.
- **v10.7 (2026-04-28)**: "Dashboard Surgical Refinement". Reorganized the student dashboard with high-density grouping, editorial section eyebrows, and standardized 8px grid spacing. Introduced the `RankContextCard` for numeric standing. Reworked `StatCards` to focus on actionable CTAs (Explore Tasks, View Certs). Upgraded `TaskPerformanceChart` with daily/monthly/yearly toggles. Launched the dedicated Projects Management page with search, filter, sort, and pin/delete capabilities.

---

The project is currently in the **"Auth Integrity"** phase, having successfully unified the public-facing brand identity and entry points. The next phase is **"Dashboard Surgical Refinement."**

### Canonical Files
- **Landing Page**: `src/app/(marketing)/page.tsx` (Composes sections in `_components/sections/`).
- **Student Dashboard**: `src/app/(pages)/student/tasks/page.tsx`.
- **Company Dashboard**: `src/app/(pages)/company/profile/page.tsx`.
- **Primary Auth**: `src/lib/auth.ts` (NextAuth config).
- **Navigation**: `student-navbar.tsx` and `company-navbar.tsx`.

### Recent Innovations
- **Color-Mix Strategy**: Replaced hardcoded accent variants with dynamic CSS `color-mix`.
- **Executive Command Standard**: Dashboard layout philosophy focused on high-density data and surgical alignment over cinematic heroes.
- **Global Motion Sync**: Centralized `SmoothPageWrapper` ensures identical entrance behavior across all sub-pages.
- **Find Talent Prototype**: High-fidelity "Coming Soon" page for companies with interactive locked cards.
- **SVG Layering Standard**: Introduced static `<g>` wrappers for `framer-motion` elements to prevent transform-attribute collisions in complex SVG layouts.
- **Touch-Device Gating Hook**: `useIsTouchDevice()` (alongside `useReducedMotion()`) is now the canonical primitive for stripping pointer-only motion on mobile. Every component that reads mouse position, applies `rotateX/rotateY` springs, or wraps children in `MagneticButton` must consult it.
- **Mobile Layout Discipline**: Two-column marketing sections are no longer allowed to collapse to single-column on mobile by default. The desktop reading order (left = narrative, right = artifact) is preserved at every breakpoint via `grid-cols-[45%_55%]` or 12-col `5/7` splits, with internal padding/typography scaled instead.
- **Italics Prohibition (2026-04-26)**: All italic styling is removed from the product — marketing, app, auth, admin. The "editorial moment" Cormorant Garamond pattern is officially deprecated. Emphasis is now expressed only through weight (`font-bold`/`font-black`) and the violet gradient. Reference: HyperSaaS (Linear, Stripe, Vercel, Ramp, Raycast) all run zero italics; mixing weights reads as more confident than mixing styles. The `font-serif-accent` Tailwind class is now dead code awaiting removal. Periodic grep enforcement: `grep -rn "italic\|<em>\|font-serif-accent" src/` should return zero matches.
- **Spatial Background Unification (2026-04-26)**: The 4-layer background system (Base, Bloom, Dots, Noise) is now the required environmental standard for all pages using `data-marketing-shell`. It is implemented at the layout level in `(marketing)` and `(auth)`.

---

## 5. What's Next? (Roadmap)

### Phase: Dashboard Surgical Refinement
Focus shifts from public marketing and entry points to the core authenticated experience.

1.  **Surgical Alignment Pass**: Audit `(pages)/student` and `(pages)/company` for 8px grid compliance. Current layouts use excessive whitespace and inconsistent card padding.
2.  **Typography Normalization**: Replace all remaining `text-slate-*` with `text-zinc-*` tokens in dashboard views.
3.  **Primitive Migration**: Convert all dashboard forms to the `Field` primitive to match the new Auth standard.
4.  **Theme Transition Polish**: Smooth the light/dark mode switch in the `App shell`. Ensure surface colors (`surface-raised`, `surface-sunken`) are mathematically consistent.
5.  **Server Action Hardening**: Audit all dashboard interactions to ensure 100% of mutations use Next.js Server Actions rather than direct client-side fetch.

---

## 5. Decision Log

- **Why kebab-case?** To prevent case-sensitivity issues between macOS development and Linux production environments.
- **Why Server Actions over API routes?** To keep backend tokens on the server and reduce the surface area of client-side logic.
- **Why separate Navbars?** To prevent divergent feature sets (Student vs. Company) from bloating a single file with complex conditional logic.
- **Why no Redux?** Local state and Context are sufficient for the current scale; prioritized simplicity and performance.
