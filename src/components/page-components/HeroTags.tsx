import React from 'react';
import { useLocation } from 'react-router-dom';
import './HeroTags.css';
import { PROJECTS, TAGS } from '../../data/landingProjects';

/** The categories a project is filed under on the Projects page, as outlined
    chips above a case study's title. Reads the tags from the project data so
    the two never drift apart. Without a slug, it finds the project whose link
    matches the current route. */
const HeroTags: React.FC<{ slug?: string }> = ({ slug }) => {
  const { pathname } = useLocation();
  const project = slug
    ? PROJECTS.find(p => p.slug === slug)
    : PROJECTS.find(p => p.to === pathname);
  if (!project || project.tags.length === 0) return null;
  return (
    <ul className="hero-tags" aria-label="Categories">
      {project.tags.map(tag => (
        <li key={tag}>{TAGS[tag]}</li>
      ))}
    </ul>
  );
};

export default HeroTags;
