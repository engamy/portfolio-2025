import React, { useEffect, useLayoutEffect, useRef, useState } from 'react';
import LightboxClose from './LightboxClose';
import './ImageLightbox.css';
import { LightboxImage } from '../../hooks/useLightbox';
import { useFadePresence } from '../../hooks/useFadePresence';

interface ImageLightboxProps {
  isOpen: boolean;
  currentImage: LightboxImage | null;
  onClose: () => void;
  /** Supplied by galleries with more than one image, to enable arrow keys. */
  onNext?: () => void;
  onPrevious?: () => void;
}

/** Space the image may fill, leaving room for the close button and arrows.
    Phones get the full width; wide screens keep a margin. */
const fitBox = (hasArrows: boolean) => {
  const W = window.innerWidth;
  const H = window.innerHeight;
  if (W <= 768) return { w: W, h: H - (hasArrows ? 150 : 90) };
  // A phone on its side: short, so use the full height and keep the arrows
  // clear at the sides.
  if (H <= 500) return { w: W - (hasArrows ? 180 : 40), h: H - 16 };
  return { w: W * 0.9, h: H * 0.9 };
};

/** Largest size that fits the box, keeping the image's proportions. */
const fit = (nw: number, nh: number, box: { w: number; h: number }) => {
  const scale = Math.min(box.w / nw, box.h / nh);
  return { w: Math.round(nw * scale), h: Math.round(nh * scale) };
};

/**
 * How far a tap zooms in. A wide image fills the screen's height so it can be
 * panned sideways, the way photo apps show panoramas; anything else doubles.
 * Never past four times the fitted size.
 */
const zoomScale = (fitted: { w: number; h: number }) => {
  const fillHeight = window.innerHeight / fitted.h;
  const wide = fitted.w / fitted.h > window.innerWidth / window.innerHeight;
  return Math.min(4, Math.max(2, wide ? fillHeight : 2));
};

const ImageLightbox: React.FC<ImageLightboxProps> = ({
  isOpen,
  currentImage,
  onClose,
  onNext,
  onPrevious
}) => {
  // Keeps the overlay and its last image on screen while it fades out.
  const { mounted, closing, held: shownImage } = useFadePresence(isOpen, currentImage);

  // Natural size, stored with the src it was measured from, so a new image
  // never borrows the previous one's sizing before its own load event.
  const [measured, setMeasured] = useState<{ src: string; w: number; h: number } | null>(null);
  const natural = measured && measured.src === shownImage?.src ? measured : null;

  // Re-fit when the window changes, including a phone turning on its side.
  const [, setViewport] = useState(0);
  useEffect(() => {
    if (!isOpen) return;
    const onResize = () => setViewport(v => v + 1);
    window.addEventListener('resize', onResize);
    return () => window.removeEventListener('resize', onResize);
  }, [isOpen]);

  // Zoom: where on the image the tap landed (0 to 1 on each axis), so the
  // zoomed view opens centred on that spot. Null when not zoomed.
  const [zoomAt, setZoomAt] = useState<{ x: number; y: number } | null>(null);
  const zoomed = zoomAt !== null;
  const zoomRef = useRef<HTMLDivElement>(null);
  useEffect(() => setZoomAt(null), [shownImage?.src, isOpen]);

  const touchStart = useRef<{ x: number; y: number } | null>(null);

  // Esc zooms out first, then closes; arrows step through the gallery.
  useEffect(() => {
    if (!isOpen) return;

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        event.preventDefault();
        if (zoomed) setZoomAt(null);
        else onClose();
        return;
      }
      if (event.key === 'ArrowRight' && onNext && !zoomed) {
        event.preventDefault();
        onNext();
        return;
      }
      if (event.key === 'ArrowLeft' && onPrevious && !zoomed) {
        event.preventDefault();
        onPrevious();
      }
    };

    document.addEventListener('keydown', handleKeyDown);
    return () => document.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, onClose, onNext, onPrevious, zoomed]);

  // Stop the page behind the lightbox scrolling while it is open.
  useEffect(() => {
    if (!isOpen) return;
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    return () => {
      document.body.style.overflow = previousOverflow;
    };
  }, [isOpen]);

  const handleImageLoad = (e: React.SyntheticEvent<HTMLImageElement>) => {
    const img = e.currentTarget;
    // currentSrc is the resolved URL; match on the prop we rendered instead.
    setMeasured({
      src: img.getAttribute('src') ?? '',
      w: img.naturalWidth,
      h: img.naturalHeight
    });
  };

  const fitted = natural && natural.w > 0 ? fit(natural.w, natural.h, fitBox(Boolean(onNext))) : null;
  const zoomedSize = fitted ? (() => {
    const k = zoomScale(fitted);
    return { w: Math.round(fitted.w * k), h: Math.round(fitted.h * k) };
  })() : null;

  // Once zoomed, scroll so the tapped spot sits in the middle of the screen.
  useLayoutEffect(() => {
    const box = zoomRef.current;
    if (!zoomAt || !box || !zoomedSize) return;
    box.scrollLeft = zoomAt.x * zoomedSize.w - box.clientWidth / 2;
    box.scrollTop = zoomAt.y * zoomedSize.h - box.clientHeight / 2;
    // Only when the zoom starts, not on every render while panning.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [zoomAt]);

  const zoomIn = (e: React.MouseEvent<HTMLImageElement>) => {
    e.stopPropagation();
    const r = e.currentTarget.getBoundingClientRect();
    setZoomAt({ x: (e.clientX - r.left) / r.width, y: (e.clientY - r.top) / r.height });
  };

  // A horizontal swipe steps through the gallery on touch screens. While
  // zoomed, a swipe pans the image instead.
  const onTouchStart = (e: React.TouchEvent) => {
    if (zoomed) return;
    const t = e.touches[0];
    touchStart.current = { x: t.clientX, y: t.clientY };
  };
  const onTouchEnd = (e: React.TouchEvent) => {
    const start = touchStart.current;
    touchStart.current = null;
    if (!start || zoomed) return;
    const t = e.changedTouches[0];
    const dx = t.clientX - start.x;
    const dy = t.clientY - start.y;
    if (Math.abs(dx) < 50 || Math.abs(dx) < Math.abs(dy)) return;
    if (dx < 0) onNext?.();
    else onPrevious?.();
  };

  if (!mounted || !shownImage) return null;

  return (
    <div
      className={`lightbox-overlay${closing ? ' is-closing' : ''}${zoomed ? ' is-zoomed' : ''}`}
      onClick={onClose}
      onTouchStart={onTouchStart}
      onTouchEnd={onTouchEnd}
      role="dialog"
      aria-modal="true"
    >
      <div className="lightbox-content" onClick={(e) => e.stopPropagation()}>
        <LightboxClose onClose={onClose} label="Close image" />

        {onPrevious && !zoomed && (
          <button
            className="lightbox-arrow lightbox-arrow--prev"
            onClick={onPrevious}
            aria-label="Previous image"
          >
            <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M15 5l-7 7 7 7" /></svg>
          </button>
        )}
        {onNext && !zoomed && (
          <button
            className="lightbox-arrow lightbox-arrow--next"
            onClick={onNext}
            aria-label="Next image"
          >
            <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M9 5l7 7-7 7" /></svg>
          </button>
        )}

        {!fitted && (
          <div className="lightbox-spinner" role="status" aria-label="Loading image" />
        )}

        {zoomed && zoomedSize ? (
          // Zoomed: the image at full size in a box that scrolls both ways, so
          // a finger or trackpad pans it natively. A tap without a pan, on the
          // image or around it, zooms back out.
          <div className="lightbox-zoom" ref={zoomRef} onClick={() => setZoomAt(null)}>
            <div className="lightbox-zoom-inner">
              <img
                src={shownImage.src}
                alt={shownImage.alt}
                className="lightbox-image is-zoomed"
                style={{ width: zoomedSize.w, height: zoomedSize.h }}
                onClick={e => {
                  e.stopPropagation();
                  setZoomAt(null);
                }}
              />
            </div>
          </div>
        ) : (
          <div className="lightbox-image-container">
            <img
              src={shownImage.src}
              alt={shownImage.alt}
              className={`lightbox-image${fitted ? '' : ' is-pending'}`}
              style={fitted ? { width: fitted.w, height: fitted.h } : undefined}
              onLoad={handleImageLoad}
              onClick={fitted ? zoomIn : undefined}
            />
          </div>
        )}

      </div>
    </div>
  );
};

export default ImageLightbox;
