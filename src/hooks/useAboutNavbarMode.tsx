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
 * Whether the About page counts as dark right now, for the navbar. The page
 * is dark while the background's dark band is under the bar and light once
 * the cream reaches it, both ways as you scroll. On mobile the background
 * image is off and the page is cream throughout.
 */
export const useAboutNavbarMode = () => {
  const [pageDark, setPageDark] = useState(false);
  // Measured again on every route change too, so arriving on /about without
  // scrolling still gets the right mode.
  const { pathname } = useLocation();

  const update = useCallback(() => {
    // Read the viewport width directly rather than holding it in state, so a
    // resize does not tear down and re-register the scroll listener.
    if (window.innerWidth <= MOBILE_BREAKPOINT) {
      setPageDark(false);
      return;
    }

    const page = document.querySelector('.about-container');
    const bar = document.querySelector('.site');
    if (!page || !bar) return;

    const bandEnd = page.getBoundingClientRect().top + window.innerWidth * DARK_BAND_END;
    setPageDark(bandEnd > bar.getBoundingClientRect().bottom);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [pathname]);

  useScrollListener(update);

  return pageDark;
};
