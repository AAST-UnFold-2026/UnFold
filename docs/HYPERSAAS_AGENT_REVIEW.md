# UnFold HyperSaaS Agent Review

Purpose: handoff document for any coding agent to close the highest-impact gaps and align UnFold with Stripe/Vercel/Linear execution standards.

Last updated: 2026-04-22

---

## Executive Status

- Documentation baseline is now strong on both repos.
- Remaining blockers are mostly runtime policy/security and contract consistency.
- Priority is to fix auth/role enforcement and route/theme contract drift before visual polish.

## Implementation Update (2026-04-22)

Completed in this pass:

- Student dashboard consistency pass:
   - Removed the extra sidebar header copy from the student dashboard shell.
   - Moved the collapse control into the sidebar header area and aligned it with the rest of the shell chrome.
   - Tightened the dashboard page container, grid gaps, and section spacing so the page rhythm is consistently 8px-based.
   - Moved the sidebar into `student/dashboard/layout.tsx` so the dashboard shell only appears on the dashboard route.
- Dark-mode theme token update:
   - Added `--primary-dark: #C39DFF` and pointed dark app mode `--primary` at it.
   - This affects app navbar/footer and any other app-shell surfaces that use `var(--primary)`.
- Documentation handoff:
   - Updated design-system and architecture docs to describe the new dark app primary token.
   - Added a handoff note for the next agent to continue the same token-first consistency pass on remaining pages.

- Theme-first shell alignment:
  - Removed cross-layout hide hacks from marketing navbar/footer and student layout.
  - Moved app shell ownership so company has dedicated `/(pages)/company/layout.tsx`.
  - Tokenized core auth/protected shell backgrounds from hardcoded hex to semantic tokens.
- Route consistency:
  - Added centralized role-aware route helpers in `src/lib/routes.ts`.
  - Replaced legacy `/dashboard`, `/profile`, `/settings` references in active auth/marketing/student navigation flows.
- Security/access hardening:
  - Updated `src/proxy.ts` to protect `/student/:path*` and `/company/:path*`.
  - Removed sensitive sign-in logging from `src/lib/authOptions.ts`.
  - Reduced client-side auth persistence risk by removing localStorage user writes in `src/services/auth.services.ts` and tightening cookie attributes in `src/lib/cookie-token.ts`.
- Quality gates:
  - Added `typecheck` and `test` scripts in `package.json`.
  - Added CI workflow at `.github/workflows/ci.yml` for lint/typecheck/build/test.
  - Added minimal route smoke tests in `tests/routes.test.ts`.

Validation snapshot:

- `npm run test` passes.
- `npm run typecheck` passes.
- `npm run lint` still reports existing repo-wide issues unrelated to this targeted pass; these remain as backlog.

---

## Backend Findings (UnFold-Backend-)

### Critical

1. Admin access control is inconsistent.
   - `src/modules/user/routes/admin.routes.js` protects all admin routes with `protect`, but only list route has `authorize('admin')`.
   - Risk: non-admin authenticated users can access/update user records via `/:id`.

### High

2. CORS env contract is not enforced in runtime.
   - `.env.example` defines `CORS_ORIGIN`, but `server.js` uses `origin: true`.
   - Risk: overly permissive production behavior and drift between config and runtime.

### Medium

3. Role model drift across repos.
   - Backend role enum: `student`, `professor`, `admin`, `company`.
   - Frontend docs currently center on `student`, `company`, `admin`.
   - Risk: inconsistent role guards and broken agent assumptions.

4. Port behavior is still ambiguous for onboarding.
   - API docs list `5000` while `.env.example` uses `5001` and runtime can auto-shift.
   - Risk: integration confusion and inconsistent local setups.

---

## Frontend Findings (UnFold)

### Critical

1. Student route protection is not enforced at a reliable server boundary.
   - `src/proxy.ts` protects legacy routes (`/products`, `/checkout`, etc.) instead of `/student/*` and `/company/*`.
   - Some student pages/layouts rely on client behavior rather than hard guardrails.
   - Risk: protected route model is fragile and inconsistent.

2. JWT is persisted in JS-readable storage.
   - `src/lib/cookie-token.ts` writes token with `document.cookie` (not HttpOnly).
   - `src/services/auth.services.ts` also stores user in `localStorage`.
   - Risk: elevated XSS impact and token theft surface.

### High

3. Sensitive auth logging in NextAuth credentials flow.
   - `src/lib/authOptions.ts` logs credentials and signin payload details.
   - Risk: accidental secret/PII exposure in logs.

4. Role-based redirects and nav links still point to legacy routes.
   - `src/app/(auth)/login/page.tsx` redirects non-company users to `/dashboard`.
   - `src/app/(marketing)/_components/navbar.tsx` and `footer.tsx` include legacy links (`/dashboard`, `/profile`, `/settings`).
   - Risk: broken UX and route contract drift.

5. Layout ownership is coupled via pathname and CSS hacks.
   - Marketing nav/footer hide themselves based on pathname checks.
   - `src/app/(pages)/student/layout.tsx` injects CSS to hide global navbar/footer IDs.
   - Risk: brittle layout system and hidden regressions.

### Medium

6. Token-first theme discipline is violated in protected/auth surfaces.
   - Hardcoded colors in components like `ProtectedRoute`, auth pages, and student layout.
   - Student layout injects Google fonts via raw `<link>` at runtime.
   - Risk: visual drift, performance overhead, and hard-to-maintain styling system.

7. Shell ownership overlap between `/(pages)/layout.tsx` and `/(pages)/student/layout.tsx`.
   - Parent renders app navbar globally while student layout renders another complete shell.
   - Risk: duplicated responsibilities and growth friction.

### Low (Quality Gates)

8. No test files found and no CI workflow in frontend repo.
   - `package.json` lacks `typecheck`/`test` scripts.
   - No `.github/workflows` directory detected.
   - Risk: no enforceable quality gate for auth/route regressions.

---

## HyperSaaS Remediation Plan (Execution Order)

### Phase 1 - Security and Access (Do First)

1. Backend admin route hardening:
   - Apply `authorize('admin')` to `GET /api/users/:id` and `PUT /api/users/:id`, or enforce strict self-access + admin override.
2. Frontend protected namespaces:
   - Align `src/proxy.ts` matcher and logic to `/student/:path*` and `/company/:path*`.
3. Remove sensitive logging:
   - Delete credential and signin payload logs in `src/lib/authOptions.ts`.
4. Token storage hardening:
   - Move token handling to secure server-managed cookie strategy; stop storing auth token in JS-readable stores.

### Phase 2 - Route and Layout Integrity

5. Replace legacy routes globally:
   - Remove `/dashboard`, `/profile`, `/settings` references unless real routes exist.
   - Introduce centralized role route helpers (`getRoleDashboardRoute`, `getRoleProfileRoute`).
6. Remove pathname/CSS hiding hacks:
   - Enforce chrome ownership via App Router layouts only.
   - Marketing chrome stays in `/(marketing)/layout.tsx`; app shells stay in `/(pages)` role layouts.
7. Normalize role-shell ownership:
   - Make `/(pages)/layout.tsx` minimal and let nested role layouts own their shells.

### Phase 3 - Design System and Quality Gates

8. Token migration pass:
   - Replace hardcoded colors with `globals.css` semantic variables and utility classes.
9. Font loading normalization:
   - Use `next/font` in root layout, remove runtime `<link>` font injection from route layouts.
10. Add minimum quality pipeline:
   - Add `typecheck` and `test` scripts.
   - Add CI workflow to run `lint`, `typecheck`, `build` on pull requests.
   - Add basic auth/route protection smoke tests.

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
