# Architecture Reference

This document explains the technical foundations, data flow, and structural decisions of the UnFold project.

## 1. Technical Stack

| Layer | Choice |
| :--- | :--- |
| **Framework** | Next.js 16 (App Router) |
| **Language** | TypeScript 5 |
| **Styling** | Tailwind CSS 4 + Shadcn/UI |
| **Motion** | Framer Motion + GSAP |
| **Auth** | NextAuth v4 (JWT Strategy) |
| **Backend** | Express (External at `localhost:5001`) |

---

## 2. Routing & Layouts

We use **Route Groups** to enforce layout boundaries without affecting URLs.

### `(marketing)/` — Public Pages
- **Aesthetic**: Always dark (HyperSaaS).
- **Chrome**: Marketing Navbar + Footer.
- **Scope**: Home (`/`), About, Contact.

### `(auth)/` — Authentication
- **Aesthetic**: Unified with Marketing Shell via a shared 4-layer spatial background. Focused, editorial, and high-fidelity.
- **Chrome**: Marketing-branded header continuity.
- **Scope**: Login, Register, Forgot Password, Team Join.

### `(pages)/` — Authenticated Dashboard
- **Aesthetic**: Theme-aware (Light default, toggle support).
- **Chrome**: Role-specific Navbar + Footer (Student/Company).
- **Protection**: Wrapped in `<ProtectedRoute>` for role enforcement.

### `(pages)/ai-checker/` — Cross-Role Standalone Page
- **Aesthetic**: Theme-aware, same as `(pages)/`.
- **Chrome**: Custom `AICheckerTopbar` (logo + ThemeToggle + conditional profile dropdown or Sign-in button). No role-specific navbar.
- **Protection**: Listed in `isPublicPath` in `proxy.ts`. Auth is enforced **inline** by `LoginGate` — the page is accessible to guests but shows a locked state with callbackUrl-aware login/register links. The backend endpoint (`POST /api/ai/check`) enforces real authentication.

---

## 3. Data Flow Patterns

### Authentication
1. Client calls `signIn("credentials")`.
2. NextAuth calls `signInUser()` in `services/auth.services.ts`.
3. Backend returns a JWT.
4. NextAuth `jwt` callback decodes and stores the token.
5. `session` callback surfaces the token and user info to the frontend.
6. **Multi-Step Registration (Students)**:
   - **Step 0-3**: All data is collected on the client side without intermediate API calls. This allows users to navigate back and edit their information (including password) at any point.
   - **Final Step**: `signUpUser` is called only at the end (Step 3 or Skip), sending the full profile and education data in a single request.
   - **Skip Logic**: Each optional step can be skipped. If a student skips to the end, the account is created with the information accumulated up to that point.
   - **Selective Validation**: We use `react-hook-form` with a shared schema but perform manual `trigger()` calls on specific field subsets for intermediate steps to bypass global validation (e.g., password validation in step 0).

### Mutations (Server Actions)
We use **Next.js Server Actions** (`src/actions/`) for all data mutations.
- Actions run on the server.
- They fetch the backend token using `getToken()`.
- They proxy the request to the external backend.
- This keeps the raw JWT off the client-side JavaScript.

### Shared Logic
- **Services** (`src/services/`): Pure fetch wrappers around API endpoints.
- **Providers** (`src/providers/`): Global Context for Auth, Theme, and UI state (Cart).
- **Hooks**: Custom hooks for scroll progress, session state, and UI haptics.

---

## 4. Theme System

Managed via `next-themes` and CSS variables in `globals.css`.
- **Marketing Variables**: Prefix `--marketing-*`, immune to theme switching.
- **App Variables**: Responds to `.dark` class on `<html>`.
- **Primary Color**: Mode-aware. Light app mode uses `#842DFF`, Dark app mode uses `#C39DFF`.

---

## 5. Middleware & Security
- **`proxy.ts`**: Handles route protection for `/student/*` and `/company/*`.
- **Role Enforcement**: `ProtectedRoute` component gates access based on `session.user.role`.

---

## 6. Development Credentials (Local Only)

For testing purposes in a local environment:

| Field | Value |
| :--- | :--- |
| **Email** | `admin@admin.com` |
| **Password** | `admin123` |
| **Role** | `admin` (Bypasses all role guards) |
