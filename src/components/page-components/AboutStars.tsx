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
 */

const IMG_W = 1920;
const EDGE_LEFT = 635 / IMG_W;
const EDGE_RIGHT = 305 / IMG_W;
const FIGURE = { left: 140 / IMG_W, right: 540 / IMG_W, top: 70 / IMG_W };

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

/** Bottom edge of the band at a given x, both as fractions of the width. */
const edgeAt = (x: number) => EDGE_LEFT + (EDGE_RIGHT - EDGE_LEFT) * x;

const inBand = (x: number, y: number) => y < edgeAt(x) - 0.006;
const onFigure = (x: number, y: number) =>
  x > FIGURE.left && x < FIGURE.right && y > FIGURE.top;

const AboutStars: React.FC = () => {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    const ctx = canvas?.getContext('2d');
    if (!canvas || !ctx) return;

    const still = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    let stars: Star[] = [];
    let width = 0;
    let height = 0;
    let frame = 0;
    let visible = true;
    // Cursor position in canvas pixels, or null when it is off the band.
    let mouse: { x: number; y: number } | null = null;

    const seed = () => {
      const band = width * width * ((EDGE_LEFT + EDGE_RIGHT) / 2);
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
        const figGap = Math.min(Math.abs(x - FIGURE.left), Math.abs(x - FIGURE.right));
        const figFade = y > FIGURE.top ? Math.min(1, figGap / 0.015) : 1;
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
    document.documentElement.addEventListener('pointerleave', onLeave);

    return () => {
      cancelAnimationFrame(frame);
      observer.disconnect();
      window.removeEventListener('resize', resize);
      window.removeEventListener('pointermove', onMove);
      document.documentElement.removeEventListener('pointerleave', onLeave);
    };
  }, []);

  return <canvas ref={canvasRef} className="about-stars" aria-hidden="true" />;
};

export default AboutStars;
