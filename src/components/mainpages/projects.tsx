import React, { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import './landing-style.css';
import './projects.css';
import { usePageMode } from '../../hooks/usePageMode';
import { usePointerParallax } from '../../hooks/usePointerParallax';
import FeaturedVisual from '../page-components/FeaturedVisual';
import { TagPills, Thumb } from '../page-components/ProjectThumb';
import {
  FILTERS,
  VISIBLE_PROJECTS as PROJECTS,
  ALL_PROJECTS_ORDER,
  FilterId,
  LandingProject,
  matchesFilter,
  projectPath
} from '../../data/landingProjects';

/*
 * Every project as a list, aligned to the same page margin as the nav. A large
 * heading opens the page; under it a full-width filter bar sticks below the
 * nav while the list scrolls. The
 * projects run down below, one per row. Featured
 * case studies lead, with the same layered visuals as the homepage; the rest
 * show their thumbnail.
 */

const rank = (slug: string) => {
  const i = ALL_PROJECTS_ORDER.indexOf(slug);
  return i === -1 ? ALL_PROJECTS_ORDER.length : i;
};

const ORDERED = [
  ...PROJECTS.filter(p => p.featured),
  ...PROJECTS.filter(p => !p.featured).sort((a, b) => rank(a.slug) - rank(b.slug))
];

const ProjectRow: React.FC<{ project: LandingProject }> = ({ project }) => {
  const ref = usePointerParallax<HTMLAnchorElement>();
  const [active, setActive] = useState(false);
  const featured = Boolean(project.featured);
  return (
    <Link
      ref={ref}
      className={`pj-row fv-host${featured ? ' pj-row--featured' : ''}`}
      to={projectPath(project)}
      onMouseEnter={() => setActive(true)}
      onMouseLeave={() => setActive(false)}
      onFocus={() => setActive(true)}
      onBlur={() => setActive(false)}
    >
      <div className="pj-media" aria-hidden={featured || undefined}>
        {featured ? <FeaturedVisual project={project} active={active} /> : <Thumb item={project} />}
      </div>
      <div className="pj-text">
        <h2>{project.title}</h2>
        <p className="ctx">{featured ? project.ctx : project.focus}</p>
        <TagPills tags={project.tags} />
        <span className="btn pj-cta">
          {featured ? 'Read the case study' : 'View the project'}{' '}
          <span aria-hidden="true">→</span>
        </span>
      </div>
    </Link>
  );
};

/* The phone filter: a pill that opens a list of the categories. Built as a
   listbox so it can match the site; the browser's own select list can't be
   styled. Arrow keys move, Enter or Space picks, Esc closes. */
const FilterMenu: React.FC<{ active: FilterId; onChoose: (id: FilterId) => void }> = ({
  active,
  onChoose,
}) => {
  const [open, setOpen] = useState(false);
  const [focus, setFocus] = useState(0);
  const rootRef = useRef<HTMLDivElement>(null);
  const buttonRef = useRef<HTMLButtonElement>(null);
  const listRef = useRef<HTMLUListElement>(null);
  const activeIndex = Math.max(0, FILTERS.findIndex(f => f.id === active));
  const label = FILTERS[activeIndex].label;

  const show = () => {
    setFocus(activeIndex);
    setOpen(true);
  };
  const close = (refocus = true) => {
    setOpen(false);
    if (refocus) buttonRef.current?.focus();
  };
  const pick = (i: number) => {
    onChoose(FILTERS[i].id);
    close();
  };

  useEffect(() => {
    if (!open) return;
    listRef.current?.focus();
    const away = (e: PointerEvent) => {
      if (!rootRef.current?.contains(e.target as Node)) setOpen(false);
    };
    document.addEventListener('pointerdown', away);
    return () => document.removeEventListener('pointerdown', away);
  }, [open]);

  const onListKey = (e: React.KeyboardEvent) => {
    const last = FILTERS.length - 1;
    const keys: Record<string, () => void> = {
      ArrowDown: () => setFocus(i => Math.min(last, i + 1)),
      ArrowUp: () => setFocus(i => Math.max(0, i - 1)),
      Home: () => setFocus(0),
      End: () => setFocus(last),
      Enter: () => pick(focus),
      ' ': () => pick(focus),
      Escape: () => close(),
      Tab: () => close(false),
    };
    const run = keys[e.key];
    if (!run) return;
    if (e.key !== 'Tab') e.preventDefault();
    run();
  };

  return (
    <div className={`pj-menu${open ? ' is-open' : ''}`} ref={rootRef}>
      <button
        ref={buttonRef}
        type="button"
        className="pj-menu-button"
        aria-haspopup="listbox"
        aria-expanded={open}
        aria-label={`Filter by category: ${label}`}
        onClick={() => (open ? close() : show())}
        onKeyDown={e => {
          if (e.key === 'ArrowDown' || e.key === 'ArrowUp') {
            e.preventDefault();
            show();
          }
        }}
      >
        <span className="pj-menu-value">{label}</span>
        <svg viewBox="0 0 24 24" aria-hidden="true">
          <path d="M6 9l6 6 6-6" />
        </svg>
      </button>
      {open && (
        <ul
          ref={listRef}
          className="pj-menu-list"
          role="listbox"
          tabIndex={-1}
          aria-label="Filter by category"
          aria-activedescendant={`pj-opt-${FILTERS[focus].id}`}
          onKeyDown={onListKey}
        >
          {FILTERS.map((filter, i) => (
            <li
              key={filter.id}
              id={`pj-opt-${filter.id}`}
              role="option"
              aria-selected={filter.id === active}
              className={i === focus ? 'is-focus' : undefined}
              onPointerEnter={() => setFocus(i)}
              onClick={() => pick(i)}
            >
              {filter.label}
            </li>
          ))}
        </ul>
      )}
    </div>
  );
};

const smooth = (): ScrollBehavior =>
  window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth';

export default function Projects() {
  // Light, like the homepage, so the featured visuals sit on the same ground.
  usePageMode({ initial: false });

  // One filter is always selected; choosing the current one again does nothing.
  const [active, setActive] = useState<FilterId>('all');
  const visible = ORDERED.filter(p => matchesFilter(p, active));
  const activeLabel = FILTERS.find(f => f.id === active)?.label ?? '';
  const barRef = useRef<HTMLDivElement>(null);
  // Zero-height marker where the bar sits before it pins. The bar's own
  // position follows it once pinned, so it can't say where it started.
  const markerRef = useRef<HTMLDivElement>(null);

  // Where the bar pins: the nav's height below the safe area.
  const pinTop = () => {
    const bar = barRef.current;
    return bar ? parseFloat(getComputedStyle(bar).top) || 0 : 0;
  };

  // Whether the bar is pinned under the nav. While it is, it draws the glass
  // for both and the nav drops its own (html.nav-merged).
  const [stuck, setStuck] = useState(false);
  useEffect(() => {
    const check = () => {
      const marker = markerRef.current;
      if (!marker) return;
      setStuck(marker.getBoundingClientRect().top < pinTop());
    };
    check();
    window.addEventListener('scroll', check, { passive: true });
    window.addEventListener('resize', check);
    return () => {
      window.removeEventListener('scroll', check);
      window.removeEventListener('resize', check);
    };
  }, []);
  useEffect(() => {
    const root = document.documentElement;
    root.classList.toggle('nav-merged', stuck);
    return () => root.classList.remove('nav-merged');
  }, [stuck]);

  // Picking a filter while the bar is pinned, far down the list, brings the
  // new list's first row back into view instead of leaving the reader
  // mid-page.
  const choose = (id: FilterId) => {
    setActive(id);
    const marker = markerRef.current;
    if (!marker || !stuck) return;
    const start = marker.getBoundingClientRect().top + window.scrollY - pinTop();
    window.scrollTo({ top: start, behavior: smooth() });
  };

  return (
    <main className="pj-page">
      <header className="pj-head pj-wrap">
        <h1>Projects</h1>
      </header>

      <div ref={markerRef} aria-hidden="true" />
      <div className={`pj-bar${stuck ? ' is-stuck' : ''}`} ref={barRef}>
        <div className="pj-wrap">
          <div className="pj-bar-inner">
            {/* Phones: one dropdown. */}
            <FilterMenu active={active} onChoose={choose} />

            {/* Wider screens: the chips. */}
            <div className="pj-chips" role="group" aria-label="Filter by category">
              {FILTERS.map(filter => (
                <button
                  key={filter.id}
                  type="button"
                  className="chip"
                  aria-pressed={filter.id === active}
                  onClick={() => choose(filter.id)}
                >
                  {filter.label}
                </button>
              ))}
            </div>
            <p className="pj-count" aria-live="polite">
              {active === 'all' ? (
                <>Showing all {PROJECTS.length}</>
              ) : (
                <>
                  <span className="pj-count-filter">{activeLabel}</span>, {visible.length} of{' '}
                  {PROJECTS.length}
                </>
              )}
            </p>
          </div>
        </div>
      </div>

      <div className="pj-body pj-wrap">
        {visible.length === 0 && (
          <p className="pj-empty">Projects for this category are on their way.</p>
        )}

        <ul key={active} className="pj-list" aria-label="Projects">
          {visible.map(project => (
            <li key={project.slug}>
              <ProjectRow project={project} />
            </li>
          ))}
        </ul>

        <div className="pj-end">
          <button
            type="button"
            className="btn"
            onClick={() => window.scrollTo({ top: 0, behavior: smooth() })}
          >
            Back to top <span aria-hidden="true">↑</span>
          </button>
        </div>
      </div>
    </main>
  );
}
