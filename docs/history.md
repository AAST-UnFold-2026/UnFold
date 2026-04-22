# UnFold — Project History

> Running log of major decisions, refactors, and milestones. Each entry is dated and briefly explains the **why**, not just the **what**. Append new entries at the top.

---

## Current Status

- **Project:** UnFold — graduation project, two-sided talent marketplace (students ↔ companies)
- **Stack:** Next.js 16 (App Router) · TypeScript 5 · Tailwind CSS 4 · NextAuth v4 (JWT) · custom Express backend at `localhost:5001`
- **Team:** Shared project (multiple contributors working on different sections)
- **Recent work:** HyperSaaS theme system + folder restructure → production-ready
- **Branch:** `feature/home-page`

---

## Timeline

### 2026-04-22 — Student dashboard consistency pass
Refined the authenticated student shell to feel more Stripe/Vercel-like and reduced layout drift.

**Student sidebar:**
- Removed the extra sidebar header copy (`Navigation` / `Student workspace`) so the collapse control reads cleaner.
- Moved the collapse control into the sidebar header area and aligned it with the rest of the shell chrome.
- Standardized sidebar spacing, label weight, and muted/active colors to match the app design tokens.
- Moved the sidebar ownership into `student/dashboard/layout.tsx` so only the dashboard route shows the dashboard shell.
- Kept the parent student layout chrome-free so other student pages can reuse the same app shell without the sidebar.

**Student dashboard page:**
- Tightened the page container to use consistent outer padding and vertical rhythm.
- Increased section gaps between the banner, stat cards, chart/list grid, and completed projects block.
- Kept the page aligned to the same token-first spacing system used by the app navbar/footer.

**Theme tokens:**
- Dark app mode primary now resolves to `#C39DFF` via `--primary-dark` / `--primary` in `globals.css`.
- This keeps app navbar/footer and other `var(--primary)` surfaces visually consistent in dark mode without changing component-level usage.

**Handoff note:**
- Next agent should continue the same consistency pass on the remaining authenticated pages, especially company surfaces and any student subpages that still hardcode violet hex values.
- Favor token usage (`var(--primary)`, `--foreground`, `--muted-foreground`, `--border`) over one-off hardcoded colors.
- Keep spacing in 8px multiples and prefer existing shell patterns instead of introducing new visual variants.

### 2026-04-22 — HyperSaaS frontend hardening pass (theme-first)
Implemented the first full HyperSaaS execution slice focused on visual contracts, route integrity, and guardrail automation.

**Theme + Layout ownership:**
- Removed cross-layout chrome hide hacks (pathname-based and CSS ID suppression).
- Made `/(pages)/layout.tsx` minimal and added `/(pages)/company/layout.tsx` to own company app chrome.
- Updated core auth/protected shells to semantic token usage in place of hardcoded background values.
- Removed runtime font `<link>` injection from student layout.

**Route consistency:**
- Added centralized role-aware route helpers in `src/lib/routes.ts`.
- Replaced legacy `/dashboard`, `/profile`, `/settings` usage in active auth/marketing/student route flows.

**Security + access:**
- Updated middleware/proxy protection from legacy namespaces to `/student/:path*` and `/company/:path*`.
- Removed sensitive credentials/sign-in payload logging from auth options.
- Removed localStorage user persistence in auth service flow and tightened cookie attributes.

**Quality gates:**
- Added `typecheck` and `test` scripts.
- Added CI workflow for lint + typecheck + build + test.
- Added minimal route smoke tests.

**Validation:**
- `npm run test` passes.
- `npm run typecheck` passes.
- `npm run lint` still reports existing repo-wide backlog issues outside this focused slice.

### 2026-04-22 — HyperSaaS theme system + folder restructure
**Major refactor to match Stripe/Vercel standards:**

**Theme System:**
- Introduced CSS variables for marketing (`--marketing-bg`, `--marketing-text`, etc.)
- No hardcoded colors — all use `var(--*)` or inline styles
- Marketing always dark, app always light (no theme toggle on marketing)
- Marketing colors completely isolated from app theme switching

**Folder Structure:**
- Moved `/src/app/(pages)/home/` → `/src/app/(marketing)/home/`
- Home landing page now correctly in marketing route group
- `(pages)` group reserved for authenticated app only
- `(marketing)` group owns: `/`, `/about`, `/contact`, auth pages + home sections

**Component Isolation:**
- Marketing navbar uses only `--marketing-*` variables
- App navbar (app-navbar) is separate, uses light theme
- CustomCursor moved to marketing layout only
- Footer uses `--marketing-*` variables
- No cross-contamination between marketing and app CSS

**Why:** Stripe/Vercel keep marketing pages (landing, pricing, docs) completely separate from authenticated app. Prevents theme flickering, simplifies maintenance, and gives marketing full visual control without affecting app users. CSS variables replace hardcoding for enterprise-grade maintainability.

**Files Updated:**
- Moved: `home/` folder (14 component files)
- Updated: `(marketing)/page.tsx` imports + bg color
- Updated: globals.css (added marketing variables + utilities)
- Updated: hero, bottom-cta, company-ticker, browse-sections, company-section, testimonials, unified-feature-section (all use CSS vars)
- Updated: navbar, footer (use marketing variables)

### 2026-04-22 — Theme system + navbar split
Introduced a dual-theme system with `next-themes`:
- Light mode (`:root`) for authenticated app pages — `#F8F9FC` bg, `#0F172A` text, `#FFFFFF` cards
- Dark mode (`.dark`) for the marketing/auth experience — unchanged palette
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

## Open Questions / Tech Debt

1. **Hardcoded dashboard data** — Both student and company dashboards render mock arrays. Needs wiring to the Express backend.
2. **No middleware-level route protection** — `ProtectedRoute` is the only gate, and it runs client-side. Any direct request to `/student/*` will still render before the redirect kicks in.
3. **Port inconsistency** — `NEXT_PUBLIC_BASE_URL` defaults to `localhost:5001`, but `next.config.ts` whitelists `localhost:5000` for remote images. Reconcile before deploying.
4. **Mobile Lighthouse at 50/100** — Further reduction of the animation bundle is likely the highest-impact next step.
5. **Recharts integration** — Task performance chart component added but may need optimization for LCP.


We removed the custom cursor from all but kept the code incase we need it later