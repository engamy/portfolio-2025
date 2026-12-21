import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import './landing-style.css';
import { getAssetPath } from '../../utils/assetUtils';
import { usePageMode } from '../../hooks/usePageMode';
import { Icon } from '../page-components/IconSprite';
import SocialLinks from '../page-components/SocialLinks';
import ContactButtons from '../page-components/ContactButtons';
import { TagPills } from '../page-components/ProjectThumb';
import FeaturedVisual from '../page-components/FeaturedVisual';
import { usePointerParallax } from '../../hooks/usePointerParallax';
import {
  VISIBLE_PROJECTS as PROJECTS,
  LandingProject,
  projectPath
} from '../../data/landingProjects';

const HOME = '/pictures/portfolio-content_spring2026/01_HOME';

/**
 * One featured case study: a layered visual from the project's own assets
 * that drifts with the pointer, beside an oversized title and a card. Hover
 * or focus also starts the visual's own interaction.
 */
const FeaturedRow: React.FC<{ project: LandingProject; flip: boolean }> = ({ project, flip }) => {
  const ref = usePointerParallax<HTMLAnchorElement>();
  const [active, setActive] = useState(false);
  return (
    <Link
      ref={ref}
      className={`feat-row fv-host${flip ? ' feat-row--flip' : ''}`}
      to={projectPath(project)}
      onMouseEnter={() => setActive(true)}
      onMouseLeave={() => setActive(false)}
      onFocus={() => setActive(true)}
      onBlur={() => setActive(false)}
    >
      <div className="feat-media" aria-hidden="true">
        <FeaturedVisual project={project} active={active} />
      </div>
      <div className="feat-text">
        <h3>{project.title}</h3>
        <div className="feat-card">
          <p className="ctx">{project.ctx}</p>
          <TagPills tags={project.tags} />
          <span className="btn feat-cta">
            Read the case study <span aria-hidden="true">→</span>
          </span>
        </div>
      </div>
    </Link>
  );
};

export default function Landing() {
  // Light nav the whole way down: the hero and Featured share one background.
  usePageMode({ initial: false });

  const featured = PROJECTS.filter(p => p.featured);

  const heroRef = usePointerParallax<HTMLElement>();
  const [jumping, setJumping] = useState(false);

  return (
    <main>
      <section className="hero" id="home" ref={heroRef}>
        <div className="wrap">
          <div className="hero-grid">
            <div className="hero-id hero-layer hero-layer--id">
              <h1>Amy<br />Eng</h1>
              <p className="pronouns">(she/her/hers)</p>
              <Icon id="i-star" className="star" />
              <p className="tagline">
                Product Design • UI/UX Design Software Development
              </p>
            </div>

            {/* Floats on its own; a click or tap sends it up for a bigger jump. */}
            <div className="hero-layer hero-layer--photo">
              <button
                type="button"
                className={`hero-jump${jumping ? ' is-jumping' : ''}`}
                onClick={() => setJumping(true)}
                onAnimationEnd={e => {
                  if (e.animationName === 'hero-jump') setJumping(false);
                }}
                aria-label="Make Amy jump"
              >
                <img
                  className="hero-photo"
                  src={getAssetPath(`${HOME}/jump-v2.png`)}
                  alt="Amy mid-jump with arms raised"
                />
              </button>
            </div>

            <div className="hero-bio hero-layer hero-layer--bio">
              <p className="lead">
                Hello, I’m Amy!<br />
                I’m a <strong>designer with a software background</strong>,
                currently studying <strong>Interaction Design and Computer Science</strong>{' '}
                at <strong>Northeastern University</strong>.
              </p>
              <div className="quick">
                <ContactButtons />
                <SocialLinks size="lg" />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* One row per project, alternating sides, on the hero's background. */}
      <section className="featured" id="featured" aria-labelledby="featured-h">
        <div className="wrap">
          <div className="section-head section-head--stacked">
            <h2 id="featured-h">Featured case studies</h2>
          </div>
        </div>

        <div className="feat-rows">
          {featured.map((project, i) => (
            <FeaturedRow key={project.slug} project={project} flip={i % 2 === 1} />
          ))}
        </div>

        <div className="wrap see-all">
          <Link className="btn btn--primary see-all-link" to="/projects">
            See all projects <span aria-hidden="true">→</span>
          </Link>
          <p className="see-all-sub">
            Or browse my <Link to="/creative-lab">Creative Lab</Link> for
            motion, analog, and visual work.
          </p>
        </div>
      </section>
    </main>
  );
}
