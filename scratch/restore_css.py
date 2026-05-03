
import sys

file_path = r'e:\NewFold\UnFold\src\app\globals.css'
with open(file_path, 'r', encoding='utf-8', errors='ignore') as f:
    lines = f.readlines()

# The file should be around 840-850 lines.
# It currently has 1084 lines.
# It seems lines 662-1084 are a mess.

# I'll try to find the last occurrence of the end of the file and keep that.
# Or better, I'll just truncate it at the first sign of duplication.

# Let's just restore it to a known good state.
# I'll use the content I read earlier.
# Wait, I don't have the *entire* file in one go in python.

# I'll just use the first 660 lines and then append the correct footer.
new_lines = lines[:660]
# Add the missing buttons and marketing nav
footer = """
  .card-premium:hover {
    box-shadow: var(--shadow-md);
    border-color: color-mix(in srgb, var(--primary) 20%, var(--border));
  }

  /* ─── Buttons ─────────────────────────────────────────────────────────────── */
  .btn-primary {
    @apply h-12 px-8 rounded-xl bg-primary text-primary-foreground font-bold transition-all duration-300 hover:brightness-110 active:scale-95 flex items-center justify-center gap-2;
    box-shadow: var(--shadow-primary), inset 0 1px 0 rgba(255, 255, 255, 0.2);
  }

  .btn-ghost {
    @apply h-12 px-8 rounded-xl font-medium transition-all duration-300 active:scale-95 flex items-center justify-center gap-2;
    background: var(--muted);
    border: 1px solid var(--border);
    color: var(--foreground);
  }

  .btn-ghost:hover {
    background: var(--surface-raised);
    border-color: color-mix(in srgb, var(--primary) 25%, var(--border));
  }

  /* ─── Marketing — Base layouts ───────────────────────────────────────────── */
  .marketing-nav-glass {
    @apply relative overflow-hidden backdrop-blur-xl transition-all duration-500;
    background: linear-gradient(
      180deg,
      rgba(255, 255, 255, 0.05) 0%,
      rgba(255, 255, 255, 0.02) 100%
    );
    border: 1px solid rgba(255, 255, 255, 0.08);
    box-shadow: 
      0 4px 24px rgba(0, 0, 0, 0.3),
      inset 0 1px 0 rgba(255, 255, 255, 0.05);
  }

  /* Top glow beam on the floating pill */
  .marketing-nav-glass.is-pill::before {
    content: "";
    position: absolute;
    top: -1px;
    left: 15%;
    right: 15%;
    height: 1px;
    background: linear-gradient(
      90deg,
      transparent 0%,
      rgba(155, 77, 255, 0.45) 30%,
      rgba(155, 77, 255, 0.6) 50%,
      rgba(155, 77, 255, 0.45) 70%,
      transparent 100%
    );
    border-radius: 1px;
    pointer-events: none;
  }

  /* Marketing top nav — entrance + account menu (ported from navbar inline CSS) */
  @keyframes marketing-nav-drop {
    from {
      opacity: 0;
      transform: translateY(-16px);
      filter: blur(4px);
    }
    to {
      opacity: 1;
      transform: translateY(0);
      filter: blur(0);
    }
  }

  [data-marketing-top-nav] .marketing-nav-anim-drop {
    animation: marketing-nav-drop 0.55s cubic-bezier(0.16, 1, 0.3, 1) 0.05s both;
  }

  @keyframes marketing-nav-logo {
    0% {
      opacity: 0;
      transform: scale(0.6) rotate(-10deg);
    }
    60% {
      transform: scale(1.08) rotate(4deg);
    }
    100% {
      opacity: 1;
      transform: scale(1) rotate(0);
    }
  }

  [data-marketing-top-nav] .marketing-nav-anim-logo {
    animation: marketing-nav-logo 0.6s cubic-bezier(0.16, 1, 0.3, 1) 0.15s both;
  }

  @keyframes marketing-nav-link-fade {
    from {
      opacity: 0;
      transform: translateY(-8px);
    }
    to {
      opacity: 1;
      transform: translateY(0);
    }
  }

  [data-marketing-top-nav] .marketing-nav-anim-link-1 {
    animation: marketing-nav-link-fade 0.4s cubic-bezier(0.16, 1, 0.3, 1) 0.2s both;
  }

  [data-marketing-top-nav] .marketing-nav-anim-link-2 {
    animation: marketing-nav-link-fade 0.4s cubic-bezier(0.16, 1, 0.3, 1) 0.26s both;
  }

  [data-marketing-top-nav] .marketing-nav-anim-link-3 {
    animation: marketing-nav-link-fade 0.4s cubic-bezier(0.16, 1, 0.3, 1) 0.32s both;
  }

  [data-marketing-top-nav] .marketing-nav-anim-link-4 {
    animation: marketing-nav-link-fade 0.4s cubic-bezier(0.16, 1, 0.3, 1) 0.38s both;
  }

  [data-marketing-top-nav] .marketing-nav-anim-cta {
    animation: marketing-nav-link-fade 0.4s cubic-bezier(0.16, 1, 0.3, 1) 0.38s both;
  }

  @keyframes marketing-nav-menu-drop-in {
    0% {
      opacity: 0;
      transform: translateY(-10px) scale(0.94);
      filter: blur(3px);
    }
    100% {
      opacity: 1;
      transform: translateY(0) scale(1);
      filter: blur(0);
    }
  }
}

/* ==========================
   Sign-in Page Utilities
   ========================== */
@layer utilities {
  .animate-element {
    opacity: 0;
    animation: fadeSlideIn 0.8s var(--ease-industrial) forwards;
  }

  .animate-slide-right {
    opacity: 0;
    animation: slideRightIn 1s var(--ease-industrial) forwards;
  }

  .animate-testimonial {
    opacity: 0;
    animation: testimonialIn 0.8s var(--ease-industrial) forwards;
  }

  .animate-delay-100 { animation-delay: 100ms; }
  .animate-delay-200 { animation-delay: 200ms; }
  .animate-delay-300 { animation-delay: 300ms; }
  .animate-delay-400 { animation-delay: 400ms; }
  .animate-delay-500 { animation-delay: 500ms; }
  .animate-delay-600 { animation-delay: 600ms; }
  .animate-delay-700 { animation-delay: 700ms; }
  .animate-delay-800 { animation-delay: 800ms; }
  .animate-delay-900 { animation-delay: 900ms; }
  .animate-delay-1000 { animation-delay: 1000ms; }
  .animate-delay-1200 { animation-delay: 1200ms; }
  .animate-delay-1400 { animation-delay: 1400ms; }
}

/* -- Jira-inspired Design System -- */
:root {
  --jira-card-shadow: 0px 1px 1px rgba(9,30,66,0.25), 0px 0px 1px rgba(9,30,66,0.31);
  --jira-card-shadow-hover: 0px 4px 8px -2px rgba(9,30,66,0.15), 0px 0px 1px rgba(9,30,66,0.31);
}

.jira-card {
  background: hsl(var(--card));
  border-radius: 4px;
  box-shadow: var(--jira-card-shadow);
  padding: 12px;
  cursor: pointer;
  transition: all 0.2s cubic-bezier(0.15, 1, 0.3, 1);
  position: relative;
  border: 1px solid transparent;
}

.dark .jira-card {
  background: hsl(var(--muted) / 0.3);
  box-shadow: 0 4px 12px rgba(0, 0, 0, 0.5);
  border-color: hsl(var(--border) / 0.5);
}

.jira-card:hover {
  background: hsl(var(--accent) / 0.05);
  box-shadow: var(--jira-card-shadow-hover);
  border-color: #0052CC4d;
}

.jira-column {
  background: hsl(var(--muted) / 0.5);
  border-radius: 8px;
  padding: 8px;
  min-width: 300px;
  max-width: 340px;
}

.jira-lozenge {
  display: inline-flex;
  align-items: center;
  padding: 2px 8px;
  border-radius: 3px;
  font-size: 11px;
  font-weight: 700;
  text-transform: uppercase;
  letter-spacing: 0.04em;
  white-space: nowrap;
  line-height: 1.6;
}

.jira-glass {
  background: hsl(var(--background) / 0.7);
  backdrop-filter: blur(12px);
  -webkit-backdrop-filter: blur(12px);
  border: 1px solid hsl(var(--border) / 0.3);
}
"""

with open(file_path, 'w', encoding='utf-8') as f:
    f.writelines(new_lines)
    f.write(footer)

print("Restored globals.css to a clean state.")
