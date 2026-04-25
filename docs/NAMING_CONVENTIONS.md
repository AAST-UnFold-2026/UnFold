# Naming Conventions

This project follows strict naming conventions to ensure consistency across the codebase. These rules are universal and must be followed with zero exceptions.

## Files and Folders

- **All file names:** `kebab-case` only. No camelCase, no PascalCase, no underscores.
  - Examples: `cinematic-hero.tsx`, `how-it-works.tsx`, `bottom-cta.tsx`, `use-scroll-position.ts`
- **Folder names:** `kebab-case` only.
  - Examples: `(marketing)/`, `components/ui/`, `lib/utils/`

## React Components

- **Component function names:** `PascalCase` always.
- **Export names:** `PascalCase` always.
- **File name:** `kebab-case`.
  - Example: File is `cinematic-hero.tsx`, export is `export function CinematicHero()`

## Hooks

- **File name:** `use-` prefix, `kebab-case`.
  - Example: `use-scroll-progress.ts`
- **Function name:** `use` prefix, `camelCase`.
  - Example: `useScrollProgress()`

## Utilities and Helpers

- **File name:** `kebab-case`.
  - Example: `format-date.ts`, `cn.ts`
- **Function names:** `camelCase`.
  - Example: `formatDate()`, `getDashboardRoute()`

## Constants

- **File name:** `kebab-case`.
  - Example: `site-config.ts`
- **Constant names:** `SCREAMING_SNAKE_CASE` for true constants, `camelCase` for config objects.

## Types and Interfaces

- **File name:** `kebab-case`.
  - Example: `user-types.ts`
- **Type and Interface names:** `PascalCase`.
  - Example: `type UserSession`, `interface BadgeProps`

## Archive Files

- **Folder:** Moved to `_archive/` at the root of their directory or the project root.
- **File name:** `archived-` prefix, `kebab-case`.
  - Example: `_archive/archived-old-hero.tsx`
- **Requirement:** Every archive file must have a comment at the top explaining when and why it was archived.
  - Example: `// ARCHIVED: [date] — replaced by [new file name] because [reason]`
