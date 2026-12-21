import { useCallback, useState } from 'react';
import { useLocation } from 'react-router-dom';
import { useScrollListener } from './useScrollThreshold';

const MOBILE_BREAKPOINT = 768;

/**
 * Where the About background's dark band gives way to cream, as a share of
 * the page width. The background (about-background-blank-v2.jpg, 1920px wide,
 * drawn at 100% width) ends its dark band on a diagonal: row 635 at the left
 * edge, 305 at the right. Row 470, where the diagonal crosses the middle of
 * the bar, is 470 / 1920 of the width. Remeasure if the image is re-exported.
 */
const DARK_BAND_END = 470 / 1920;

/**
 * The same point on phones, where the band is .about-band-m in CSS (96vw deep
 * at the left, 79vw at the right): its edge crosses the middle at 87.5vw.
 */
const DARK_BAND_END_MOBILE = 0.875;

/**
 * Whether the About page counts as dark right now, for the navbar. The page
 * is dark while the background's dark band is under the bar and light once
 * the cream reaches it, both ways as you scroll. Phones have no background
 * image but draw their own band in CSS, measured the same way.
 */
export const useAboutNavbarMode = () => {
  const [pageDark, setPageDark] = useState(false);
  // Measured again on every route change too, so arriving on /about without
  // scrolling still gets the right mode.
  const { pathname } = useLocation();

  const update = useCallback(() => {
    // Read the viewport width directly rather than holding it in state, so a
    // resize does not tear down and re-register the scroll listener.
    const mobile = window.innerWidth <= MOBILE_BREAKPOINT;
    const page = document.querySelector('.about-container');
    const bar = document.querySelector('.site');
    if (!page || !bar) return;

    const bandEnd = page.getBoundingClientRect().top + window.innerWidth * (mobile ? DARK_BAND_END_MOBILE : DARK_BAND_END);
    setPageDark(bandEnd > bar.getBoundingClientRect().bottom);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [pathname]);

  useScrollListener(update);

  return pageDark;
};
