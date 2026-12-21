import React, { useEffect, useRef } from 'react';
import './AboutStars.css';

/*
 * Stars in the dark band at the top of the About page. They drift slowly on
 * their own; when the mouse is over the band, the stars near it brighten and
 * ease away from it, then settle back once it leaves.
 *
 * The band is part of the page's background image (1920 wide), so its shape
 * is measured from that file: the diagonal edge runs from row 635 at the left
 * to row 305 at the right. The photo of Amy is baked into the same image, so
 * stars keep out of the area she covers (columns 140 to 540, from row 70).
 * Recheck these numbers if the background is re-exported.
 *
 * Phones have no background image. There the band is drawn in CSS
 * (.about-band-m, same 9.8 degree slant) and the photo sits on top of the
 * canvas, so no stars need to keep out of it. A touch pushes the stars like
 * the cursor does, and tapping the photo sends a burst out from it (see
 * burstAboutStars).
 */

const IMG_W = 1920;
const DESKTOP = {
  left: 635 / IMG_W,
  right: 305 / IMG_W,
  figure: { left: 140 / IMG_W, right: 540 / IMG_W, top: 70 / IMG_W } as
    | { left: number; right: number; top: number }
    | null
};
/** Must match the clip-path on .about-band-m (96vw at the left, 79vw at the right). */
const PHONE = { left: 0.96, right: 0.79, figure: null };
const PHONE_QUERY = '(max-width: 768px)';
const BURST_EVENT = 'about-stars-burst';

/** Pushes the stars away from a point on screen, in client coordinates. */
export const burstAboutStars = (x: number, y: number) =>
  window.dispatchEvent(new CustomEvent(BURST_EVENT, { detail: { x, y } }));

/** Stars per million square pixels of band. */
const DENSITY = 260;
/** How far the cursor's influence reaches, in CSS pixels. */
const REACH = 140;

interface Star {
  /** Resting position, as fractions of the canvas width. */
  hx: number;
  hy: number;
  /** Offset from rest caused by the cursor, in pixels. */
  ox: number;
  oy: number;
  r: number;
  base: number;
  glow: number;
  phase: number;
  speed: number;
  /** Slow drift direction. */
  dx: number;
  dy: number;
}

const AboutStars: React.FC = () => {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    const ctx = canvas?.getContext('2d');
    if (!canvas || !ctx) return;

    const still = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const phone = window.matchMedia(PHONE_QUERY);
    let geo = phone.matches ? PHONE : DESKTOP;
    let EDGE_LEFT = geo.left;

    /** Bottom edge of the band at a given x, both as fractions of the width. */
    const edgeAt = (x: number) => geo.left + (geo.right - geo.left) * x;
    const inBand = (x: number, y: number) => y < edgeAt(x) - 0.006;
    const onFigure = (x: number, y: number) =>
      !!geo.figure && x > geo.figure.left && x < geo.figure.right && y > geo.figure.top;
    let stars: Star[] = [];
    let width = 0;
    let height = 0;
    let frame = 0;
    let visible = true;
    // Cursor position in canvas pixels, or null when it is off the band.
    let mouse: { x: number; y: number } | null = null;

    const seed = () => {
      const band = width * width * ((geo.left + geo.right) / 2);
      const count = Math.round((band / 1e6) * DENSITY);
      stars = [];
      while (stars.length < count) {
        const hx = Math.random();
        const hy = Math.random() * EDGE_LEFT;
        if (!inBand(hx, hy) || onFigure(hx, hy)) continue;
        const angle = Math.random() * Math.PI * 2;
        stars.push({
          hx,
          hy,
          ox: 0,
          oy: 0,
          r: Math.random() < 0.12 ? 1.4 + Math.random() * 0.8 : 0.5 + Math.random() * 0.8,
          base: 0.35 + Math.random() * 0.5,
          glow: 0,
          phase: Math.random() * Math.PI * 2,
          speed: 0.4 + Math.random() * 0.9,
          dx: Math.cos(angle),
          dy: Math.sin(angle)
        });
      }
    };

    const resize = () => {
      geo = phone.matches ? PHONE : DESKTOP;
      EDGE_LEFT = geo.left;
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      width = canvas.clientWidth;
      height = canvas.clientHeight;
      canvas.width = Math.round(width * dpr);
      canvas.height = Math.round(height * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      seed();
    };

    const draw = (t: number) => {
      ctx.clearRect(0, 0, width, height);
      const drift = still ? 0 : t * 0.000004;

      for (const s of stars) {
        // Drift slowly along the star's own heading, wrapping inside the band.
        let x = s.hx + s.dx * drift * s.speed;
        let y = s.hy + s.dy * drift * s.speed;
        x = ((x % 1) + 1) % 1;
        y = ((y % EDGE_LEFT) + EDGE_LEFT) % EDGE_LEFT;
        if (!inBand(x, y) || onFigure(x, y)) continue;

        let px = x * width;
        let py = y * width;

        // Ease away from the cursor and brighten near it; settle back after.
        let pushX = 0;
        let pushY = 0;
        let near = 0;
        if (mouse && !still) {
          const ddx = px - mouse.x;
          const ddy = py - mouse.y;
          const dist = Math.hypot(ddx, ddy);
          if (dist < REACH && dist > 0.01) {
            near = 1 - dist / REACH;
            const force = near * near * 38;
            pushX = (ddx / dist) * force;
            pushY = (ddy / dist) * force;
          }
        }
        s.ox += (pushX - s.ox) * 0.08;
        s.oy += (pushY - s.oy) * 0.08;
        s.glow += (near - s.glow) * 0.1;
        px += s.ox;
        py += s.oy;

        const twinkle = still ? 1 : 0.75 + 0.25 * Math.sin(t * 0.0012 * s.speed + s.phase);
        // Fade out near the band's edge and the figure, so a drifting star
        // dims away there instead of vanishing.
        const edgeFade = Math.min(1, (edgeAt(x) - 0.006 - y) / 0.02);
        const fig = geo.figure;
        const figGap = fig ? Math.min(Math.abs(x - fig.left), Math.abs(x - fig.right)) : 1;
        const figFade = fig && y > fig.top ? Math.min(1, figGap / 0.015) : 1;
        const alpha = Math.min(1, s.base * twinkle + s.glow * 0.7) * edgeFade * figFade;
        const r = s.r * (1 + s.glow * 0.9);

        ctx.beginPath();
        ctx.arc(px, py, r, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(240, 237, 230, ${alpha})`;
        ctx.fill();
      }
    };

    const loop = (t: number) => {
      draw(t);
      if (!still && visible) frame = requestAnimationFrame(loop);
    };

    const start = () => {
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(loop);
    };

    // The canvas ignores the pointer so the page beneath stays clickable;
    // the cursor is tracked on the window and tested against the band.
    const onMove = (e: PointerEvent) => {
      const rect = canvas.getBoundingClientRect();
      const x = e.clientX - rect.left;
      const y = e.clientY - rect.top;
      const fx = x / rect.width;
      mouse = x >= 0 && x <= rect.width && y >= 0 && inBand(fx, y / rect.width) ? { x, y } : null;
    };
    const onLeave = () => {
      mouse = null;
    };
    // A finger lifts instead of leaving, so let go of the stars then.
    const onUp = (e: PointerEvent) => {
      if (e.pointerType !== 'mouse') mouse = null;
    };

    // A kick away from a point: each star near it is thrown outward and
    // brightens, and the easing in draw() brings it home again.
    const onBurst = (e: Event) => {
      if (still) return;
      const { x, y } = (e as CustomEvent<{ x: number; y: number }>).detail;
      const rect = canvas.getBoundingClientRect();
      const cx = x - rect.left;
      const cy = y - rect.top;
      const reach = Math.max(260, width * 0.75);
      for (const s of stars) {
        const ddx = s.hx * width + s.ox - cx;
        const ddy = s.hy * width + s.oy - cy;
        const dist = Math.hypot(ddx, ddy);
        if (dist > reach || dist < 0.01) continue;
        const force = (1 - dist / reach) * 90;
        s.ox += (ddx / dist) * force;
        s.oy += (ddy / dist) * force;
        s.glow = 1;
      }
      start();
    };

    // Stop drawing while the band is scrolled out of view.
    const observer = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
      if (visible) start();
    });

    resize();
    start();
    observer.observe(canvas);
    window.addEventListener('resize', resize);
    window.addEventListener('pointermove', onMove, { passive: true });
    window.addEventListener('pointerdown', onMove, { passive: true });
    window.addEventListener('pointerup', onUp);
    window.addEventListener('pointercancel', onUp);
    window.addEventListener(BURST_EVENT, onBurst);
    document.documentElement.addEventListener('pointerleave', onLeave);

    return () => {
      cancelAnimationFrame(frame);
      observer.disconnect();
      window.removeEventListener('resize', resize);
      window.removeEventListener('pointermove', onMove);
      window.removeEventListener('pointerdown', onMove);
      window.removeEventListener('pointerup', onUp);
      window.removeEventListener('pointercancel', onUp);
      window.removeEventListener(BURST_EVENT, onBurst);
      document.documentElement.removeEventListener('pointerleave', onLeave);
    };
  }, []);

  return <canvas ref={canvasRef} className="about-stars" aria-hidden="true" />;
};

export default AboutStars;
