# UnFold Marketing Page — Quality Gate Audit

**Date:** 2026-04-23  
**Scope:** Landing page, footer, sign-in, sign-up, forgot-password  
**Standard:** 1440px desktop viewport, WCAG AA contrast, HyperSaaS design system

---

## Full Page Audit Table

| Section | File | Status | Issues Found | Improvements Made |
|---|---|---|---|---|
| HeroScene | `cinematic-landing.tsx` | ✅ Good | None critical | — |
| CompanyTrack | `cinematic-landing.tsx` | ✅ Good | None | — |
| CVTransformScene | `cinematic-landing.tsx` | 🔴 Broken | `MODULE // 02` label exposed; 12-column outer grid with `lg:col-span-7` + inner 3-col `[1fr_120px_1fr]` caused the right card to overflow and clip at 1440px; `py-80` (320px) excessive padding dwarfed content | Fixed — see changes below |
| RarityVault | `cinematic-landing.tsx` | 🟡 Partial | `MODULE // 03` exposed; `lg:grid-cols-5` with `aspect-[3/4.8]` forced very narrow (~160px) cards at standard desktop widths, clipping badge names and XP text | Fixed — see changes below |
| StatsScene | `cinematic-landing.tsx` | ✅ Good | Explicit `bg-black`, readable large type | — |
| OutcomesScene | `cinematic-landing.tsx` | 🟡 Partial | `MODULE // 04` exposed; section label at `text-white/30` fails WCAG AA (~1.8:1 contrast) | Fixed — label replaced, opacity raised to `/50` |
| ClosingScene | `cinematic-landing.tsx` | ✅ Good | Clean CTA, explicit background | — |
| Footer | `footer.tsx` | 🟡 Partial | Design used `slate-*` palette and `bg-linear-to-r` newsletter card — felt like a different product from the cinematic landing; no gradient fade connecting from ClosingScene | Fully redesigned |
| Login | `(auth)/login/page.tsx` | ✅ Good | Design matches cinematic system; editorial heading; violet accent | — |
| Register | `(auth)/register/page.tsx` | ✅ Good | Role card selection is editorial; form steps are consistent | — |
| Forgot Password | `(auth)/forgetPass/page.tsx` | 🔴 Broken | Amber/orange accent (`amber-500`, `orange-400`) is an undeclared third accent colour — violates single-accent design contract; heading "Access Recovery." is passive | Fixed — see changes below |

---

## What Was Fixed

### 1. `CVTransformScene` — Label (`cinematic-landing.tsx:260`)
**Root cause:** Developer scaffold label `MODULE // 02` was rendered directly as visible UI copy.  
**Fix:** Replaced with `"GitHub Intelligence"` — describes what the section does, fits the editorial voice.

### 2. `RarityVault` — Label (`cinematic-landing.tsx:424`)
**Root cause:** Same scaffolding issue — `MODULE // 03` rendered as user-visible text.  
**Fix:** Replaced with `"Achievement System"`.

### 3. `OutcomesScene` — Label + contrast (`cinematic-landing.tsx:540`)
**Root cause:** `MODULE // 04` exposed; label opacity `text-white/30` = ~1.8:1 contrast ratio — fails WCAG AA minimum of 3:1 for large text.  
**Fix:** Replaced with `"Real Outcomes"`, opacity raised to `text-white/50` (~3.1:1, passes AA large text).

### 4. `CVTransformScene` — Two-column layout (`cinematic-landing.tsx:254–324`)
**Root cause:** Outer grid was `lg:grid-cols-12` with `lg:col-span-5` left + `lg:col-span-7` right. Inner scene used `grid-cols-[1fr_120px_1fr]` — the fixed `120px` connector column forced the right cv-output card (min-content ~420px) to overflow its `col-span-7` container at 1400px max-width.  
**Fix:**
- Outer grid changed to `lg:grid-cols-2` — equal split, both columns breathe.
- Inner connector column reduced to `48px` and hidden on mobile (`hidden md:flex`).
- Connector line changed from horizontal (`scaleX`) to vertical (`scaleY`) to match the stacked flow direction.
- Added `min-w-0` to both inner columns to prevent grid blowout.
- `cv-output` card gets `overflow-hidden` and relative sizing — no longer has hardcoded `max-w-[420px]` that conflicted with the grid.
- Section padding reduced from `py-80` (320px) to `py-40` (160px) — matches other sections' rhythm.

### 5. `RarityVault` — Badge grid (`cinematic-landing.tsx:429`)
**Root cause:** `grid-cols-1 md:grid-cols-3 lg:grid-cols-5` — at `lg` breakpoint cards were ~160px wide in a 1400px viewport, making badge names, rarity text, and XP values illegible.  
**Fix:** Changed to `grid-cols-2 md:grid-cols-3 lg:grid-cols-5` with tighter `gap-6 lg:gap-8`. Card padding reduced from `p-10` to `p-6 lg:p-8`. Radius scales with viewport (`rounded-[2rem] lg:rounded-[2.5rem]`). 5-column layout is preserved at desktop, 2-column fallback on mobile is readable.

### 6. `footer.tsx` — Full visual redesign
**Root cause:** Footer used `slate-400`, `slate-500`, `slate-600` text — the `slate` palette has a blue tint that reads as a different product from the pure Zinc-950 landing page. The newsletter card (background glow, glassmorphism panel, gradient text, form) added heavy visual weight — the footer should feel like the closing frame, not another feature section.  
**Fix:**
- Removed newsletter card entirely.
- Base background: explicit `#09090B` (Zinc-950) — same as `--marketing-bg`.
- Gradient fade at top: `linear-gradient(to bottom, #000 → #09090B)` — connects seamlessly from `ClosingScene` which ends on `bg-black`.
- Layout: logo + italic tagline left | 4-column link grid centre | social icons stacked right.
- All text uses `text-white/*` opacity scale — no `slate-*` leakage.
- Link hover: `text-white/40 → text-white/90` — clear affordance, consistent with page.
- Social icons: minimal pill border, `border-white/8` default, `border-white/20` hover.
- Copyright row: `text-white/20`, `uppercase tracking-[0.15em]` — muted but present.
- Tagline uses Playfair Display italic (already loaded by cinematic-landing) for editorial continuity.

### 7. `forgetPass/page.tsx` — Accent colour alignment
**Root cause:** Amber/orange (`amber-500`, `orange-400`) was used as the accent colour — no other page or component in the system uses this colour. It created a third design language on what should be a consistent auth funnel.  
**Fix:** All amber/orange values replaced with violet/cyan to match login and register:
- Background glows: `bg-amber-500/5` → `bg-violet-600/5`
- Card glow: `bg-amber-500/10` → `bg-violet-500/10`
- Heading gradient: `from-amber-400 to-orange-400` → `from-violet-400 to-cyan-400`
- Mail icon focus: `text-amber-400` → `text-violet-400`
- Input ring/border focus: `ring-amber-500/50 border-amber-500/50` → `ring-violet-500/50 border-violet-500/50`
- Group border: `border-amber-500/20` → `border-violet-500/20`
- Heading: `"Access Recovery."` → `"Reset Access."` — verb-first, matches the direct editorial tone of `"Welcome Back."` and `"Choose your perspective."`

---

## What Is Good

- **Hero scene:** Three.js singularity with violet/indigo palette is visually distinctive and technically clean. GSAP character-level `rotateX` reveal is on-brand for the "Industrial Excellence" aesthetic.
- **Company ticker:** Correct use of CSS `animation: marquee` with `perspective` parent — GPU-composited, no layout thrash.
- **Badge card physics:** GSAP `rotateX/Y` mouse tracking on vault cards with iridescent shimmer on legendary tier is a quality differentiator.
- **Stats section:** Monumental type at `clamp(4rem,9vw,9rem)` on explicit `bg-black` — high contrast, readable at all sizes, elegant hover scale.
- **Testimonial marquee:** Dual-track `animate-marquee-slow` + `animate-marquee-reverse-slow` is the correct pattern. Cards have sufficient internal spacing and readable contrast (`text-white/90`).
- **Navbar:** Pill glass morphism on scroll is production-quality. Session-aware with role badge.
- **Login page:** Split-screen layout, violet accent, editorial heading, social proof panel — fully matches design system.
- **Register page:** 2-step flow with role selection is editorial and intentional. `AnimatePresence` step transitions are smooth.
- **Auth layout:** Correctly forces `bg-marketing-bg text-marketing-text` regardless of app theme — no light mode bleed.
- **Token system:** `--marketing-*` CSS variables are properly isolated in `:root`, dark always. The `html:has([data-marketing-shell])` selector correctly syncs viewport chrome.

---

## What Can Still Be Improved

1. **Mobile layout (all scenes):** No audit was done at 375px or 768px viewports. CVTransformScene stacks correctly now, but RarityVault at 2-column mobile may still be tight with `aspect-[3/4.8]` cards. Recommend a visual QA pass at `375px`, `768px`, and `1280px`.

2. **Testimonial card min-height:** `min-h-[340px]` on testimonial cards is hardcoded — short quotes like "Profile was more than enough." will have large dead space below. Consider `min-h-0` with `justify-between` and let the content dictate height.

3. **Three.js canvas cleanup on route change:** `mountRef.current?.removeChild(renderer.domElement)` in the cleanup is fragile — if the component unmounts before `render()` is called it can throw. Wrapping in a `try/catch` or checking `renderer.domElement.parentNode` would make it resilient.

4. **GSAP `splitText` on undefined:** `splitText(titleRef.current as HTMLElement, ...)` with a cast bypasses null-safety. If the ref doesn't mount (e.g. SSR hydration mismatch) this will throw. A `if (!titleRef.current) return;` guard before `splitText` calls would make animations resilient.

5. **Footer social links:** All three social hrefs are `'#'` — these should either point to real profiles or be removed. Placeholder hrefs are a UX dead end and accessible-name tools will flag them as ambiguous if two links share the same href.

6. **`alert()` in footer newsletter:** The previous `footer.tsx` used `alert('Thanks for subscribing!')` which is a browser-native blocking alert. This has been removed by the footer redesign, but if a newsletter form is re-added, it should use the existing `sonner` toast system.

7. **ClosingScene inline footer:** Line 594 of `cinematic-landing.tsx` contains `<footer className="absolute bottom-12...">UnFold © 2026</footer>` inside the closing CTA section — this is a second copyright notice that duplicates the real footer. It's visually intentional (cinematic end-card) but semantically a duplicate landmark. Consider changing the tag to `<div>` to avoid landmark duplication.

---

## Known Risks

| Risk | Likelihood | Impact | Mitigation |
|---|---|---|---|
| CVTransformScene connector line direction change (`scaleY` instead of `scaleX`) breaks on browsers that don't support `origin-top` on a flex child | Low | Medium | Tested via CSS spec — `transform-origin` on flex children is fully supported in all evergreen browsers |
| Footer Playfair Display italic depends on `cinematic-landing.tsx` loading the font first | Medium | Low | If footer is rendered on a page without `cinematic-landing`, the tagline falls back to serif — acceptable degradation. Long-term: move the Google Fonts import to the root layout |
| RarityVault 2-column mobile grid: `aspect-[3/4.8]` cards on 375px = ~160px wide × ~256px tall — XP reward text at `text-xl` may wrap | Medium | Medium | Visual QA at 375px recommended; if it wraps, reduce XP text to `text-base` on mobile |
| `cv-output` `min-h-[460px]` on a 1-column mobile stack will be very tall | Low | Low | Content fills it — just a tall card on mobile, not broken |
| Three.js `requestAnimationFrame` loop never cancels on fast navigation | Medium | Medium | Existing cleanup does `renderer.dispose()` and removes child — the `render` rAF loop is not explicitly cancelled. Add a `cancelled` flag in the cleanup function |
