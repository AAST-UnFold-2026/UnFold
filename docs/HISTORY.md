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
| `student/start-task/[id]/page.tsx` | `student/submit-task/[id]/page.tsx` | Route renamed to match intent: the page submits completed work, not starts a task. |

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
- **v10.8 (2026-04-28)**: "Human-First Voice". Formalized the UX Writing Standard in `DESIGN_SYSTEM.md`. Strictly prohibited "AI/Robotic" jargon (Nodes, Protocols, Engines, Modules) in favor of clear, conversational, and direct human English. This shift ensures the interface remains approachable and premium rather than techy or futuristic.
- **v10.9 (2026-04-28)**: "Student HyperSaaS Consistency Audit". Full compliance pass across all student pages. Eliminated all italic violations (3 in tasks, applied-tasks, roadmap visualizer). Full token sweep on `application-modal.tsx` restoring light-mode correctness (bg-[#hex] → bg-background/bg-card, text-white → text-foreground/text-primary-foreground, border-white → border-border, tracking-widest → tracking-[0.4em]). Extracted shared `MagnetButton` component (Framer Motion springs, touch-gated) replacing 3 divergent local implementations. Fixed hardcoded Tailwind palette colors: rose-400 → text-error, amber-400 → text-warning, emerald-400 → text-success, violet-500 → bg-primary, amber-500 → warning tokens. Fixed invalid `text-success-foreground/60` → `text-success/70`. Standardized `tracking-widest` → `tracking-[0.4em]` and `font-bold` → `font-black` on all uppercase labels across settings, applied-tasks, projects, profile, career-roadmap components. Aligned animation easing to canonical `[0.16, 1, 0.3, 1]` in recommended-tasks. Removed dead local TrendingUp SVG. Fixed profile/[id] dark-mode background hardcodes. Removed cross-boundary marketing import and console.log from career-roadmap. Fixed email contact card accent (warning → primary tokens) in profile.
- **v11.1 (2026-05-03)**: "Standalone AI Checker". Added `/ai-checker` page accessible to all authenticated users (any role). Features three scan modes: Plain Text, GitHub repo/gist/file, and Figma (via Figma REST API). Returns a score (0–100%), label (Low/Medium/High), method indicator (ML via Groq or statistical fallback), and a full signal breakdown with per-signal verdicts and details. Backend: new `src/modules/ai/` module with `ai-checker.service.js` (Figma fetcher, `fetchFigmaContent()`, `statisticalAiScoreWithSignals()` with named signals, `generateReasoning()`), `ai.controller.js`, and `ai.routes.js` mounted at `POST /api/ai/check` (auth only, no role restriction). Frontend: `src/app/(pages)/ai-checker/page.tsx` with animated SVG score ring, expandable signal rows, inline login gate (no redirect), and `src/services/ai.services.ts`. Required env vars: `FIGMA_ACCESS_TOKEN` (Figma), `GROQ_API_KEY` (ML, optional — falls back to statistical). Established the canonical three-tier company avatar pattern across all five student-facing task pages (`applied-tasks`, `submit-task`, `tasks`, `tasks-details`, `application-modal`): resolved `companyLogoUrl` via `resolveAvatarUrl` → derived `companyInitials` from `companyId.firstName` → `Building2` icon as final fallback. Fixed hardcoded `'U'` fallback in `application-modal.tsx`. Renamed route `start-task` → `submit-task` for semantic accuracy. Full HyperSaaS redesign of `submit-task/[id]/page.tsx`: removed decorative `Code2` header box; replaced standalone company card with an inline company identity row (avatar + name + deadline + timeline as a meta bar); eliminated gradient blobs from the submission form in favour of a clean `bg-card border border-border/50` container; fixed hardcoded `blue-*`/`purple-*` info-card colors → `primary`/`accent` design tokens; fixed invalid `h-13` → `h-12`; fixed deprecated `React.FormEvent` type; removed unused `session` variable. Grid cards (`scope`, `responsibilities`, `deliverables`) now span full width when their paired sibling is absent.

- **v11.3 (2026-05-03)**: "AI-Powered Career Roadmap". Replaced the entirely fake career-roadmap feature (hardcoded milestones, no API, discarded form data) with a fully functional Groq-backed roadmap generator. **API**: New server-side Route Handler at `src/app/api/career-roadmap/generate/route.ts` calls Groq `llama-3.3-70b-versatile` with `response_format: json_object`; returns `{ normalizedRole, milestones }`. `normalizedRole` strips filler from free-text input ("I want to be the best UI UX figma designer in the world" → "UI/UX Designer"). **Setup wizard redesign**: Free-text role input (replaces 4 fixed buttons) with suggestion chips; no more auto-advance on selection — explicit **Continue → / ← Back** navigation; progress dots are clickable for back-navigation. Natural language labels throughout. **Synthesis screen**: Replaced hardcoded "Frontend Engineer" log lines with generic messages; removed "AI Engine v2.4 Active" badge; replaced with informational copy; added `hasError`/`onRetry` props — when Groq fails the terminal fades out and a calm error card fades in with a **Try Again** action. **Visualizer redesign**: Replaced the enormous `space-y-60` 3D perspective layout with a compact accordion list — all milestones visible as single-line rows, click to expand inline. Expanded view shows description, tasks ("What you'll learn"), and resource links ("Where to learn it") with raw URLs in monospace for source transparency. Dynamic milestone count (2–3 for simple paths, 6–8 for complex ones). Role title and completion percentage are live from API data. PDF export works with dynamic milestones. Required env: `GROQ_API_KEY` in `unfold/.env` (same key used by Express backend).

- **v11.2 (2026-05-03)**: "AI Checker UX Polish & Marketing Integration". Full post-launch refinement of the `/ai-checker` page and ecosystem touchpoints. **Topbar**: Added `AICheckerTopbar` — fixed `h-14` glass-blur header with UnfoldLogo, `ThemeToggle` (sliding pill), and a context-aware right zone: profile avatar dropdown (Dashboard / My Profile / Settings / Sign Out) when authenticated, or a "Sign in" outline button with `?callbackUrl=/ai-checker` when not. **Auth callbackUrl flow**: `LoginGate` links to `/login?callbackUrl=/ai-checker` and `/register?callbackUrl=/ai-checker`; register page threads `callbackUrl` through post-registration redirect and the "Already have an account?" link, ensuring all auth paths land back on `/ai-checker`. **Middleware fix**: Added `/ai-checker` to `isPublicPath` in `proxy.ts` so unauthenticated users reach the `LoginGate` instead of being hard-redirected to `/login`. **Back button**: "← Back" button at top-left of AI checker page using `router.back()`. **Dashboard sidebar**: Added AI Checker nav link with active-state violet highlighting to `dashboard-sidebar.tsx`. **Marketing ecosystem grid**: Replaced student "Production Tasks" card with a custom `AIDetectorCard` bento (`col-span-8 row-span-2`, prime position) — 3-column capability cards (Full repo scanning / Figma design analysis / Plain text & code), "Insights included" tag cloud, and infinitely bouncing "Try it free →" CTA. Replaced company "Performance Metrics" card with an "AI Code Checker" card linking to `/company/applicants`.

---

The project is currently in the **"AI Features"** phase, having shipped both the standalone AI Checker (`/ai-checker`) and the AI-powered Career Roadmap (`/student/career-roadmap`).

### Canonical Files
- **Career Roadmap Page**: `src/app/(pages)/student/career-roadmap/page.tsx` — phase orchestrator (`setup → synthesis → roadmap`), fires Groq call, stores `normalizedRole`.
- **Career Roadmap API**: `src/app/api/career-roadmap/generate/route.ts` — Groq Route Handler; returns `{ normalizedRole, milestones }`.
- **AI Checker Page**: `src/app/(pages)/ai-checker/page.tsx` — includes `AICheckerTopbar` (logo + theme toggle + profile dropdown) and `LoginGate` (with callbackUrl links).
- **AI Checker Service (FE)**: `src/services/ai.services.ts` — `apiCheckAIStandalone()` typed wrapper.
- **Ecosystem Grid**: `src/app/(marketing)/_components/sections/ecosystem-grid.tsx` — contains `AIDetectorCard` (custom bento) and `BentoCard` (generic). Student tab leads with the Free AI Detector card.
- **Middleware**: `src/proxy.ts` — `/ai-checker` is in `isPublicPath`; auth gate is handled inline by the page.
- **Landing Page**: `src/app/(marketing)/page.tsx` (Composes sections in `_components/sections/`).
- **Student Task Browser**: `src/app/(pages)/student/tasks/page.tsx`.
- **Student Applied Tasks**: `src/app/(pages)/student/applied-tasks/page.tsx`.
- **Student Submit Task**: `src/app/(pages)/student/submit-task/[id]/page.tsx`.
- **Company Dashboard**: `src/app/(pages)/company/profile/page.tsx`.
- **Primary Auth**: `src/lib/auth.ts` (NextAuth config).
- **Navigation**: `student-navbar.tsx` and `company-navbar.tsx`.
- **Student Dashboard Sidebar**: `src/app/(pages)/student/_components/dashboard-sidebar.tsx` — contains AI Checker nav link with active-state highlighting.
- **Company Avatar Resolution**: `resolveAvatarUrl` from `src/services/profile.services.ts` — the single utility for resolving all company and student avatar URLs.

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
- **Human-First Voice Standard (2026-04-28)**: Strictly prohibited "AI/Robotic" terminal jargon (e.g., Nodes, Protocols, Engines, Modules, Inquiry Engine Nodes) in favor of conversational, plain English. The interface must speak like a human (e.g., "Custom Questions" instead of "Inquiry Engine Nodes"). Formalized in `DESIGN_SYSTEM.md` section 2C.
- **Company Avatar Pattern (2026-05-03)**: All student-facing company avatar slots follow an identical three-tier fallback: (1) resolved `companyLogoUrl` via `resolveAvatarUrl(companyId.avatarUrl)` displayed as a full-cover `<img>`; (2) `companyInitials` derived as `companyName.split(' ').slice(0,2).map(w=>w[0]).join('').toUpperCase()`; (3) `Building2` Lucide icon as a final fallback. The avatar container always has `overflow-hidden` and never renders a gradient background when a photo is present. Documented in `COMPONENTS.md`.
- **Submit Task Header Standard (2026-05-03)**: Task submission/detail pages must not use decorative code icons (`Code2`, `</>`) in the hero header. Company identity (avatar + name + deadline + timeline) is surfaced as a compact meta row between the page-label badge and the `h1` title — matching the editorial job-listing pattern used on `tasks-details`.
- **Inline Auth Gate Pattern (2026-05-03)**: Pages accessible to unauthenticated users must be added to `isPublicPath` in `proxy.ts` and handle the unauthenticated state via a `LoginGate` component inline — never via a ProtectedRoute redirect. The `LoginGate` must pass `?callbackUrl=<current-path>` to both `/login` and `/register` links. The register page must thread `callbackUrl` through post-registration `router.push` and its "Sign in" link so all auth paths return to the original destination.
- **Standalone Page Topbar Pattern (2026-05-03)**: Pages outside role-specific shells that need basic chrome render an inline topbar: UnfoldLogo (links `/`) + optional breadcrumb label + `ThemeToggle` + conditional user controls (profile dropdown if authenticated, "Sign in" button if not). Avoids mounting the full role-specific navbar on a cross-role page.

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

## 6. Decision Log

- **Why kebab-case?** To prevent case-sensitivity issues between macOS development and Linux production environments.
- **Why Server Actions over API routes?** To keep backend tokens on the server and reduce the surface area of client-side logic.
- **Why separate Navbars?** To prevent divergent feature sets (Student vs. Company) from bloating a single file with complex conditional logic.
- **Why no Redux?** Local state and Context are sufficient for the current scale; prioritized simplicity and performance.
- **Why inline auth gate on `/ai-checker` instead of ProtectedRoute?** The page is intentionally world-readable — the locked UI is a conversion surface, not a security boundary. The backend endpoint `POST /api/ai/check` enforces real auth.
- **Why a custom `AICheckerTopbar` instead of reusing `student-navbar`?** The page is cross-role (students, companies, admins, and guests all land here). Mounting a role-specific navbar with role-gated links would be misleading and add unnecessary complexity.


### May 3, 2026 - UX Vocabulary & Theme Switching Standardization
- **Vocabulary Purge:** Replaced lingering jargon ("Mission Control", "Enterprise Projects", "Big Projects") with natural language ("Project Dashboard", "Projects") across the Agile Management Portal and Applicant lists.
- **Theme Support & Aesthetic Fixes:** Audited the entire `company/management` agile board module to remove hardcoded hex values (`#0D0A1A`, `#06030F`), strict dark-mode-only text/background overlays (`text-white/40`, `bg-white/5`), and hardcoded Tailwind slate colors, replacing them with dynamic design tokens (`bg-background`, `bg-muted/10`, `text-muted-foreground/70`) to natively support Light/Dark theme switching.
- **Navigation Consolidation:** Refactored the `CompanyNavbar` to use clean dropdown menus, grouping "Applicants" and "Find Talent" under a single **Talent** pill, and grouping "Post Projects" and "Post Task" under a single **Create** pill to minimize cognitive load and reinforce the Hyper-SaaS aesthetic.

### May 3, 2026 - Mentor Ecosystem & Advanced HyperSaaS Task Browsing
- **Mentor Ecosystem**: Successfully resolved 403 errors for `company_member` roles, enabling full dashboard and big-project management access for staff (Mentors, PMs, etc.).
- **AI Integrity Upgrades**: Unified the AI content checker across both Applicant and Submission review panels. Mentors now have access to a high-fidelity results dashboard with progress indicators and color-coded risk assessment labels (Low/Medium/High).
- **Advanced Task Browser**: Refactored the `student/tasks` page into a fully URL-driven, server-side filtered, and paginated experience (Vercel/Linear standard).
    - **URL State**: Pagination, search, sort, and all sidebar filters (Workspace, Country, City, Level) are now synchronized with URL search parameters for perfect shareability and "back" button support.
    - **Debounced Interaction**: Implemented a 400ms debounce on the search input to reduce API load and improve typing responsiveness.
    - **Live Platform Stats**: Replaced mock "12+" and "3.4k" stat cards with real-time platform metrics (Active Students, Partner Companies) fetched from the new backend stats endpoint.
- **Role Standardization**: Updated all backend role-based checks and the seeding script to handle `companyRole` in a case-insensitive manner, aligning with the frontend's lowercase convention.
- **Stability Fixes**: Resolved critical `ReferenceError` crashes related to initialization order and obsolete client-side filtering variables.
- **Seeding Update**: Removed automated staff seeding to allow for clean, manual team configuration as requested by the user.
- **Career Roadmap UX Polish**: Enhanced the Roadmap Setup wizard (Step 3) with a "Your Stack" visualization. All selected and custom skills are now displayed as interactive chips with removal actions and smooth Framer Motion layout animations.


