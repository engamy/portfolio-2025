import React, { useState } from 'react';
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
 * Every project as a list. The left column holds the heading, the category
 * filters and the count, and stays in view; the projects run down the right,
 * one per row. Featured case studies lead, with the same layered visuals as
 * the homepage; the rest show their thumbnail.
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

export default function Projects() {
  // Light, like the homepage, so the featured visuals sit on the same ground.
  usePageMode({ initial: false });

  const [active, setActive] = useState<FilterId | null>(null);
  const filters = FILTERS.filter(f => PROJECTS.some(p => matchesFilter(p, f.id)));
  const visible = active ? ORDERED.filter(p => matchesFilter(p, active)) : ORDERED;

  return (
    <main className="pj-page">
      <div className="pj-layout">
        <aside className="pj-side">
          <h1>Projects</h1>

          <div className="pj-filter">
            <p className="pj-filter-label" id="pj-filter-label">
              Filter by category
            </p>
            <div className="pj-chips" role="group" aria-labelledby="pj-filter-label">
              {filters.map(filter => (
                <button
                  key={filter.id}
                  type="button"
                  className="chip"
                  aria-pressed={filter.id === active}
                  onClick={() => setActive(a => (a === filter.id ? null : filter.id))}
                >
                  {filter.label}
                </button>
              ))}
            </div>
            <p className="pj-count" aria-live="polite">
              Showing {visible.length} of {PROJECTS.length}
            </p>
          </div>
        </aside>

        <ul className="pj-list" aria-label="Projects">
          {visible.map(project => (
            <li key={project.slug}>
              <ProjectRow project={project} />
            </li>
          ))}
        </ul>
      </div>
    </main>
  );
}
