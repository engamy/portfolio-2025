import { useEffect, useState } from 'react';

/** Must match the animation duration in the lightbox stylesheets. */
export const LIGHTBOX_FADE_MS = 220;

/**
 * Keeps an overlay mounted for a short fade-out after it is told to close.
 *
 * `isOpen` flips to false the moment the user closes a lightbox, and the
 * content it was showing is usually cleared at the same time. This returns
 * `mounted` (render the overlay at all), `closing` (play the fade-out), and
 * `held`, the last non-null content, so the image stays visible while it fades.
 */
export const useFadePresence = <T,>(
  isOpen: boolean,
  content: T | null,
  durationMs: number = LIGHTBOX_FADE_MS
) => {
  const [mounted, setMounted] = useState(isOpen);
  const [closing, setClosing] = useState(false);
  const [held, setHeld] = useState<T | null>(content);

  // Adjusting state during render, as React recommends for values derived
  // from a change in props, so there is no frame where the overlay vanishes.
  if (content !== null && content !== held) setHeld(content);
  if (isOpen && (!mounted || closing)) {
    setMounted(true);
    setClosing(false);
  }
  if (!isOpen && mounted && !closing) setClosing(true);

  useEffect(() => {
    if (!closing) return;
    const timer = window.setTimeout(() => {
      setMounted(false);
      setClosing(false);
    }, durationMs);
    return () => window.clearTimeout(timer);
  }, [closing, durationMs]);

  return { mounted, closing, held: content ?? held };
};
