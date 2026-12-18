import React, { useCallback, useEffect, useRef, useState } from 'react';
import './Flipbook.css';

export interface FlipbookPage {
  src: string;
  alt: string;
}

interface FlipbookProps {
  pages: FlipbookPage[];
  /** Names the book for screen readers, e.g. "Sightline brand book". */
  label: string;
  /** Width over height of one page. */
  ratio: number;
}

/** A turn from the current position to `to`, animated as a turning leaf. */
type Turn = { dir: 'next' | 'prev'; to: number; running: boolean };

/** Spread position of the outside view: back cover left, front cover right. */
const COVERS = -1;

const TURN_MS = 700;

/** Two-page spreads on wide screens, one page at a time on phones. */
const useSingleMode = () => {
  const query = '(max-width: 760px)';
  const [single, setSingle] = useState(
    () => typeof window !== 'undefined' && window.matchMedia(query).matches
  );
  useEffect(() => {
    const mq = window.matchMedia(query);
    const onChange = () => setSingle(mq.matches);
    mq.addEventListener('change', onChange);
    return () => mq.removeEventListener('change', onChange);
  }, []);
  return single;
};

const prefersReducedMotion = () =>
  typeof window.matchMedia === 'function' &&
  window.matchMedia('(prefers-reduced-motion: reduce)').matches;

/*
 * Spread s shows pages [2s - 1, 2s]: the cover sits alone on the right, the
 * back cover alone on the left when the page count is even, and every other
 * spread is an even/odd pair the way a printed book opens. COVERS is the
 * closed book laid flat from outside, back cover beside front cover.
 */
const spreadOf = (s: number, count: number): [number | null, number | null] => {
  if (s === COVERS) return [count - 1, 0];
  const left = 2 * s - 1;
  const right = 2 * s;
  return [left >= 0 && left < count ? left : null, right < count ? right : null];
};

/**
 * A page-turning book, in the manner of Issuu. A turn is a single leaf that
 * rotates around the spine with the outgoing page on its front and the
 * incoming page on its back, while the pages underneath are already the
 * destination spread. Click or tap a page, swipe, or use the arrow keys.
 *
 * The book cycles. On spreads, back from the cover and forward from the back
 * cover both slide to the covers laid side by side; from there it turns on
 * into the book either way. One page at a time, it wraps from the last page
 * to the first.
 */
const Flipbook: React.FC<FlipbookProps> = ({ pages, label, ratio }) => {
  const single = useSingleMode();
  const count = pages.length;
  const spreadCount = Math.floor(count / 2) + 1;

  // One position for both modes: the page index in single mode, the spread
  // index otherwise. Switching modes maps one to the other.
  const [pos, setPos] = useState(0);
  const [turn, setTurn] = useState<Turn | null>(null);
  // The side a page fades in on when the book slides open to the covers.
  const [entering, setEntering] = useState<'left' | 'right' | null>(null);
  const stageRef = useRef<HTMLDivElement>(null);
  const pointerX = useRef<number | null>(null);

  const last = single ? count - 1 : spreadCount - 1;

  // Keep the visitor on the same page when the viewport crosses the
  // breakpoint.
  const prevSingle = useRef(single);
  useEffect(() => {
    if (prevSingle.current === single) return;
    prevSingle.current = single;
    setTurn(null);
    setEntering(null);
    setPos(p =>
      single ? (p === COVERS ? 0 : Math.max(0, Math.min(count - 1, 2 * p - 1))) : Math.ceil(p / 2)
    );
  }, [single, count]);

  const go = useCallback(
    (dir: 'next' | 'prev') => {
      if (turn || entering) return;
      const reduced = prefersReducedMotion();

      // Sliding open to the covers: no leaf turns, the missing cover fades in.
      if (!single && ((dir === 'prev' && pos === 0) || (dir === 'next' && pos === last))) {
        setPos(COVERS);
        if (!reduced) setEntering(dir === 'prev' ? 'left' : 'right');
        return;
      }

      let to: number;
      if (single) to = dir === 'next' ? (pos + 1) % count : (pos - 1 + count) % count;
      else if (pos === COVERS) to = dir === 'next' ? 1 : last - 1;
      else to = pos + (dir === 'next' ? 1 : -1);

      if (reduced) {
        setPos(to);
        return;
      }
      setTurn({ dir, to, running: false });
    },
    [turn, entering, pos, last, single, count]
  );

  useEffect(() => {
    if (!entering) return;
    const timer = window.setTimeout(() => setEntering(null), TURN_MS);
    return () => window.clearTimeout(timer);
  }, [entering]);

  // Start the leaf at its resting angle, then flip the class on the next
  // frame so the transition runs from there.
  useEffect(() => {
    if (!turn || turn.running) return;
    let inner = 0;
    const outer = requestAnimationFrame(() => {
      inner = requestAnimationFrame(() => setTurn(t => (t ? { ...t, running: true } : t)));
    });
    return () => {
      cancelAnimationFrame(outer);
      cancelAnimationFrame(inner);
    };
  }, [turn]);

  // Commit on a timer as well as transitionend, so a tab switched away
  // mid-turn never leaves the book stuck.
  useEffect(() => {
    if (!turn?.running) return;
    const timer = window.setTimeout(() => {
      setPos(turn.to);
      setTurn(null);
    }, TURN_MS + 60);
    return () => window.clearTimeout(timer);
  }, [turn]);

  const onKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === 'ArrowRight') {
      e.preventDefault();
      go('next');
    } else if (e.key === 'ArrowLeft') {
      e.preventDefault();
      go('prev');
    }
  };

  // A tap on the left half goes back, on the right half forward; a
  // horizontal drag of more than 40px is a swipe.
  const onPointerDown = (e: React.PointerEvent) => {
    pointerX.current = e.clientX;
  };
  const onPointerUp = (e: React.PointerEvent) => {
    const start = pointerX.current;
    pointerX.current = null;
    if (start === null) return;
    const dx = e.clientX - start;
    if (Math.abs(dx) > 40) {
      go(dx < 0 ? 'next' : 'prev');
      return;
    }
    const rect = stageRef.current?.getBoundingClientRect();
    if (!rect) return;
    go(e.clientX - rect.left < rect.width / 2 ? 'prev' : 'next');
  };

  const img = (i: number | null, eager = false) =>
    i === null ? null : (
      <img
        src={pages[i].src}
        alt={pages[i].alt}
        draggable={false}
        loading={eager ? 'eager' : 'lazy'}
        decoding="async"
      />
    );

  // ---------- What is on screen ----------

  let baseLeft: number | null = null;
  let baseRight: number | null = null;
  let leafFront: number | null = null;
  let leafBack: number | null = null;
  let leafSide: 'left' | 'right' = 'right';
  let shiftTarget = pos;

  if (single) {
    if (turn?.dir === 'next') {
      baseRight = turn.to;
      leafFront = pos;
    } else if (turn?.dir === 'prev') {
      baseRight = pos;
      leafFront = turn.to;
    } else {
      baseRight = pos;
    }
  } else {
    const [curL, curR] = spreadOf(pos, count);
    if (turn?.dir === 'next') {
      const [nextL, nextR] = spreadOf(turn.to, count);
      baseLeft = curL;
      baseRight = nextR;
      leafFront = curR;
      leafBack = nextL;
      leafSide = 'right';
      shiftTarget = turn.to;
    } else if (turn?.dir === 'prev') {
      const [prevL, prevR] = spreadOf(turn.to, count);
      baseLeft = prevL;
      baseRight = curR;
      leafFront = curL;
      leafBack = prevR;
      leafSide = 'left';
      shiftTarget = turn.to;
    } else {
      baseLeft = curL;
      baseRight = curR;
    }
  }

  // A closed book (cover or back cover alone) slides to the middle.
  let shift = 0;
  if (!single) {
    const [l, r] = spreadOf(shiftTarget, count);
    if (l === null) shift = -25;
    else if (r === null) shift = 25;
  }

  // Preload the pages either side so a turn never shows a blank leaf.
  useEffect(() => {
    const around = single
      ? [pos - 1, pos + 1, pos + 2, 0, count - 1]
      : pos === COVERS
        ? [1, 2, count - 2, count - 3]
        : [2 * pos - 3, 2 * pos - 2, 2 * pos + 1, 2 * pos + 2, 0, count - 1];
    around
      .filter(i => i >= 0 && i < count)
      .forEach(i => {
        const im = new Image();
        im.src = pages[i].src;
      });
  }, [pos, single, count, pages]);

  const status = (() => {
    if (single) return `Page ${pos + 1} of ${count}`;
    if (pos === COVERS) return 'Back and front covers';
    const [l, r] = spreadOf(pos, count);
    if (l !== null && r !== null) return `Pages ${l + 1} and ${r + 1} of ${count}`;
    return `Page ${(l ?? r ?? 0) + 1} of ${count}`;
  })();

  const leafClass = [
    'fb-leaf',
    `fb-leaf--${single ? 'single' : leafSide}`,
    `fb-leaf--${turn?.dir ?? 'next'}`,
    turn?.running ? 'is-running' : ''
  ]
    .filter(Boolean)
    .join(' ');

  return (
    <div
      className={`fb${single ? ' fb--single' : ''}`}
      style={{ '--fb-ratio': ratio, '--fb-turn': `${TURN_MS}ms` } as React.CSSProperties}
    >
      <div
        ref={stageRef}
        className="fb-stage"
        role="region"
        aria-roledescription="flipbook"
        aria-label={label}
        tabIndex={0}
        onKeyDown={onKeyDown}
        onPointerDown={onPointerDown}
        onPointerUp={onPointerUp}
      >
        <div className="fb-book" style={{ transform: `translateX(${shift}%)` }}>
          {!single && (
            <div className={`fb-page fb-page--left${entering === 'left' ? ' fb-page--enter' : ''}`}>
              {img(baseLeft, true)}
            </div>
          )}
          <div className={`fb-page fb-page--right${entering === 'right' ? ' fb-page--enter' : ''}`}>
            {img(baseRight, true)}
          </div>

          {turn && (
            <div className={leafClass}>
              <div className="fb-face fb-face--front">{img(leafFront, true)}</div>
              <div className="fb-face fb-face--back">{img(leafBack, true)}</div>
            </div>
          )}
        </div>
      </div>

      <div className="fb-controls">
        <button
          type="button"
          className="fb-btn"
          onClick={() => go('prev')}
          aria-label="Previous page"
        >
          <span aria-hidden="true">←</span>
        </button>
        <p className="fb-status" aria-live="polite">
          {status}
        </p>
        <button
          type="button"
          className="fb-btn"
          onClick={() => go('next')}
          aria-label="Next page"
        >
          <span aria-hidden="true">→</span>
        </button>
      </div>
    </div>
  );
};

export default Flipbook;
