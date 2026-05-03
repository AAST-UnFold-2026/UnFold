# File Structure

Annotated map of the current UnFold project structure. All files and folders follow the `kebab-case` naming standard.

## Root Directory

- `_archive/` - Replaced or deprecated files kept for reference.
- `docs/` - Project documentation (Architecture, History, Standards).
- `public/` - Static assets (images, fonts, noise textures).
- `src/` - Primary source code.
- `package.json` - Dependencies and scripts.
- `tailwind.config.ts` - Tailwind CSS configuration.

## `src/` Directory

- `actions/` - Next.js Server Actions (`*.action.ts`). Orchestrates backend mutations.
- `app/` - Next.js App Router.
  - `(auth)/` - Login, register, and password recovery.
  - `(marketing)/` - Public landing page and sections.
  - `(pages)/` - Protected dashboards (Student, Company).
  - `api/` - Route Handlers: NextAuth, GitHub scraper, and Groq-powered career roadmap generation.
- `components/` - UI Primitives and shared layouts.
  - `ui/` - Low-level primitive components (Shadcn UI).
  - `common/` - Truly shared components (ThemeToggle, Odometer).
- `interfaces/` - TypeScript domain interfaces (Product, Task, User).
- `lib/` - Auth config, shared schemas (Zod), and utility constants.
- `providers/` - React Context providers (Auth, Theme).
- `services/` - Thin fetch wrappers for the external API.
- `utils/` - Stateless pure utility functions.
- `proxy.ts` - Next.js 16 middleware for route protection.

## Key Directories in `app/`

- `(marketing)/_components/sections/` - Self-contained landing page sections (Hero, Gamification, etc.).
- `(pages)/student/_components/` - Student-specific navigation, footer, and dashboard sidebar (includes AI Checker link).
- `(pages)/company/_components/` - Company-specific navigation and footer.
- `(pages)/_components/` - Global app wrappers (SmoothPageWrapper).
- `(pages)/ai-checker/` - Standalone AI detection page (cross-role, inline auth gate, custom topbar).
- `(pages)/student/leaderboard/` - Student leaderboard page and podium/table components.
- `(pages)/student/projects/` - All-projects portfolio management page.
- `(pages)/student/career-roadmap/` - AI-powered career roadmap wizard (Setup → Synthesis → Visualizer).
  - `page.tsx` - Phase orchestrator; manages state machine and Groq API call.
  - `_components/RoadmapSetup.tsx` - 4-step form with free-text role input, back/continue navigation.
  - `_components/RoadmapSynthesis.tsx` - Animated loading screen with error fallback state.
  - `_components/RoadmapVisualizer.tsx` - Compact accordion milestone list; exports `Milestone` interface.
  - `_components/RoadmapExport.tsx` - Off-screen PDF template for `html2canvas` capture.
- `api/career-roadmap/generate/route.ts` - Server-side Route Handler: calls Groq `llama-3.3-70b-versatile`, returns `{ normalizedRole, milestones }`. Keeps `GROQ_API_KEY` server-only.
