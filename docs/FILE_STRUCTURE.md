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
  - `api/` - NextAuth and utility API routes (e.g., GitHub scraper).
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
