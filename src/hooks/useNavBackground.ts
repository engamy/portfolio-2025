import { useEffect } from 'react';
import { useLocation } from 'react-router-dom';
import { useDarkMode } from '../contexts/DarkModeContext';

const INK = 'var(--ink)';
const CREAM = 'var(--cream)';

/** Parses a computed colour ("rgb(r, g, b)" or "rgba(r, g, b, a)"). */
const parse = (value: string) => {
  const m = value.match(/rgba?\(([^)]+)\)/);
  if (!m) return null;
  const [r, g, b, a = 1] = m[1].split(/[\s,/]+/).filter(Boolean).map(Number);
  return { r, g, b, a };
};

/** Relative luminance, 0 (black) to 1 (white). */
const luminance = ({ r, g, b }: { r: number; g: number; b: number }) => {
  const lin = (c: number) => {
    const s = c / 255;
    return s <= 0.03928 ? s / 12.92 : ((s + 0.055) / 1.055) ** 2.4;
  };
  return 0.2126 * lin(r) + 0.7152 * lin(g) + 0.0722 * lin(b);
};

/** A darker shade of a colour, for the bar behind a dark tab. */
type RGB = { r: number; g: number; b: number };

/** How see-through the frosted bar is. */
const BAR_ALPHA = 0.35;

const rgb = ({ r, g, b }: RGB, a = 1) => (a === 1 ? `rgb(${r}, ${g}, ${b})` : `rgba(${r}, ${g}, ${b}, ${a})`);

const INK_RGB: RGB = { r: 16, g: 16, b: 16 };
const CREAM_RGB: RGB = { r: 240, g: 237, b: 230 };

/** The page background showing just below the bar: the first element at
    that point, outside the header, that spans nearly the full width and has
    a mostly opaque fill. The width test skips cards, swatches and images
    passing under the bar, so only section backgrounds count. */
const sampleBelow = (header: Element): string | null => {
  const y = header.getBoundingClientRect().bottom + 2;
  const x = window.innerWidth / 2;
  const minWidth = document.documentElement.clientWidth * 0.9;
  for (const el of document.elementsFromPoint(x, y)) {
    if (header.contains(el)) continue;
    if (el.getBoundingClientRect().width < minWidth) continue;
    const c = parse(getComputedStyle(el).backgroundColor);
    if (c && c.a >= 0.5) return `rgb(${c.r}, ${c.g}, ${c.b})`;
  }
  return null;
};

/**
 * Colours the nav from the page directly beneath it, re-measured on scroll,
 * resize and route change. The bar (--nav-bg) is frosted glass tinted with
 * that colour; its text (--nav-fg) is ink or cream, whichever reads on it,
 * and the current page's chip is filled with the text colour, its label in
 * the other (--nav-chip-fg).
 *
 * imageDark covers a page whose backdrop is an image (About), where there is
 * no colour to sample: true counts as an ink page, false a cream one.
 */
export default function useNavBackground(imageDark?: boolean) {
  const { pathname } = useLocation();
  const { darkMode } = useDarkMode();

  useEffect(() => {
    const root = document.documentElement;
    const header = document.querySelector('.site');
    if (!header) return;

    // The bar is frosted glass tinted with the page colour. Its text is ink
    // on a light page and cream on a dark one; the current page's chip is
    // filled with that text colour, so it reads as a solid block.
    const apply = (c: RGB) => {
      const light = luminance(c) > 0.4;
      // At the very top nothing scrolls under the bar, so the glass would
      // only tint the plain page background behind it; there it is solid.
      root.style.setProperty('--nav-bg', rgb(c, window.scrollY < 1 ? 1 : BAR_ALPHA));
      root.style.setProperty('--nav-bg-solid', rgb(c));
      root.style.setProperty('--nav-fg', light ? INK : CREAM);
      root.style.setProperty('--nav-chip-fg', light ? CREAM : INK);
    };

    const measure = () => {
      if (imageDark !== undefined) {
        apply(imageDark ? INK_RGB : CREAM_RGB);
        return;
      }
      const tab = sampleBelow(header);
      if (!tab) return;
      apply(parse(tab)!);
    };

    let frame = 0;
    const onScroll = () => {
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(measure);
    };

    measure();
    // Pages lay out over a few frames and fade their backgrounds in, so look
    // again once they settle.
    const timers = [120, 450, 1200].map(ms => window.setTimeout(measure, ms));
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll);
    return () => {
      cancelAnimationFrame(frame);
      timers.forEach(clearTimeout);
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
    };
  }, [pathname, darkMode, imageDark]);
}
