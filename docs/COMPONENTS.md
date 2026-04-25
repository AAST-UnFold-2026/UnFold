# Component Reference

Guide to major components and patterns used in the UnFold codebase.

## Layout & Shells

### [SmoothPageWrapper](file:///Users/mostafanasser/Desktop/Graduation%20Project/AAST-UNFOLD-2026/UnFold/src/app/(pages)/_components/smooth-page-wrapper.tsx)
- **Purpose**: Universal entry animation and technical grid for all dashboard pages.
- **Features**: 40px linear-gradient grid, ambient radial glows, and a 0.6s eased slide-up reveal.

### [ProtectedRoute](file:///Users/mostafanasser/Desktop/Graduation%20Project/AAST-UNFOLD-2026/UnFold/src/components/protected-route.tsx)
- **Purpose**: Client-side role enforcement.
- **Props**: `requiredRoles: string[]`.
- **Behavior**: Redirects unauthenticated users to `/login` and unauthorized users to an "Access Denied" state.

### [MarketingNavbar](file:///Users/mostafanasser/Desktop/Graduation%20Project/AAST-UNFOLD-2026/UnFold/src/app/(marketing)/_components/navbar.tsx)
- **Purpose**: Cinematic navbar for public pages.
- **Behavior**: `fixed` positioning, pill glassmorphism on scroll, and session-aware role badges.

---

## Marketing Sections

### [Hero](file:///Users/mostafanasser/Desktop/Graduation%20Project/AAST-UNFOLD-2026/UnFold/src/app/(marketing)/_components/sections/hero.tsx)
- **Features**: 3D character-level reveal using GSAP, particle canvas background, and scroll-linked scale/blur dissolve.

### [GitHubCVSection](file:///Users/mostafanasser/Desktop/Graduation%20Project/AAST-UNFOLD-2026/UnFold/src/app/(marketing)/_components/sections/github-cv-section.tsx)
- **Features**: Side-by-side card choreography with an animated "synthesis" beam. Spotlights the GitHub→ATS CV feature.

### [GamificationSection](file:///Users/mostafanasser/Desktop/Graduation%20Project/AAST-UNFOLD-2026/UnFold/src/app/(marketing)/_components/sections/gamification-section.tsx)
- **Features**: Interactive badge grid with rarity-based shaders and 3D magnetic tilt physics.

---

## UI Patterns

### [Odometer](file:///Users/mostafanasser/Desktop/Graduation%20Project/AAST-UNFOLD-2026/UnFold/src/components/common/odometer.tsx)
- **Purpose**: Industrial-luxury numeric counters with per-digit transitions. Used for metrics and XP.

### [MagneticButton](file:///Users/mostafanasser/Desktop/Graduation%20Project/AAST-UNFOLD-2026/UnFold/src/app/(marketing)/_components/magnetic-button.tsx)
- **Purpose**: A wrapper for buttons that adds a magnetic attraction effect to the user's cursor.
