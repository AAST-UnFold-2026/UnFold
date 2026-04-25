/**
 * GSAP ScrollTrigger registration & shared utilities
 * for the UnFold marketing landing page.
 *
 * Import this once at the top of any section that uses GSAP.
 * Re-importing is safe — gsap.registerPlugin is idempotent.
 */
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

/* ── Shared easing ──────────────────────────────────────────────────── */
/** The "Apple/Stripe" quint-ease */
export const EASE_INDUSTRIAL = 'power4.out';
export const EASE_SMOOTH = 'power2.inOut';
export const EASE_SNAP = 'back.out(1.4)';

/* ── Text splitting utility ──────────────────────────────────────── */
/**
 * Wraps each character (or word) in a <span> for per-element animation.
 * Returns the generated spans so GSAP can animate them.
 *
 * @param element  - The DOM element whose textContent will be split.
 * @param mode     - 'chars' | 'words' (default: 'chars').
 * @returns        - Array of created <span> elements.
 */
export function splitText(
  element: HTMLElement,
  mode: 'chars' | 'words' = 'chars',
): HTMLSpanElement[] {
  const text = element.textContent || '';
  element.textContent = '';
  element.setAttribute('aria-label', text);

  const spans: HTMLSpanElement[] = [];

  if (mode === 'words') {
    const words = text.split(/\s+/);
    words.forEach((word, i) => {
      const span = document.createElement('span');
      span.style.display = 'inline-block';
      span.style.willChange = 'transform, opacity';
      span.textContent = word;
      span.setAttribute('aria-hidden', 'true');
      element.appendChild(span);
      spans.push(span);
      // Add space between words (except last)
      if (i < words.length - 1) {
        const space = document.createTextNode('\u00A0');
        element.appendChild(space);
      }
    });
  } else {
    // chars mode
    for (const char of text) {
      if (char === ' ') {
        element.appendChild(document.createTextNode('\u00A0'));
        continue;
      }
      const span = document.createElement('span');
      span.style.display = 'inline-block';
      span.style.willChange = 'transform, opacity';
      span.textContent = char;
      span.setAttribute('aria-hidden', 'true');
      element.appendChild(span);
      spans.push(span);
    }
  }

  return spans;
}

/* ── Re-exports for convenience ──────────────────────────────────── */
export { gsap, ScrollTrigger };
