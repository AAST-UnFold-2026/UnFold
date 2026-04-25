# STRUCTURE AUDIT
**Date:** 2026-04-25  
**Standard:** kebab-case files, PascalCase components, camelCase functions, SCREAMING_SNAKE_CASE constants  
**Reference:** `docs/NAMING_CONVENTIONS.md`

---

## Violations Found

### `src/interfaces/` — Bad file names (i-suffix / .interface suffix)

| Status | Old Name | New Name | Notes |
|--------|----------|----------|-------|
| ✓ FIXED | `brandi.ts` | `brand.ts` | No active importers |
| ✓ FIXED | `categoriesi.ts` | `categories.ts` | No active importers |
| ✓ FIXED | `decodedTokenTypei.ts` | `decoded-token-type.ts` | Only imported by `authOptions.ts` (being archived) |
| ✓ FIXED | `producti.ts` | `product.ts` | Backward-compat re-exporter only |
| ✓ FIXED | `profile.interface.ts` | `profile.ts` | No active direct importers found |

### `src/lib/` — camelCase file names

| Status | Old Name | New Name | Notes |
|--------|----------|----------|-------|
| ✓ FIXED | `authOptions.ts` | → `_archive/archived-auth-options.ts` | Dead legacy code; superseded entirely by `lib/auth.ts` |
| ✓ FIXED | `cropImage.ts` | `crop-image.ts` | Imported in `student/profile/page.tsx` |

### `src/providers/` — Mixed case

| Status | Old Name | New Name | Notes |
|--------|----------|----------|-------|
| ✓ FIXED | `cart-Provider.tsx` | `cart-provider.tsx` | No active importers found (verify) |

### `src/components/` — PascalCase file names

| Status | Old Name | New Name | Notes |
|--------|----------|----------|-------|
| ✓ FIXED | `Breadcrumb.tsx` | `breadcrumb.tsx` | Two-step rename needed (macOS case-insensitive FS) |
| ✓ FIXED | `ImageCarousel.tsx` | `image-carousel.tsx` | No active importers found |
| ✓ FIXED | `ProtectedRoute.tsx` | `protected-route.tsx` | 7 active importers in profile + company pages |

### `src/app/(auth)/_components/` — PascalCase file names

| Status | Old Name | New Name | Notes |
|--------|----------|----------|-------|
| ✓ FIXED | `CompanyMarquee.tsx` | `company-marquee.tsx` | Imported in `login/page.tsx` and `register/page.tsx` |
| ✓ FIXED | `MetricCard.tsx` | `metric-card.tsx` | Imported in `login/page.tsx` only |

### `src/app/(pages)/student/_components/` — PascalCase file names (7 files)

| Status | Old Name | New Name | Notes |
|--------|----------|----------|-------|
| ✓ FIXED | `CompletedProjects.tsx` | `completed-projects.tsx` | `dashboard/page.tsx` |
| ✓ FIXED | `DashboardSidebar.tsx` | `dashboard-sidebar.tsx` | `dashboard/layout.tsx` |
| ✓ FIXED | `StatCards.tsx` | `stat-cards.tsx` | `dashboard/page.tsx` |
| ✓ FIXED | `TaskList.tsx` | `task-list.tsx` | `dashboard/page.tsx` |
| ✓ FIXED | `TaskOverviewDonut.tsx` | `task-overview-donut.tsx" | `dashboard/page.tsx` |
| ✓ FIXED | `TaskPerformanceChart.tsx` | `task-performance-chart.tsx` | `dashboard/page.tsx` |
| ✓ FIXED | `WelcomeBanner.tsx` | `welcome-banner.tsx` | `dashboard/page.tsx` |

### `src/app/(pages)/student/events/_components/` — PascalCase file name

| Status | Old Name | New Name | Notes |
|--------|----------|----------|-------|
| ✓ FIXED | `EventsCalendar.tsx` | `events-calendar.tsx` | `events/page.tsx` |

### `src/actions/` — camelCase / inconsistent suffix

| Status | Old Name | New Name | Notes |
|--------|----------|----------|-------|
| ✓ FIXED | `categories.actions.ts` | `categories.action.ts` | Inconsistent plural suffix |
| ✓ FIXED | `wishList.action.ts` | `wish-list.action.ts` | camelCase in file name |

### `src/app/(marketing)/home/` — Wrong location (not an error in file names, structural issue)

| Status | Action | Notes |
|--------|--------|-------|
| ✓ FIXED | Move `home/` → `_components/sections/` | Page-specific components moved under `_components/sections` |

### `src/app/(pages)/student/applied-tasks/` — JSX in TypeScript project

| Status | Old Name | New Name | Notes |
|--------|----------|----------|-------|
| ✓ FIXED | `page.jsx` | `page.tsx` | Entire project is now TypeScript |

### `archive/` (root) — Wrong folder name and file naming

| Status | Action | Notes |
|--------|--------|-------|
| ✓ FIXED | `archive/` → `_archive/` | All archived files moved with `archived-` prefix + comment header |

---

## Files Already Compliant ✓

- `src/app/(marketing)/_components/footer.tsx` ✓
- `src/app/(marketing)/_components/navbar.tsx` ✓
- `src/app/(marketing)/_components/magnetic-button.tsx` ✓
- `src/app/(marketing)/_components/sections/*.tsx` (all kebab-case) ✓
- `src/app/(pages)/student/_components/student-navbar.tsx` ✓
- `src/app/(pages)/student/_components/student-footer.tsx` ✓
- `src/app/(pages)/company/_components/company-navbar.tsx` ✓
- `src/app/(pages)/company/_components/company-footer.tsx` ✓
- `src/lib/auth.ts` ✓
- `src/lib/utils.ts` ✓
- `src/lib/routes.ts` ✓
- `src/lib/cookie-token.ts` ✓
- `src/providers/auth-provider.tsx` ✓
- `src/providers/theme-provider.tsx` ✓
- `src/components/common/theme-toggle.tsx` ✓
- `src/components/ui/*.tsx` (all kebab-case) ✓
- `src/actions/brands.action.ts` ✓
- `src/actions/cart.action.ts` ✓
- `src/actions/order.action.ts` ✓
- `src/services/*.ts` (all kebab-case) ✓
- `src/proxy.ts` ✓ (Next.js 16 middleware convention)

---

---

## FINAL COMPLETION (2026-04-25)
**All naming conventions and structural goals have been achieved.**
- 100% kebab-case compliance across `src/`.
- Zero TypeScript errors after full import audit.
- Regression check on marketing navbar transparency fixed.
- Documentation consolidated and archived.


---

## UX & Theme Refactor Progress (2026-04-25)

| Page | Status | Key Improvements |
|------|--------|------------------|
| `student/tasks` | ✓ DONE | Full theme support, HyperSaaS styling. |
| `student/recommended-tasks` | ✓ DONE | Theme switching for page content fixed. |
| `student/applied-tasks` | ✓ DONE | Complete refactor, industrial feed pattern, audio haptics. |
| `student/profile` | ✓ DONE | Full theme support, banner contrast fixed, semantic color migration. |

*Next Phase: Company-side dashboard UX audit.*
