# UnFold Core Developer Guide

## What UnFold Is

UnFold is a **talent marketplace** that connects students with companies via task-based projects. Students build their portfolios by completing real company tasks; companies discover talent through project output rather than resumes. There are two authenticated user roles — `student` and `company` — plus an `admin` bypass role.

---

## Tech Stack

| Layer | Choice | Why |
|---|---|---|
| Framework | **Next.js 16** (App Router) | Server Components + Server Actions collapse the BFF layer; ISR gives free caching for public pages |
| Language | **TypeScript 5** | Two-sided platform requires strict interfaces between student/company data shapes |
| Styling | **Tailwind CSS 4 + Shadcn/UI** | Utility-first keeps component-level styles collocated; Shadcn gives accessible primitives without a full component library lock-in |
| Animation | **Framer Motion + GSAP** | Framer Motion handles declarative scroll/mount and hover micro-interactions; GSAP + ScrollTrigger is used for complex, scroll-pinned timelines and 3D choreography. |
| Forms | **React Hook Form + Zod** | RHF avoids re-renders on every keystroke; Zod schemas are shared between client validation and (eventually) server-side API validation |
| Auth | **NextAuth v4 (JWT strategy)** | Backend already owns the JWT; NextAuth wraps it so `useSession()` works universally without rebuilding session infra |
| 3D | **Three.js / GSAP 3D** | Hero section uses a particle canvas (Three.js) + GSAP for perspective transforms and depth-layered parallax. |
| PDF | **html2canvas + jsPDF** | Student ATS resume must export client-side without a server roundtrip |

**Design tokens** live in `src/app/globals.css` as CSS custom properties (`--primary`, `--background`, etc.). Tailwind consumes them, keeping the visual language consistent across the UI. Light app mode keeps `--primary: #842DFF`; dark app mode now overrides the primary token to `#C39DFF` for Stripe/Vercel-style consistency across app-shell surfaces.

---

## Directory Responsibilities

```
src/
├── app/                   # Routing, layouts, pages, API routes
│   ├── layout.tsx         # Root: ThemeProvider + AuthProvider + noise overlay
│   ├── (marketing)/       # Public marketing route group (always dark, HyperSaaS)
│   │   ├── layout.tsx     # Marketing Navbar + Footer + CustomCursor
│   │   ├── page.tsx       # Landing page (URL: /)
│   │   ├── _components/   # Marketing-specific components (navbar, footer, cursor, magnetic-button)
│   │   ├── home/          # Landing page sections:
│   │   │   ├── _lib/              # Marketing-specific libraries (gsap-init.ts)
│   │   │   ├── hero.tsx               # Cinematic hero (GSAP scrub exit + 3D reveal)
│   │   │   ├── company-ticker.tsx     # Staggered entry + dual-track CSS marquee
│   │   │   ├── github-cv-section.tsx  # GSAP scrub timeline + 3D card choreography
│   │   │   ├── gamification-section.tsx # GSAP stagger cascade + XP orb particles
│   │   │   ├── how-it-works.tsx       # GSAP pinned 3-step sequence
│   │   │   ├── stats-counter.tsx      # GSAP-linked counting + 3D cards
│   │   │   ├── testimonials.tsx       # 3D transition deck + word-by-word reveal
│   │   │   ├── bottom-cta.tsx         # GSAP scrub entrance + ripple pulse
│   │   │   └── _components/           # Section sub-components (particle-canvas)
│   │   ├── about/         # URL: /about
│   │   └── contact/       # URL: /contact
│   ├── (auth)/            # Auth route group (minimal, brand-consistent with marketing)
│   │   ├── layout.tsx     # Bare layout; imports Marketing Navbar for brand continuity
│   │   ├── _components/   # Auth-specific components (Marquee, form layouts)
│   │   ├── login/         # URL: /login
│   │   ├── register/      # URL: /register
│   │   └── forgetPass/    # URL: /forgetPass
│   ├── (pages)/           # Protected app route group (theme-aware with toggle)
│   │   ├── layout.tsx     # App Navbar (ThemeToggle + role-based, uses light/dark vars)
│   │   ├── student/       # Student-only routes
│   │   └── company/       # Company-only routes
│   └── api/               # Next.js API route handlers
├── components/
│   ├── ui/                # Shadcn primitive components
│   └── common/            # Truly shared components (only app navbar + theme toggle)
│       ├── navbar.tsx     # App navbar (uses --background/--foreground vars, has ThemeToggle)
│       └── theme-toggle.tsx # Light/dark theme toggle
├── providers/
│   ├── auth-provider.tsx
│   ├── cart-Provider.tsx
│   └── theme-provider.tsx # next-themes ThemeProvider wrapper
├── actions/               # Next.js Server Actions (data mutations)
├── services/              # API client functions (fetch wrappers)
├── lib/                   # Auth config, utilities, validation schemas
├── interfaces/            # TypeScript interfaces (shared data shapes)
├── types/                 # Module augmentation (next-auth.d.ts)
└── utils/                 # Stateless pure utilities
```

### `app/` — Routing Layer

Next.js App Router owns all routing. Three **route groups** create layout boundaries without affecting URL paths:

- **`(marketing)/`** — Public marketing pages: landing (`/`), about, contact. Always dark. Has `_components/` for marketing-specific UI (navbar, footer, cursor, buttons). Each component uses `--marketing-*` CSS variables exclusively, immune to app theme switching.
- **`(auth)/`** — Login, register, forgot-password. **Minimal layout** — no navbar, no footer, no theme toggle. Brand consistency via imported Marketing Navbar. Auth-specific components (Marquee) live in `(auth)/_components/`. Follows HyperSaaS standard (Vercel, Stripe, Linear) of focused, distraction-free sign-up/sign-in flow.
- **`(pages)/`** — All post-login/authenticated routes. Uses `navbar.tsx` (from `components/common/`). Has the theme toggle. All pages here render inside a `<ProtectedRoute>` that enforces role checks.

**Component locality** — HyperSaaS standard:
- Marketing components used only in `(marketing)/` → move to `(marketing)/_components/`
- Auth components used only in `(auth)/` → move to `(auth)/_components/`
- Truly shared across multiple route groups → stay in `components/common/`

The **`home/`** directory is a collection of landing page *sections* (hero, github-cv, gamification, how-it-works, etc.), not a route itself. Each section is a self-contained client component so animations are isolated. The page flow is curated for narrative impact:
1. Hero → 2. Trust logos → 3. GitHub→CV (differentiator) → 4. Badges/XP (differentiator) → 5. How It Works → 6. Stats → 7. Testimonials → 8. CTA.

**Key architectural note:** The two core differentiator sections (`github-cv-section.tsx` and `gamification-section.tsx`) replaced the previous `why-unfold.tsx` and `unified-feature-section/` which were generic feature grids. The current structure spotlights the product's actual winning features instead of listing generic benefits.

**API routes** (`app/api/`) are minimal:
- `/api/auth/[...nextauth]` — NextAuth catch-all; do not touch without understanding the JWT callback chain in `lib/auth.ts`.
- `/api/github/pinned` — Student portfolio feature. Scrapes GitHub pinned repos, detects tech stack from `package.json` and README, and returns structured project data. Rate-limit aware with a GITHUB_TOKEN fallback.

### CSS Variables & Design Tokens (HyperSaaS Standard)

All colors use **CSS custom properties** defined in `globals.css` for enterprise maintainability. No hardcoded hex values in components.

**Marketing Pages** — Always dark, use separate variables:
```css
--marketing-bg: #020008
--marketing-bg-secondary: #0A0A0C
--marketing-text: #ffffff
--marketing-text-muted: #a1a1aa
--marketing-border: rgba(255, 255, 255, 0.08)
--marketing-border-subtle: rgba(255, 255, 255, 0.05)
```

**App Pages** — Light by default, support dark mode toggle via `:root` and `.dark` classes:
```css
:root {
  --background: #F8F9FC    /* Light */
  --foreground: #0F172A
}
.dark {
  --background: #020008    /* Dark */
  --foreground: #ffffff
}
```

**Why separate variables?** Marketing and app are completely decoupled:
- Marketing navbar uses only `var(--marketing-*)` — immune to app theme switching
- App navbar uses `var(--background)`, `var(--foreground)` — responds to toggle
- Zero cross-contamination, zero theme flicker
- Single-point changes: update `globals.css`, everything updates

Utility classes in components layer:
```css
.marketing-section { background: var(--marketing-bg); color: var(--marketing-text); }
.marketing-surface { background: var(--marketing-bg-secondary); color: var(--marketing-text); }
```

### Typography (HyperSaaS Standard)

True HyperSaaS typography relies on subtle weights, tight tracking for standard text, and ultra-bold, wide-tracked text for primary brand marks.
- **Body & Labels**: Use `font-medium` (500) for body text and `font-semibold` (600) for standard labels and sub-navigation.
- **Brand Logo (Option 04 - Y Combinator Clean)**: The wordmark "UNFOLD" strictly uses the custom local font **Satoshi Black** (`var(--font-satoshi)`) combined with `font-black`, `uppercase`, and `tracking-[0.16em]` to create a highly rigid, confident enterprise SaaS aesthetic.
- **Logo SVG Mark**: The geometric origami logo must remain static and pristine. Do **not** use pulsing filters or continuous animations (like drop-shadow pulses) on the SVG to avoid distracting visual clutter. It only animates via a bouncy `spring` interaction on user hover or tap.
- **Headings**: Use `font-bold` (700) and `tracking-tight` for top-level page headers (`h1`, `h2`) alongside the standard `Inter` font.

### `components/` — UI Primitives vs. Shared Layout

Split into two buckets for a reason:

- **`ui/`** — Shadcn/UI components (Button, Card, Input, etc.). These are copied-in and owned; modify them freely to match the design system. Do not add business logic here.
- **`common/`** — Only truly shared components like **`theme-toggle.tsx`** (light/dark toggle).

Marketing-specific components (marketing navbar, footer, cursor) live in `(marketing)/_components/`.
App-specific shell components (app-navbar, app-footer) live in `(pages)/_components/`. The app-navbar features a HyperSaaS standard scroll behavior where it remains 100% transparent at scroll 0 and transitions to a frosted glass backdrop with a subtle border on scroll.
Auth-specific components (marquee, login layouts) live in `(auth)/_components/`.

`ProtectedRoute.tsx` lives at the root of `components/` because it is a structural component used to gate every role-specific page, not a UI primitive.

### `actions/` — Server-Side Data Mutations

All files here use `"use server"`. These are **Next.js Server Actions** — they run on the server, have access to the session token via `lib/auth.ts getToken()`, and are called directly from client components without an explicit API route. This is why there are no `/api/cart`, `/api/orders` routes — Server Actions replace that layer.

The pattern is consistent:
```
getToken() → attach to Authorization header → fetch backend → return typed result
```

Use Server Actions for any operation that touches the authenticated backend. Do not put fetch logic directly in client components.

### `services/` — API Client Functions

Thin wrappers around `fetch` for backend endpoints. Unlike Server Actions, these can be called from both server and client contexts. Currently used for:
- `auth.services.ts` — signUp, signIn, logout, getCurrentUser (called by NextAuth credentials provider)
- `profile.services.ts` — CRUD for student/company profile data

The distinction from `actions/`: services are pure fetch wrappers with no session/cookie awareness; actions orchestrate session + fetch + revalidation.

### `providers/` — React Context

Two providers, both wrapped at the root layout level:

- **`auth-provider.tsx`** — Wraps NextAuth's `SessionProvider`. Exists as a separate file because `SessionProvider` is a client component and the root layout is a server component — the wrapper isolates the client boundary.
- **`cart-Provider.tsx`** — Custom `CartContext` for cart item count. Cart state is the only global UI state that needs to be shared across many components (navbar badge, product pages, checkout). Everything else is local `useState`.

### `lib/` — Configuration & Cross-Cutting Utilities

- **`auth.ts`** — The NextAuth `authOptions` object. This is the most security-sensitive file. The JWT callback stores the backend token; the session callback exposes it as `session.accessToken`. The `getToken()` helper reads from the server-side session for use in Server Actions.
- **`cookie-token.ts`** — Client-side cookie helpers for the auth token. Used as a secondary storage alongside the NextAuth session for cases where the session is not yet hydrated.
- **`utils.ts`** — The `cn()` helper (clsx + tailwind-merge). Every component uses this for conditional classnames.
- **`validationSchema/auth.schema.ts`** — Zod schemas for register and login forms. The phone regex (`/^01[0125][0-9]{8}$/`) is Egyptian mobile format — the platform targets Egyptian universities.

### `interfaces/` and `types/`

- **`interfaces/`** — All TypeScript interfaces for domain entities (Product, Brand, Cart, User, Profile). `index.ts` is the main export barrel. These represent the backend API response shapes.
- **`types/next-auth.d.ts`** — Module augmentation that extends NextAuth's built-in `Session`, `User`, and `JWT` types to include `accessToken` and the custom `UserInfoI` shape. Required because NextAuth's defaults don't include role or backend token.

### `utils/`

Stateless pure utilities with no React or Next.js dependencies:
- `audio.ts` — Web Audio API oscillator functions for UI click/tick sounds. Uses triangle and sine waves generated in-browser; no audio files needed.

---

## Primary Data Flow Patterns

### 1. Authentication Flow

```
Login page
  → React Hook Form + Zod (client validation)
  → signIn("credentials") [NextAuth client]
  → /api/auth/signin [NextAuth server]
  → signInUser() in services/auth.services.ts
  → Backend POST /auth/login → { token, user }
  → jwtDecode(token) → extract user metadata
  → NextAuth JWT callback: stores token + user in server-side JWT
  → NextAuth session callback: surfaces as session.user + session.accessToken
  → Redirect to role-specific dashboard
  → ProtectedRoute checks session.user.role on every protected page
```

**Why JWT strategy, not database sessions?** The backend is a separate service that owns its own JWT. NextAuth's JWT strategy wraps that token in a signed cookie so the frontend never needs its own session database.

### 2. Protected Page Access

```
Any (pages)/ route renders
  → <ProtectedRoute requiredRoles={["student"]}> checks useSession()
  → status === "loading": show spinner
  → status === "unauthenticated": redirect to login
  → role not in requiredRoles: show "Access Denied"
  → role === "admin": bypass all role checks
  → else: render children
```

### 3. Server Action Data Fetching

```
Client component calls import { addToCart } from "@/actions/cart.action"
  → Server Action runs on server
  → getToken() reads from NextAuth server-side session
  → fetch(backendUrl, { headers: { token } })
  → returns typed result to client component
  → client updates local state or calls router.refresh()
```

**Why Server Actions instead of a client-side API layer?** Keeps the backend token on the server. The client never holds or sends the raw JWT directly — the Server Action is the authenticated proxy.

### 4. Public Page Data (ISR)

```
Server Component renders at build/request time
  → fetch(backendUrl, { next: { revalidate: 3600 } })
  → Next.js caches response at CDN edge for 1 hour
  → No auth token needed; public data only
```

Used for landing page content (brands, categories, featured tasks).

---

## Role-Based Access Model

| Role | Access |
|---|---|
| `student` | `/student/*` routes, student profile, task browsing |
| `company` | `/company/*` routes, company profile, task creation |
| `admin` | All routes (bypasses role checks in ProtectedRoute) |
| Unauthenticated | Public routes (`/`, `/about`, `/contact`, `/(auth)/*`) |

Role is stored in the NextAuth JWT and session. The `ProtectedRoute` component is the single enforcement point — there is no middleware-level route protection currently.

---

## Key Constraints & Decisions for Fresh Context

1. **No Redux or Zustand.** State is local (`useState`) or NextAuth session. Cart count is the only shared client state (Context). If global state grows, add Zustand before reaching for Redux.

2. **Hardcoded mock data in dashboards.** As of the current state, student and company dashboard components render hardcoded task arrays and skill data. These are placeholders pending real API integration from the backend service at `localhost:5001`.

3. **`(auth)/` layout excludes navbar intentionally.** Do not add the navbar to the auth layout — auth pages are designed as full-screen focused flows.

4. **Landing page sections use a hybrid Framer Motion + GSAP model.** 
   - **GSAP ScrollTrigger:** Manages scroll-driven choreography (scrub, pin, section entry staggers). Shared utilities live in `home/_lib/gsap-init.ts`.
   - **Framer Motion:** Handles interactive hover effects (like card tilting/glow) and AnimatePresence transitions.
   - **3D Depth:** Managed via `globals.css` utilities (`.perspective-hero`, `.preserve-3d`) and `rotateX/Y` transforms.
   - All landing page data is currently static in component files. When real data is needed, convert to Server Components.

5. **Backend base URL:** `process.env.NEXT_PUBLIC_BASE_URL` defaults to `http://localhost:5001/api`. Remote image patterns in `next.config.ts` whitelist `localhost:5000` — there may be a port inconsistency to reconcile when deploying.

6. **GitHub API route has no auth guard.** `/api/github/pinned` is publicly callable. It is rate-limited by GitHub's unauthenticated limits unless `GITHUB_TOKEN` is set in environment variables.


Currently we have 3 roles
admin
student
role

# 3. HyperSaaS Agent Review

Purpose: handoff document for any coding agent to close the highest-impact gaps and align UnFold with Stripe/Vercel/Linear execution standards.

Last updated: 2026-04-22

---

## Open Questions / Tech Debt

1. **Hardcoded dashboard data** — Both student and company dashboards render mock arrays. Needs wiring to the Express backend.
2. **No middleware-level route protection** — `ProtectedRoute` is the only gate, and it runs client-side. Any direct request to `/student/*` will still render before the redirect kicks in.
3. **Port inconsistency** — `NEXT_PUBLIC_BASE_URL` defaults to `localhost:5001`, but `next.config.ts` whitelists `localhost:5000` for remote images. Reconcile before deploying.
4. **Mobile Lighthouse at 50/100** — Further reduction of the animation bundle is likely the highest-impact next step.
5. **Recharts integration** — Task performance chart component added but may need optimization for LCP.


We removed the custom cursor from all but kept the code incase we need it later

---

## Dev Credentials (local only)

| Field | Value |
|---|---|
| Email | `admin@admin.com` |
| Password | `admin123` |
| Role | `admin` (bypasses all role guards) |

---

