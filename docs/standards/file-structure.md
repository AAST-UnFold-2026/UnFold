# File Structure

A guide to the UnFold project structure after the project-wide refactoring.

## Root Directory

- `_archive/` - Replaced or deprecated files kept for reference.
- `docs/` - Project documentation and architecture decisions.
- `public/` - Static assets (images, fonts, icons).
- `src/` - Primary source code.
- `eslint.config.mjs` - ESLint configuration.
- `next.config.ts` - Next.js configuration.
- `package.json` - Dependencies and scripts.
- `tailwind.config.ts` - Tailwind CSS configuration.
- `tsconfig.json` - TypeScript configuration.

## `src/` Directory

- `actions/` - Next.js Server Actions (kebab-case file names, `*.action.ts` suffix).
- `app/` - Next.js App Router (pages, layouts, and API routes).
  - `(auth)/` - Authentication routes (Login, Register, Forget Password).
  - `(marketing)/` - Marketing landing page and informational pages.
  - `(pages)/` - Dashboard pages (Student, Company, Admin).
  - `api/` - API route handlers.
- `components/` - Shared UI components.
  - `ui/` - Low-level primitive components (Shadcn UI).
  - `common/` - Reusable layout components.
- `interfaces/` - TypeScript interface and type definitions.
- `lib/` - Shared utility functions, schemas, and configurations.
- `providers/` - React Context providers (Auth, Theme, etc.).
- `services/` - External API communication layer.
- `utils/` - Small, stateless utility functions.
- `proxy.ts` - Next.js 16 middleware equivalent for API proxying.

## Key Conventions

1. **All files and folders use `kebab-case`.**
2. **React components use `PascalCase` for function names.**
3. **Absolute imports use the `@/` alias pointing to `src/`.**
4. **No deep relative imports (`../../..`) allowed.**
