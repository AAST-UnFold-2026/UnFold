# UnFold: The High-Fidelity Talent Marketplace

UnFold is a two-sided talent marketplace connecting students with companies through task-based discovery. This documentation is designed to orient new engineers and AI agents with zero friction.

## 🚀 Quick Orientation

1.  **Read [HISTORY.md](file:///Users/mostafanasser/Desktop/Graduation%20Project/AAST-UNFOLD-2026/UnFold/docs/HISTORY.md)**: Understand what has been renamed, replaced, or archived. Never hallucinate a deleted file.
2.  **Read [DESIGN_SYSTEM.md](file:///Users/mostafanasser/Desktop/Graduation%20Project/AAST-UNFOLD-2026/UnFold/docs/DESIGN_SYSTEM.md)**: Internalize the "Industrial Luxury" aesthetic and typography standards.
3.  **Read [NAMING_CONVENTIONS.md](file:///Users/mostafanasser/Desktop/Graduation%20Project/AAST-UNFOLD-2026/UnFold/docs/NAMING_CONVENTIONS.md)**: Learn the strict `kebab-case` and `PascalCase` rules.

---

## 📁 Documentation Map

| File | Description |
| :--- | :--- |
| **[ARCHITECTURE.md](file:///Users/mostafanasser/Desktop/Graduation%20Project/AAST-UNFOLD-2026/UnFold/docs/ARCHITECTURE.md)** | Technical foundations: routing groups, data flow, and auth strategy. |
| **[HISTORY.md](file:///Users/mostafanasser/Desktop/Graduation%20Project/AAST-UNFOLD-2026/UnFold/docs/HISTORY.md)** | Canonical log of renames, replacements, and version milestones. |
| **[DESIGN_SYSTEM.md](file:///Users/mostafanasser/Desktop/Graduation%20Project/AAST-UNFOLD-2026/UnFold/docs/DESIGN_SYSTEM.md)** | Visual identity: tokens, typography, and motion guidelines. |
| **[FILE_STRUCTURE.md](file:///Users/mostafanasser/Desktop/Graduation%20Project/AAST-UNFOLD-2026/UnFold/docs/FILE_STRUCTURE.md)** | Annotated map of the current source code directories. |
| **[COMPONENTS.md](file:///Users/mostafanasser/Desktop/Graduation%20Project/AAST-UNFOLD-2026/UnFold/docs/COMPONENTS.md)** | Reference for major UI patterns and structural components. |
| **[NAMING_CONVENTIONS.md](file:///Users/mostafanasser/Desktop/Graduation%20Project/AAST-UNFOLD-2026/UnFold/docs/NAMING_CONVENTIONS.md)** | The one source of truth for file and component naming. |

---

## 🛠️ Tech Stack Baseline

- **Framework**: Next.js 16 (App Router)
- **Styling**: Tailwind CSS 4 (Theme-aware)
- **Motion**: GSAP 3 + Framer Motion
- **Auth**: NextAuth (JWT Strategy)
- **Database**: External MongoDB via Express Backend
- **Icons**: Lucide React

---

## 🎨 Design Philosophy: "Industrial Luxury"

Every page must feel premium and mathematically precise.
- **Precision**: 8px grid alignment, `-0.03em` tracking.
- **Depth**: Glassmorphism (`backdrop-blur-xl`) and 1px borders.
- **Motion**: Eased reveals and magnetic interactions.
- **Theme**: Monochromatic base (`Zinc-950`) with "Electric Violet" (`#9B4DFF`) accents.
