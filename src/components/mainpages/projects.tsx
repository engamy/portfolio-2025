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
  const chipsRef = useRef<HTMLDivElement>(null);

  // On phones the chip row scrolls sideways. Track which ends have more
  // chips past them, for the fade on that side.
  const [edges, setEdges] = useState({ left: false, right: false });
  useEffect(() => {
    const row = chipsRef.current;
    if (!row) return;
    const update = () => {
      const max = row.scrollWidth - row.clientWidth;
      setEdges({ left: row.scrollLeft > 2, right: row.scrollLeft < max - 2 });
    };
    update();
    row.addEventListener('scroll', update, { passive: true });
    window.addEventListener('resize', update);
    return () => {
      row.removeEventListener('scroll', update);
      window.removeEventListener('resize', update);
    };
  }, []);

  // Whether the filter bar is pinned under the nav, which switches it to the
  // nav's glass background.
  const [stuck, setStuck] = useState(false);
  useEffect(() => {
    const check = () => {
      const bar = barRef.current;
      if (!bar) return;
      const top = parseFloat(getComputedStyle(bar).top) || 0;
      setStuck(window.scrollY > 0 && bar.getBoundingClientRect().top <= top + 0.5);
    };
    check();
    window.addEventListener('scroll', check, { passive: true });
    window.addEventListener('resize', check);
    return () => {
      window.removeEventListener('scroll', check);
      window.removeEventListener('resize', check);
    };
  }, []);

  // Picking a filter from the stuck bar, far down the list, brings the new
  // list's first row back into view instead of leaving the reader mid-page.
  const choose = (id: FilterId, chip: HTMLElement) => {
    setActive(id);
    // Bring a chip that was half off the edge of the row fully into view.
    chip.scrollIntoView({ behavior: smooth(), block: 'nearest', inline: 'nearest' });
    const bar = barRef.current;
    if (!bar) return;
    const barTop = bar.getBoundingClientRect().top + window.scrollY;
    const navH = parseFloat(getComputedStyle(bar).top) || 0;
    if (window.scrollY > barTop - navH) {
      window.scrollTo({ top: barTop - navH, behavior: smooth() });
    }
  };

  return (
    <main className="pj-page">
      <header className="pj-head pj-wrap">
        <h1>Projects</h1>
      </header>

      <div className={`pj-bar${stuck ? ' is-stuck' : ''}`} ref={barRef}>
        <div className="pj-wrap">
          <div className="pj-bar-inner">
            <div
              ref={chipsRef}
              className={`pj-chips${edges.left ? ' can-left' : ''}${edges.right ? ' can-right' : ''}`}
              role="group"
              aria-label="Filter by category"
            >
              {FILTERS.map(filter => (
                <button
                  key={filter.id}
                  type="button"
                  className="chip"
                  aria-pressed={filter.id === active}
                  onClick={e => choose(filter.id, e.currentTarget)}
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
