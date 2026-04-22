# CLAUDE.md - UnFold Frontend Agent Standard (HyperSaaS Edition)

Purpose: enforce Vercel/Stripe/Linear-style engineering discipline for AI-assisted development in this repository.

---

## 1) Decision Precedence (Highest to Lowest)

1. Direct user instruction in current chat
2. Repository safety and security constraints
3. This `CLAUDE.md`
4. Architecture/design docs in `docs/`
5. Local implementation convenience

If two rules conflict, follow the higher item and note the trade-off in your final response.

---

## 2) Product and Access Model

UnFold is a two-sided marketplace: students complete real company tasks, companies discover talent through output.

Roles:

- `student`
- `company`
- `admin` (global bypass)

Route access intent:

- Public: marketing pages + auth pages
- Protected: `/student/*`, `/company/*`
- Enforcement point: `ProtectedRoute` + NextAuth session role

Do not alter role semantics or bypass behavior unless explicitly requested.

---

## 3) Architecture Boundaries (Non-Negotiable)

Primary structure:

- `src/app/(marketing)/` public, conversion-focused experience
- `src/app/(auth)/` login/register/forgot-password focused UX
- `src/app/(pages)/` authenticated app experience
- `src/actions/` authenticated server operations (`"use server"`)
- `src/services/` fetch wrappers and API abstractions
- `src/components/ui/` primitive UI only
- `src/components/common/` truly shared cross-group components

Rules:

- Keep marketing/auth/app concerns isolated.
- Place components where they are primarily used.
- Do not move files across route groups without a concrete architectural reason.

---

## 4) HyperSaaS UI/Theme Contract

### Mandatory styling rules

- Token-first styling: use variables in `src/app/globals.css`.
- Avoid hardcoded hex in components (except tightly justified one-off cases).
- Respect existing visual rhythm (8px spacing system).
- Preserve subtle borders/shadows over heavy visual effects.

### Theme isolation

- Marketing uses marketing visual language and stays isolated.
- App uses app tokens and theme behavior.
- No token cross-contamination between marketing and app layers.

When uncertain, copy an existing nearby pattern before introducing new styling logic.

---

## 5) Security and Compliance Rules

- Never log secrets, tokens, cookies, credentials, or full user PII.
- Never commit `.env*`, keys, or credential files.
- Do not expose backend JWTs in client-side debug output.
- Keep auth-sensitive logic centralized (`lib/auth.ts`, server actions, services).
- Use safe defaults on all new network code: explicit error handling, status checks, and typed returns.

If a change could reduce auth/security guarantees, stop and ask before proceeding.

---

## 6) Data and API Discipline

- Keep data fetching/mutations in `actions/` and `services/`, not scattered in UI trees.
- Keep response shapes typed and aligned with `interfaces/` and module augmentations.
- Preserve backward compatibility for existing consumers unless user requests breaking changes.
- For new API integrations, define clear failure states (loading/error/empty/success).

No hidden contract changes: if shape changes, update all call sites in the same task.

---

## 7) Performance Budgets and Interaction Quality

- Default to server components unless client interactivity is required.
- Keep client component surfaces small and intentional.
- Treat animation libraries as budget-sensitive; scope motion to high-impact areas only.
- Lazy-load heavyweight experiences when possible.
- Avoid unnecessary rerenders and broad context churn.

Every UI enhancement should preserve responsiveness on mid-range mobile devices.

---

## 8) Code Quality Standards

- TypeScript-first: avoid `any`; if unavoidable, isolate and annotate why.
- Prefer composition over large coupled components.
- Follow existing naming conventions and `@/` import style.
- Keep comments sparse and meaningful (only for non-obvious logic).
- New dependencies require clear justification and ecosystem fit.

No speculative abstractions: build only what current use-cases require.

---

## 9) PR/Delivery Quality Gates (Agent Must Enforce)

Before declaring completion, ensure:

1. Lint passes for changed files (or explain unresolved existing issues).
2. Build/type-check implications are addressed for touched paths.
3. No route-group boundary violations were introduced.
4. Theme/token contract remains intact.
5. Role/access behavior is unchanged unless explicitly requested.
6. Diff is focused; no unrelated file churn.

If any gate cannot be verified, report exactly what remains and why.

---

## 10) Git and Change Safety

- Never run destructive git commands (`reset --hard`, `checkout --`, force-push) unless explicitly asked.
- Never revert unrelated user changes.
- If unexpected concurrent edits appear, pause and ask.
- Keep commits atomic and intent-driven when the user asks for commits.

Prioritize repository integrity over speed.

---

## 11) Required Docs Awareness

Treat the following as architecture intent sources:

- `docs/architecture.md`
- `docs/history.md`
- `docs/DESIGN_SYSTEM.md`

If code and docs diverge, follow current user instructions first, then update or flag docs drift.

---

## 12) Agent Execution Protocol (Default)

For every substantial task:

1. Classify target area: `(marketing)`, `(auth)`, `(pages)`, shared, or infra.
2. Reuse existing local patterns.
3. Implement minimal complete solution.
4. Run quick validation (lint/checks applicable to touched files).
5. Return concise change rationale + any residual risks.

If requirements are ambiguous, ask one high-leverage clarification question, not many small ones.

---

## 13) Project Runtime Facts

- Frontend framework: Next.js App Router + TypeScript
- Auth: NextAuth JWT strategy
- Backend base URL: `NEXT_PUBLIC_BASE_URL` (typically `http://localhost:5001/api`)
- Current role set: `admin`, `student`, `company`

Keep new work aligned with this reality unless the user requests migration/change.
