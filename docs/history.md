# UnFold — Project History

> Running log of major decisions, refactors, and milestones. Each entry is dated and briefly explains the **why**, not just the **what**. Append new entries at the top.

---

## Current Status

- **Project:** UnFold — graduation project, two-sided talent marketplace (students ↔ companies)
- **Stack:** Next.js 16 (App Router) · TypeScript 5 · Tailwind CSS 4 · NextAuth v4 (JWT) · custom Express backend at `localhost:5001`
- **Team:** Shared project (multiple contributors working on different sections)
- **Recent performance work:** Refactored for mobile performance — Lighthouse mobile score currently at **50/100** (ongoing)
- **Branch:** `feature/home-page`

---

## Timeline

### 2026-04-22 — Theme system + navbar split
Introduced a dual-theme system with `next-themes`:
- Light mode (`:root`) for authenticated app pages — `#F8F9FC` bg, `#0F172A` text, `#FFFFFF` cards
- Dark mode (`.dark`) for the current marketing/auth experience — unchanged palette
- Primary `#842DFF` + semantic colors are shared across both modes
- Introduced `ThemeToggle` (sun/moon) — lives only in the app navbar

Split the navbars:
- `navbar.tsx` (marketing) is now used **only** on `/`, `/about`, `/contact`, and the auth pages
- `app-navbar.tsx` is new — used on all `/student/*` and `/company/*` routes, carries the theme toggle and role-based links

Route group restructure:
- Landing + about + contact moved into `app/(marketing)/` with its own layout
- New `app/(pages)/layout.tsx` wraps authenticated routes with `AppNavbar`
- Auth layout now carries the marketing navbar for brand continuity
- Root layout stripped down to providers + noise overlay only

**Why:** The student dashboard was coded in light mode while the rest of the site was dark — visually inconsistent. A proper theme system fixes this and gives users control. The navbar split was needed because the marketing navbar's scroll-hide + dropdown chrome doesn't fit an app context.

### Earlier — Mobile performance refactor
Baseline Lighthouse mobile score landed at 50/100. Heavy animation libraries (Framer Motion + GSAP + Three.js) and the 35KB `navbar.tsx` are the leading suspects. Further work pending.

### Earlier — Company dashboard scaffolding
Mock company dashboard added in `(pages)/company/dashboard/page.tsx`. Uses purple-on-dark aesthetic with sidebar + main + right panel grid.

### Earlier — Student tasks + applied tasks
Created `(pages)/student/tasks/page.tsx` and applied-tasks view. Data is currently hardcoded pending backend integration.

---

## Key Open Questions / Tech Debt

1. **Hardcoded dashboard data** — Both student and company dashboards render mock arrays. Needs wiring to the Express backend.
2. **No middleware-level route protection** — `ProtectedRoute` is the only gate, and it runs client-side. Any direct request to `/student/*` will still render before the redirect kicks in.
3. **Port inconsistency** — `NEXT_PUBLIC_BASE_URL` defaults to `localhost:5001`, but `next.config.ts` whitelists `localhost:5000` for remote images. Reconcile before deploying.
4. **Mobile Lighthouse at 50/100** — Further reduction of the animation bundle is likely the highest-impact next step.
5. **Marketing sections still use hardcoded dark colors** — Intentional (marketing is always dark), but means a future dark-only/light-only toggle on marketing would require more work.
