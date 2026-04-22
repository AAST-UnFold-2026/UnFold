# UnFold — Architecture Reference

> This document explains **why** the project is structured the way it is. It is written for a fresh AI or engineer who needs system-level understanding without re-scanning the codebase.

---

## What UnFold Is

UnFold is a **talent marketplace** that connects students with companies via task-based projects. Students build their portfolios by completing real company tasks; companies discover talent through project output rather than resumes. There are two authenticated user roles — `student` and `company` — plus an `admin` bypass role.

---

## Tech Stack

| Layer | Choice | Why |
|---|---|---|
| Framework | **Next.js 16** (App Router) | Server Components + Server Actions collapse the BFF layer; ISR gives free caching for public pages |
| Language | **TypeScript 5** | Two-sided platform requires strict interfaces between student/company data shapes |
| Styling | **Tailwind CSS 4 + Shadcn/UI** | Utility-first keeps component-level styles collocated; Shadcn gives accessible primitives without a full component library lock-in |
| Animation | **Framer Motion + GSAP** | Framer Motion handles declarative scroll/mount animations; GSAP reserved for complex timeline sequences |
| Forms | **React Hook Form + Zod** | RHF avoids re-renders on every keystroke; Zod schemas are shared between client validation and (eventually) server-side API validation |
| Auth | **NextAuth v4 (JWT strategy)** | Backend already owns the JWT; NextAuth wraps it so `useSession()` works universally without rebuilding session infra |
| 3D | **Three.js / @react-three/fiber** | Hero section uses 3D particle canvas for visual differentiation — isolated to one component so the dependency doesn't bleed |
| PDF | **html2canvas + jsPDF** | Student ATS resume must export client-side without a server roundtrip |

**Design tokens** live in `src/app/globals.css` as CSS custom properties (`--primary: #842DFF`, `--background: #020008`, etc.). Tailwind consumes them, keeping the visual language consistent across the dark-themed UI.

---

## Theme System

The app uses `next-themes` with `attribute="class"` and `defaultTheme="dark"`. The `.dark` class is applied to `<html>` and drives CSS variable overrides in `globals.css`.

| Context | Mode | Navbar |
|---|---|---|
| `/`, `/about`, `/contact` | Always dark (explicit colors) | `navbar.tsx` (marketing) |
| `/login`, `/register`, `/forgetPass` | Always dark | `navbar.tsx` (marketing) |
| `/student/*`, `/company/*` | Theme-aware (light default → toggle) | `app-navbar.tsx` |

**Color tokens** — defined in `globals.css` as CSS custom properties on `:root` (light) and `.dark`:
- Light: `#F8F9FC` background, `#0F172A` foreground, `#FFFFFF` card
- Dark: `#020008` background, `#ffffff` foreground, `#0A0A0C` card
- Primary `#842DFF` and semantic colors (`--success`, `--warning`, `--error`) are identical in both modes.

The `ThemeToggle` component lives in `app-navbar.tsx` only — marketing pages are intentionally always dark and have no toggle.

---

## Directory Responsibilities

```
src/
├── app/                   # Routing, layouts, pages, API routes
│   ├── layout.tsx         # Root: ThemeProvider + AuthProvider + noise overlay
│   ├── (marketing)/       # Public marketing route group (always dark)
│   │   ├── layout.tsx     # Adds MarketingNavbar + Footer
│   │   ├── page.tsx       # Landing page (URL: /)
│   │   ├── about/         # URL: /about
│   │   └── contact/       # URL: /contact
│   ├── (auth)/            # Auth route group (dark, no footer)
│   │   ├── layout.tsx     # Adds MarketingNavbar for brand continuity
│   │   ├── login/
│   │   ├── register/
│   │   └── forgetPass/
│   ├── (pages)/           # Protected app route group
│   │   ├── layout.tsx     # Adds AppNavbar (theme-aware, role-based nav)
│   │   ├── home/          # Landing page section COMPONENTS (not a route)
│   │   ├── student/       # Student-only routes
│   │   └── company/       # Company-only routes
│   └── api/               # Next.js API route handlers
├── components/
│   ├── ui/                # Shadcn primitive components
│   └── common/            # Shared layout/UX components
│       ├── navbar.tsx     # Marketing navbar (landing + auth pages only)
│       ├── app-navbar.tsx # App navbar (authenticated pages, has ThemeToggle)
│       └── theme-toggle.tsx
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

Next.js App Router owns all routing. Two **route groups** create layout boundaries without affecting URL paths:

- **`(auth)/`** — Login, register, forgot-password. Has its own `layout.tsx` that deliberately excludes the navbar and footer. These pages must feel separate from the app shell.
- **`(pages)/`** — All post-login routes. Inherits the root layout (navbar + footer). All pages here render inside a `<ProtectedRoute>` that enforces role checks.

The **`home/`** directory inside `(pages)/` is a collection of landing page *sections* (hero, stats, testimonials, etc.), not a route itself. Each section is a self-contained client component so animations are isolated and the root page composes them without knowing their internals.

**API routes** (`app/api/`) are minimal:
- `/api/auth/[...nextauth]` — NextAuth catch-all; do not touch without understanding the JWT callback chain in `lib/auth.ts`.
- `/api/github/pinned` — Student portfolio feature. Scrapes GitHub pinned repos, detects tech stack from `package.json` and README, and returns structured project data. Rate-limit aware with a GITHUB_TOKEN fallback.

### `components/` — UI Primitives vs. Shared Layout

Split into two buckets for a reason:

- **`ui/`** — Shadcn/UI components (Button, Card, Input, etc.). These are copied-in and owned; modify them freely to match the design system. Do not add business logic here.
- **`common/`** — Shared layout and UX components that appear across pages (Navbar, Footer, CustomCursor, CompanyMarquee). The Navbar is the most complex component in the codebase (~35KB) — it handles sticky behavior, role-aware dropdowns, and authentication state. Touch with care.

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

4. **`home/` sections are client components with no data fetching.** All landing page data is currently static/hardcoded in component files. When real data is needed, convert to Server Components and fetch in the parent `page.tsx`.

5. **Backend base URL:** `process.env.NEXT_PUBLIC_BASE_URL` defaults to `http://localhost:5001/api`. Remote image patterns in `next.config.ts` whitelist `localhost:5000` — there may be a port inconsistency to reconcile when deploying.

6. **GitHub API route has no auth guard.** `/api/github/pinned` is publicly callable. It is rate-limited by GitHub's unauthenticated limits unless `GITHUB_TOKEN` is set in environment variables.
