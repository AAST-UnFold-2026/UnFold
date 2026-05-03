# Component Reference

> **Last updated:** 2026-05-03 — Company Identity Standardization + Submit Task redesign

---

## The Rule of One

Every UI problem in this product has one solution. One button component. One card component. One modal component. If you need a variation, you add a `variant` prop to the existing component. You do not create a new component. If you are about to create a new component, first check whether an existing component with a new prop would solve the problem. If yes, add the prop. If no, document why in this file before creating the new component.

---

## Directory Structure

```
src/components/
  ui/                  ← Primitives only. No business logic. No API calls.
  feedback/            ← Toast, Alert, Banner, Empty state  [⚠ partially implemented]
  navigation/          ← Navbar, Sidebar, Tabs, Breadcrumb
  layout/              ← ProtectedRoute, page wrappers
  common/              ← Truly shared cross-group components (Odometer, ThemeToggle)
  [feature]/           ← Feature-specific components that compose the above
```

**Dependency rules:**
- `ui/` has zero deps outside `ui/` and `src/lib/`
- `navigation/`, `layout/`, `feedback/` may use `ui/`
- Feature components may use everything
- No component imports from a sibling feature folder

---

## Primitives — `src/components/ui/`

---

### Button

**File:** [src/components/ui/button.tsx](../src/components/ui/button.tsx)

**Purpose:** The single interactive call-to-action primitive for the entire product.

**Variants:**

| Variant | Description |
|---------|-------------|
| `default` | Filled primary; purple glow on hover |
| `destructive` | Red fill; used for irreversible actions only |
| `outline` | Bordered, transparent fill |
| `secondary` | Muted fill; secondary actions |
| `ghost` | No background; icon buttons and low-priority actions |
| `link` | Underline on hover; inline text links |

**Sizes:**

| Size | Height | Use |
|------|--------|-----|
| `xs` | 24px | Compact table actions |
| `sm` | 32px | Sidebar, tight UI |
| `default` | 36px | Standard |
| `lg` | 40px | Form CTAs |
| `icon` | 36×36 | Square icon button |
| `icon-sm` | 32×32 | — |
| `icon-lg` | 40×40 | — |

**Props:**

| Prop | Type | Default | Description |
|------|------|---------|-------------|
| `variant` | string | `'default'` | Visual style |
| `size` | string | `'default'` | Size scale |
| `asChild` | boolean | `false` | Renders as Slot; use for link-buttons |
| `isLoading` | boolean | `false` | Shows Loader2 spinner; sets disabled |
| `isDisabled` | boolean | `false` | Semantic disabled alias |
| `disabled` | boolean | — | Native HTML disabled |
| `className` | string | — | Applied last; overrides base styles |

**States:** Default ✓ Hover ✓ Focus-visible ✓ Active/scale ✓ Loading ✓ Disabled ✓

**Copy rules:**
- CTA text is verb-first, present tense: "Save changes", "Add workspace", "Start building"
- Never: "Submit", "OK", "Yes" without context

**Accessibility:** Focus ring always visible. `isLoading` spinner has `aria-hidden="true"`. When `isLoading`, button is `disabled` so screen readers announce it as inactive.

**Usage rules:**
- Use `asChild` when wrapping a Next.js `<Link>` that should look like a button
- Use `isLoading` instead of manually disabling + adding a spinner
- Never create a second button component for a different style — add a `variant`

---

### Input

**File:** [src/components/ui/input.tsx](../src/components/ui/input.tsx)

**Purpose:** Single text input primitive for all form fields.

**Sizes:**

| Size | Height | Use |
|------|--------|-----|
| `sm` | 32px | Compact filters, table inline edit |
| `md` | 36px | Standard (default) |
| `lg` | 44px | Marketing/auth forms |

**Props:**

| Prop | Type | Default | Description |
|------|------|---------|-------------|
| `size` | `'sm' \| 'md' \| 'lg'` | `'md'` | Height scale |
| `isDisabled` | boolean | `false` | Semantic disabled alias |
| `disabled` | boolean | — | Native HTML disabled |
| `className` | string | — | Applied last |

**States:** Default ✓ Focus-visible ✓ Disabled ✓ Error (via `aria-invalid`) ✓

**Copy rules:**
- `placeholder` should be an example value, not an instruction
  - ✓ `you@company.com` ✗ `Enter your email`
  - ✓ `e.g. Frontend Engineer` ✗ `Type your job title`

**Accessibility:** Use with `<Label>` from `src/components/ui/label.tsx` or wrapped in `<Field>` for proper label association.

---

### Badge

**File:** [src/components/ui/badge.tsx](../src/components/ui/badge.tsx)

**Purpose:** Small status indicator or label chip.

**Variants:**

| Variant | Use |
|---------|-----|
| `default` | Primary / featured |
| `secondary` | Neutral status |
| `destructive` | Error or danger status |
| `outline` | Low-emphasis label |
| `ghost` | No background, minimal |
| `link` | Linked badge |
| `accent` | Brand accent; used for XP, rank, featured items |

**Props:**

| Prop | Type | Default | Description |
|------|------|---------|-------------|
| `variant` | string | `'default'` | Visual style |
| `asChild` | boolean | `false` | Slot rendering |
| `className` | string | — | Applied last |

**States:** Focus-visible ✓ (when interactive via `asChild` on `<a>`)

**Usage rules:**
- Never use `default` for semantic status — use `destructive`, `secondary`, or `accent` for meaning
- Use `accent` for gamification rank, XP levels, and featured tasks
- Maximum one badge per line of text

---

### Card

**File:** [src/components/ui/card.tsx](../src/components/ui/card.tsx)

**Purpose:** Surface container for grouped content.

**Variants:**

| Variant | Description |
|---------|-------------|
| `default` | Standard surface with border and `shadow-sm` |
| `interactive` | Adds hover lift (`-translate-y-0.5`) and `shadow-glow-sm`; use for clickable cards |
| `glow` | Permanent glow shadow with accent border; for featured/highlighted items |
| `ghost` | No border, no shadow, transparent; for embedded content blocks |

**Sub-components:** `CardHeader`, `CardTitle`, `CardDescription`, `CardAction`, `CardContent`, `CardFooter`

**Props:**

| Prop | Type | Default | Description |
|------|------|---------|-------------|
| `variant` | string | `'default'` | Visual style |
| `className` | string | — | Applied last |

**States:** Hover ✓ (interactive variant only)

**Usage rules:**
- Use `interactive` for any card that is entirely clickable (wrap in `<Link asChild>` with Button or use `onClick`)
- Use `glow` sparingly — maximum 2–3 per viewport
- Never nest interactive cards

---

### Avatar

**File:** [src/components/ui/avatar.tsx](../src/components/ui/avatar.tsx)

**Purpose:** User or entity profile image with fallback.

**Sub-components:** `Avatar`, `AvatarImage`, `AvatarFallback`, `AvatarBadge`, `AvatarGroup`, `AvatarGroupCount`

**Sizes:** `sm` (24px), `default` (32px), `lg` (40px)

**States:** Image load ✓ Fallback ✓

**Accessibility:** Wrap avatar in an element with `aria-label` describing the user when used standalone.

---

### Spinner

**File:** [src/components/ui/spinner.tsx](../src/components/ui/spinner.tsx)

**Purpose:** Loading indicator for async states inside components.

**Props:**

| Prop | Type | Default | Description |
|------|------|---------|-------------|
| `size` | `'sm' \| 'md' \| 'lg' \| number` | `'sm'` | Icon size (sm=16px, md=24px, lg=32px) |
| `className` | string | — | Applied last |

**Usage rules:**
- Use `Button isLoading` instead of placing `Spinner` inside a button manually
- For full-page loading, use a centered `Spinner` size `lg` inside a min-h-screen container
- Never say "Loading..." next to a spinner — say what is loading

---

### Separator

**File:** [src/components/ui/separator.tsx](../src/components/ui/separator.tsx)

**Purpose:** Visual divider between sections or items.

**Props:** `orientation` (`'horizontal'` | `'vertical'`), `decorative` (boolean, default `true`)

---

### Label

**File:** [src/components/ui/label.tsx](../src/components/ui/label.tsx)

**Purpose:** Form field label. Always used with `<Input>` or via `<Field>`.

**Copy rules:** Sentence case. Never title case for form labels.

---

### Field

**File:** [src/components/ui/field.tsx](../src/components/ui/field.tsx)

**Purpose:** Complete form field wrapper: label + input + description + error message.

**Sub-components:** `Field`, `FieldLabel`, `FieldTitle`, `FieldDescription`, `FieldError`, `FieldGroup`, `FieldSet`, `FieldLegend`, `FieldSeparator`, `FieldContent`

**Orientations:** `vertical` (default), `horizontal`, `responsive`

**Usage rules:**
- Use `FieldError` with `errors` prop for react-hook-form error arrays
- Error messages must be human-readable — see Voice Rules in DESIGN_SYSTEM.md
- Always use `<Field>` when composing a form input rather than building label/error manually

---

### Dropdown Menu

**File:** [src/components/ui/dropdown-menu.tsx](../src/components/ui/dropdown-menu.tsx)

**Purpose:** Contextual action menu triggered by a button.

**Sub-components:** `DropdownMenu`, `DropdownMenuTrigger`, `DropdownMenuContent`, `DropdownMenuItem`, `DropdownMenuCheckboxItem`, `DropdownMenuRadioItem`, `DropdownMenuLabel`, `DropdownMenuSeparator`, `DropdownMenuShortcut`, `DropdownMenuSub`, `DropdownMenuSubTrigger`, `DropdownMenuSubContent`

**Item variants:** `default`, `destructive`

**Animation:** Fade + translate-y on enter/exit (Radix built-in).

**Accessibility:** Full keyboard navigation. Focus trap inside menu. `Escape` closes.

---

### Navigation Menu

**File:** [src/components/ui/navigation-menu.tsx](../src/components/ui/navigation-menu.tsx)

**Purpose:** Radix-based accessible navigation with flyout panels.

**Note:** The actual site navbars (`marketing-navbar.tsx`, `student-navbar.tsx`, `company-navbar.tsx`) are custom-built and do not use this primitive. This primitive is available for new navigation patterns that need flyout panels with keyboard accessibility. Do not replace the existing navbars unless undertaking a full nav refactor.

---

### Carousel

**File:** [src/components/ui/carousel.tsx](../src/components/ui/carousel.tsx)

**Purpose:** Embla-based scrollable carousel with keyboard and touch support.

**Sub-components:** `Carousel`, `CarouselContent`, `CarouselItem`, `CarouselPrevious`, `CarouselNext`

**Accessibility:** `role="region"` on container, `aria-roledescription="carousel"`, `role="group"` on items.

---

### Image Carousel

**File:** [src/components/ui/image-carousel.tsx](../src/components/ui/image-carousel.tsx)

**Purpose:** Image viewer with autoplay, thumbnails, and counter.

**Props:**

| Prop | Type | Description |
|------|------|-------------|
| `images` | `string[]` | Array of image URLs |
| `title` | string | Used for alt text |

---

## Feedback — `src/components/ui/` + `sonner`

---

### Toaster (Sonner)

**File:** [src/components/ui/sonner.tsx](../src/components/ui/sonner.tsx)

**Purpose:** System-wide toast notification provider. Mount once in root layout.

**Usage:** Call `toast()`, `toast.success()`, `toast.error()`, `toast.warning()` from the `sonner` package anywhere in the app.

**Copy rules:**
- Toast messages are sentence case, no trailing period
- Success: state what succeeded — "Task submitted" not "Success"
- Error: state what failed and what to do — "Couldn't save changes — try again"
- Never use `toast.info("Loading...")` — loading states live in the component

**Icons:** CircleCheck (success), Info, TriangleAlert (warning), OctagonX (error), Loader2 (loading)

---

### ⚠ Missing: Alert / Banner / EmptyState / Skeleton / Progress

These components are not yet implemented. When building them:

- `Alert` — inline contextual message. Variants: `info`, `warning`, `error`, `success`
- `Banner` — full-width page-level notice (maintenance, beta, onboarding)
- `EmptyState` — always requires: headline + one-line description + one CTA
- `Skeleton` — pulse animation using `surface2`/`surface3` colors, never accent
- `Progress` — single or multi-step progress bar

Document the new component in this file before creating it.

---

## Navigation — `src/components/navigation/`

---

### Breadcrumb

**File:** [src/components/navigation/breadcrumb.tsx](../src/components/navigation/breadcrumb.tsx)

**Purpose:** Page location trail for multi-level navigation.

**Props:**

| Prop | Type | Description |
|------|------|-------------|
| `items` | `Array<{ label: string; href?: string }>` | Breadcrumb trail. Last item has no href (current page). |

**States:** Hover ✓ (on linked items)

**Accessibility:** `<nav aria-label="Breadcrumb">`, `aria-current="page"` on active item.

**Copy rules:** Labels use title case.

---

## Layout — `src/components/layout/`

---

### ProtectedRoute

**File:** [src/components/layout/protected-route.tsx](../src/components/layout/protected-route.tsx)

**Purpose:** Client-side role enforcement gate. Redirects unauthenticated users; shows access-denied screen for wrong roles.

**Props:**

| Prop | Type | Default | Description |
|------|------|---------|-------------|
| `children` | ReactNode | — | Protected content |
| `requiredRoles` | `string[]` | `undefined` | If omitted, any authenticated user passes |

**States:** Loading (session check), Unauthenticated (redirect), Unauthorized (error screen), Authorized (renders children)

**Admin bypass:** Users with `role === 'admin'` always pass regardless of `requiredRoles`.

**Usage rules:**
- Wrap entire page content, not individual sections
- Never use for data-level authorization — that belongs in server actions
- Do not alter role logic without reviewing `CLAUDE.md` section 2

---

## Common — `src/components/common/`

---

### Odometer

**File:** [src/components/common/odometer.tsx](../src/components/common/odometer.tsx)

**Purpose:** Animated numeric counter. Used for stats, XP, and metrics.

**Props:**

| Prop | Type | Default | Description |
|------|------|---------|-------------|
| `value` | number | — | Target value to count to |
| `duration` | number | `1.5` | Animation duration in seconds |

**Animation:** Count-up using Framer Motion `animate()`. Easing: `[0.16, 1, 0.3, 1]` (industrial). Skipped when `prefers-reduced-motion` is active.

---

### ThemeToggle

**File:** [src/components/common/theme-toggle.tsx](../src/components/common/theme-toggle.tsx)

**Purpose:** Light/dark mode toggle. Two variants for different contexts.

**Props:**

| Prop | Type | Default | Description |
|------|------|---------|-------------|
| `variant` | `'navbar' \| 'ghost'` | `'navbar'` | `navbar` = sliding pill switch; `ghost` = icon-only button |

---

## Brand Primitives

---

### UnfoldLogo

**File:** [src/components/unfold-logo.tsx](../src/components/unfold-logo.tsx)

**Purpose:** The canonical product logo. Always use this component — never recreate the SVG mark manually.

**Props:**

| Prop | Type | Default | Description |
|------|------|---------|-------------|
| `markWrapper` | `(mark: ReactElement) => ReactNode` | — | For animating the mark independently |
| `showText` | boolean | `true` | Show/hide the wordmark text |

**Usage rules:**
- **Navbars**: Use `size={16}` with a `38px x 38px` mark wrapper.
- **Footers**: Use `size={14}` with a `26px x 26px` mark wrapper.
- `className` controls color only — do not pass `font-*`, `tracking-*`, or `text-[size]`
- Use `markWrapper` for motion effects on the mark (hover spin, entrance animation)
- Never hardcode the SVG path in other files

---

## Page-Level Components

These live inside route groups and are colocated with their pages per CLAUDE.md. They are not moved to `src/components/`. They compose primitives from `ui/`, `navigation/`, and `layout/`.

### Marketing Shell
- [marketing-navbar.tsx](../src/app/(marketing)/_components/marketing-navbar.tsx) — Premium full-width navbar with scroll-triggered transition, glassmorphism, and session-aware auth links. Links use `text-sm font-semibold`.
- [marketing-footer.tsx](../src/app/(marketing)/_components/marketing-footer.tsx) — Full footer with newsletter, links, and social icons. Headers use `text-[10px] font-black uppercase tracking-[0.4em]`.
- [magnetic-button.tsx](../src/app/(marketing)/_components/magnetic-button.tsx) — Mouse-tracking magnetic wrapper for hero CTAs

### Marketing Sections
- [hero.tsx](../src/app/(marketing)/_components/sections/hero.tsx) — 3D GSAP character reveal, particle canvas, scroll dissolve
- [unified-feature-section.tsx](../src/app/(marketing)/_components/sections/unified-feature-section.tsx) — Feature grid
- [stats-section.tsx](../src/app/(marketing)/_components/sections/stats-section.tsx) — Animated stat counters
- [testimonials.tsx](../src/app/(marketing)/_components/sections/testimonials.tsx) — Testimonial carousel
- [how-it-works.tsx](../src/app/(marketing)/_components/sections/how-it-works.tsx) — Step-by-step explainer
- [bottom-cta.tsx](../src/app/(marketing)/_components/sections/bottom-cta.tsx) — Page-bottom conversion section
- [company-ticker.tsx](../src/app/(marketing)/_components/sections/company-ticker.tsx) — Infinite company logo marquee
- [latest-tasks.tsx](../src/app/(marketing)/_components/sections/latest-tasks.tsx) — Live task preview strip
- [browse-sections.tsx](../src/app/(marketing)/_components/sections/browse-sections.tsx) — Category browse grid
- [github-ats-section.tsx](../src/app/(marketing)/_components/sections/github-ats-section.tsx) — Transformation engine visualization

---

## Marketing Section Components

### GithubAtsSection
**Path:** `src/app/(marketing)/_components/sections/github-ats-section.tsx`

**Purpose:** Displays the "Unfold Verified Profile" card — the ultimate output of the transformation engine. This is the product's primary visual proof.

**Sub-components:**
- `OutputCardSVG` (internal, not exported)

**Scroll behavior:**
- Framer Motion `useInView` (threshold: 0.15)
- Staggered entrance of editorial and card columns.

**States:**
- **Entry**: Editorial and card fade/slide in.
- **Ambient**: Live sync indicator (success checks), branded company checkmark reveals.

**Accessibility:**
- SVG has `aria-hidden="true"`.
- Editorial column carries all semantic content.
- **Contrast verification**: Every text element inside the card passes WCAG AA on the off-white background.
- Motion: Reduced motion compliant (removes transforms and scan sweep).

**Deviations from design system:**
- **Output card** uses `#F8F8FA` warm off-white and internal dark text (`#0D0D12`, `#52525B`) to establish a physical "document" material separate from the dark marketing shell.

---

## Page-Level Components
- [student-navbar.tsx](../src/app/(pages)/student/_components/student-navbar.tsx) — Top nav with premium full-width transition, task dropdown, and profile menu
- [dashboard-sidebar.tsx](../src/app/(pages)/student/_components/dashboard-sidebar.tsx) — Collapsible workspace sidebar
- [student-footer.tsx](../src/app/(pages)/student/_components/student-footer.tsx) — App footer
- [student-page-wrapper.tsx](../src/app/(pages)/student/_components/student-page-wrapper.tsx) — Page entry animation + background glows
- [smooth-page-wrapper.tsx](../src/app/(pages)/_components/smooth-page-wrapper.tsx) — Universal grid + slide-up reveal

### Student Dashboard Widgets
- [welcome-banner.tsx](../src/app/(pages)/student/_components/welcome-banner.tsx) — User greeting, sprint progress, rank display
- [stat-cards.tsx](../src/app/(pages)/student/_components/stat-cards.tsx) — Metric cards for tasks, certs, and sprint progress
- [rank-context-card.tsx](../src/app/(pages)/student/_components/rank-context-card.tsx) — Numeric ranking and percentile widget
- [task-list.tsx](../src/app/(pages)/student/_components/task-list.tsx) — Interactive task list with completion and tags
- [completed-projects.tsx](../src/app/(pages)/student/_components/completed-projects.tsx) — Project grid with status badges and pinning support
- [project-card.tsx](../src/app/(pages)/student/_components/project-card.tsx) — Reusable project card with pin/delete actions and progress
- [task-overview-donut.tsx](../src/app/(pages)/student/_components/task-overview-donut.tsx) — Recharts donut chart
- [task-performance-chart.tsx](../src/app/(pages)/student/_components/task-performance-chart.tsx) — Recharts bar chart with daily/monthly/yearly toggles
- [magnet-button.tsx](../src/app/(pages)/student/_components/magnet-button.tsx) — Shared magnetic cursor-tracking button (Framer Motion springs, `tokens.motion.easing.spring`, touch-gated). Single canonical implementation replacing three divergent local versions.
- [application-modal.tsx](../src/app/(pages)/student/_components/application-modal.tsx) — Multi-step task application modal. Header shows company avatar (photo → initials → `Building2`) resolved from `logoUrl` prop. Accepts `companyName` and `logoUrl` from the calling page.

### Student Career Roadmap

All components live in `src/app/(pages)/student/career-roadmap/_components/`.

| Component | Purpose |
|-----------|---------|
| `RoadmapSetup` | 4-step wizard: free-text role input (with suggestion chips), experience level, skills multi-select, time commitment. Explicit **Continue → / ← Back** nav — no auto-advance on selection. Progress dots are clickable for back-navigation. |
| `RoadmapSynthesis` | Animated CPU + log terminal during Groq generation. Accepts `hasError` + `onRetry` props; transitions to a calm error card ("We're having a problem with our AI") when the API fails. `hasErrorRef` prevents `onComplete` from firing during an error state. |
| `RoadmapVisualizer` | Compact accordion list — all milestones visible as single-line rows, click to expand in place. Expanded view: description, *"What you'll learn"* tasks, *"Where to learn it"* resource links + raw URLs in monospace for transparency. Animated progress bar. PDF export via `html2canvas` + `jsPDF`. Accepts `milestones: Milestone[]` and `role: string` (AI-normalized). |
| `RoadmapExport` | Off-screen element (`left: -9999px`) used as PDF capture template. |

**Key types exported from `RoadmapVisualizer`:**
```ts
export interface Milestone {
  id: string; title: string; description: string; duration: string;
  difficulty: 'Beginner' | 'Intermediate' | 'Advanced';
  tasks: string[]; resources: { name: string; url: string }[];
  isCompleted: boolean;
}
```

**Phase state machine (in `page.tsx`):**
`setup` → on form complete: fire Groq call + enter `synthesis` → on animation end + data ready: enter `roadmap`. Retry resets error, increments `retryCount` (re-mounts synthesis with a fresh key), and re-fires the API call.

---

### Student Leaderboard
- [leaderboard-podium.tsx](../src/app/(pages)/student/leaderboard/_components/leaderboard-podium.tsx) — High-fidelity top-3 editorial showcase with Crown and Medal motifs
- [leaderboard-table.tsx](../src/app/(pages)/student/leaderboard/_components/leaderboard-table.tsx) — Dense ranking table with "You" row highlighting and delta tracking
- [leaderboard-you-anchor.tsx](../src/app/(pages)/student/leaderboard/_components/leaderboard-you-anchor.tsx) — Sticky viewport anchor for quick navigation to user's rank

### Company App Shell
- [company-navbar.tsx](../src/app/(pages)/company/_components/company-navbar.tsx) — Top nav for company users with premium full-width transition
- [company-footer.tsx](../src/app/(pages)/company/_components/company-footer.tsx) — Company app footer

---

---

## Patterns

Recurring UI patterns that are not components but must be implemented identically wherever they appear.

---

### Company Avatar (Three-Tier Fallback)

**Used in:** `tasks/page.tsx`, `tasks-details/page.tsx`, `applied-tasks/page.tsx`, `submit-task/[id]/page.tsx`, `application-modal.tsx`

**Rule:** Every company avatar slot must resolve in this exact priority order:

1. **Photo** — `resolveAvatarUrl(companyId.avatarUrl)` rendered as `<img className="w-full h-full object-cover" />`
2. **Initials** — `companyName.split(' ').slice(0, 2).map(w => w[0]).join('').toUpperCase()` rendered as a styled `<span>`
3. **Icon** — `<Building2>` from `@/lib/icons` as final fallback

**Container requirements:**
- Always `overflow-hidden` on the avatar wrapper
- Never apply a gradient background when a photo is present — use `bg-secondary` as the neutral base
- Border: `border border-border/60` at all sizes

**Data preparation (in `fetchTaskDetails` / `fetchApplications`):**
```ts
const companyName = data.companyId?.firstName || '';
const companyInitials = companyName.split(' ').slice(0, 2).map((w: string) => w[0]).join('').toUpperCase();
const companyLogoUrl = resolveAvatarUrl(data.companyId?.avatarUrl) || undefined;
```

**Do not** invent a one-off fallback (e.g. hardcoded `'U'`, random gradient initials box). All five pages must be updated together if this pattern changes.

---

## Icons

**Source:** [src/lib/icons.ts](../src/lib/icons.ts)

All icons in the project are re-exported from this file. Import only from here — never directly from `lucide-react`.

```ts
import { ArrowRight, Loader2, Search } from '@/lib/icons'
```

**Library:** `lucide-react` ^0.575.0

**Size conventions:**
- `size={12}` — inline within text
- `size={16}` — default UI (most icons)
- `size={20}` — prominent UI (navbar, sidebar headers)
- `size={24}` — large UI (empty states, feature icons)
- `32px+` — decorative / illustrative

**Rules:**
- Always `aria-hidden="true"` on decorative icons
- Always `aria-label` on the parent button when the button has no text
- Always `currentColor` — never pass explicit color props to icons; use className

---

## Motion Hooks

### useReducedMotion

**File:** [src/lib/hooks/use-reduced-motion.ts](../src/lib/hooks/use-reduced-motion.ts)

```ts
import { useReducedMotion } from '@/lib/hooks/use-reduced-motion'

const prefersReducedMotion = useReducedMotion() // boolean
```

Use in any component that runs animations. When `true`, skip all transitions and show the final state immediately.
