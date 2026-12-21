import { RefObject, useEffect } from 'react';

interface RevealOptions {
  /** Media query the reveal runs under. Default: every width. */
  query?: string;
  /** Delay between elements that enter together, in ms. */
  stagger?: number;
  /** Most steps of stagger, so a long batch does not wait forever. */
  maxSteps?: number;
}

/**
 * Fades and lifts elements in as they scroll into view.
 *
 * Marks every element inside `ref` that matches `selector` with .reveal, then
 * adds .is-in once it enters the viewport. Elements that come in together are
 * staggered in document order through --reveal-delay, so a row of them runs
 * left to right. Nothing is hidden unless this hook ran, so the page reads in
 * full under reduced motion, outside `query`, and without
 * IntersectionObserver. The look of each state lives in CSS.
 */
export const useScrollReveal = (
  ref: RefObject<HTMLElement | null>,
  selector: string,
  { query = 'all', stagger = 90, maxSteps = 3 }: RevealOptions = {}
) => {
  useEffect(() => {
    const root = ref.current;
    if (!root || typeof window.matchMedia !== 'function' || !('IntersectionObserver' in window)) return;
    if (!window.matchMedia(query).matches) return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

    const targets = Array.from(root.querySelectorAll<HTMLElement>(selector));
    targets.forEach(el => el.classList.add('reveal'));

    const observer = new IntersectionObserver(
      entries => {
        let batch = 0;
        for (const entry of entries) {
          if (!entry.isIntersecting) continue;
          const el = entry.target as HTMLElement;
          el.style.setProperty('--reveal-delay', `${Math.min(batch, maxSteps) * stagger}ms`);
          el.classList.add('is-in');
          observer.unobserve(el);
          batch += 1;
        }
      },
      { rootMargin: '0px 0px -12% 0px' }
    );
    targets.forEach(el => observer.observe(el));

    return () => {
      observer.disconnect();
      targets.forEach(el => {
        el.classList.remove('reveal', 'is-in');
        el.style.removeProperty('--reveal-delay');
      });
    };
  }, [ref, selector, query, stagger, maxSteps]);
};
