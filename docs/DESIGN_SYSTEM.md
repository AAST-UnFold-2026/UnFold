# UnFold Design System v1.0
## Aesthetic: Industrial Luxury

This document defines the visual language and structural foundations for the **UnFold** project. Our goal is to achieve the "industrial luxury" aesthetic synonymous with Vercel and Stripe—focusing on mathematical precision, high-contrast typography, and refined depth.

---

## 1. Foundations

### Color Palette
We use a monochromatic core with a high-saturation **Violet** accent.

| Layer | HEX | Usage |
| :--- | :--- | :--- |
| **Background (Base)** | `#020008` | Primary background for dark mode. |
| **Surface (Raised)** | `#0A0A0C` | Card and modal surfaces. |
| **Surface (Floating)** | `#121214` | High-elevation overlays. |
| **Accent (Primary - Light/App Default)** | `#842DFF` | Brand color, primary actions in light mode. |
| **Accent (Primary - Dark/App Mode)** | `#C39DFF` | Brand color override for dark app-shell surfaces. |
| **Accent (Muted)** | `#C79FFF` | Secondary accents, badges. |
| **Border (Subtle)** | `rgba(255,255,255,0.06)` | Standard 1px borders. |
| **Border (Focus)** | `rgba(132,45,255,0.4)` | Active/Focus states. |

**Semantic States:**
- **Success:** `#10B981` (Emerald)
- **Warning:** `#F59E0B` (Amber)
- **Error:** `#EF4444` (Rose)
- **Info:** `#3B82F6` (Blue)

### Elevation & Depth
Depth is created using **1px borders** and **layered shadows** rather than color shifts.
- **Flat:** `border border-white/5`
- **Raised:** `border border-white/10 shadow-[0_8px_30px_rgb(0,0,0,0.12)]`
- **Floating:** `border border-white/20 bg-white/5 backdrop-blur-xl shadow-2xl`

---

## 2. Typography

We use **DM Sans** as our primary typeface for its geometric clarity and readability.

### Type Scale (1.250 Major Third)
Mathematical scaling ensures a hierarchy that feels intentional.

| Level | Size | Weight | Tracking | Usage |
| :--- | :--- | :--- | :--- | :--- |
| **Display** | 96px | 900 (Black) | `-0.05em` | Hero headings |
| **Heading 1** | 64px | 800 (Extra Bold) | `-0.04em` | Main section titles |
| **Heading 2** | 48px | 700 (Bold) | `-0.03em` | Sub-sections |
| **Heading 3** | 32px | 600 (Semi Bold) | `-0.02em` | Card titles |
| **Body (LG)** | 18px | 400 (Regular) | `normal` | Featured text |
| **Body (MD)** | 16px | 400 (Regular) | `normal` | Default paragraph |
| **Caption** | 12px | 600 (Semi Bold) | `0.1em` | Labels / Badges |

---

## 3. Grid & Spacing

All spacing must be a multiple of **8px**.

- **4px (0.5u):** Tiny gaps, internal padding.
- **8px (1u):** Standard component padding.
- **16px (2u):** Standard section gutter.
- **32px (4u):** Layout spacing between items.
- **64px (8u):** Vertical section spacing.
- **128px (16u):** Large layout breaks.

---

## 4. Component Library

### Buttons
Refined geometry with subtle interactions.
- **Border Radius:** `12px` or `14px` (Modern rounded corner).
- **Primary (Light/App Default):** Background `#842DFF`, hover brightness increase, 1px top highlight.
- **Primary (Dark/App Mode):** Background `#C39DFF`, hover brightness increase, 1px top highlight.
- **Ghost:** Border `white/10`, hover `bg-white/5`.
- **Interaction:** `active:scale-95` (Haptic feel).

### Inputs
Minimalist and high-contrast.
- **Base:** `bg-white/5 border-white/10`.
- **Focus:** `border-violet-500/50 shadow-[0_0_20px_rgba(132,45,255,0.15)]`.
- **Placeholder:** `text-slate-500`.

### Cards
Interactive "containers" for information.
- **Strategy:** Use `hover:border-white/20` and `transition-all` over `500ms`.
- **Glassmorphism:** Use `backdrop-blur-xl` for floating elements to create depth.

---

## 5. Motion & Interaction

### Easing Curve
All animations must use the **Industrial Ease**:
`cubic-bezier(0.16, 1, 0.3, 1)` (The "Apple/Stripe" quint-ease).

### Page Entry
1. **Opacity 0 → 1**
2. **TranslateY 20px → 0px**
3. **Stagger delay of 0.1s** between child elements.

---

## 6. Implementation Guide (The "UnFold" Rulebook)

1. **Avoid Pure Black:** Use `#020008` as the base. It feels "deeper" and more premium.
2. **Respect the Grid:** If you are adding margin/padding, ask yourself: "Is this a multiple of 8?"
3. **Typography First:** If a section feels "off," it's usually the tracking or line-height. Check the scale.
4. **Subtle Over Obvious:** A 1px border is better than a thick background color shift.
5. **Consistency = Professionalism:** If you use a `12px` radius for a button, use it for inputs and small cards too.
