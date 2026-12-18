import React from 'react';
import './code-game-casestudy.css';
import ExternalLink from '../page-components/ExternalLink';

/* Helpers shared by the engineering case studies, which use the shared
   CaseStudy layout for everything else. */

export const CODE = '/pictures/portfolio-content_spring2026/03_CODE';

export interface GameLink {
  label: string;
  href: string;
}

/** Outside links (a repo, a live site) as a row of pill buttons. */
export const GameLinks: React.FC<{ links: GameLink[] }> = ({ links }) => (
  <ul className="cg-links">
    {links.map(link => (
      <li key={link.href}>
        <ExternalLink href={link.href} className="btn">
          {link.label}
        </ExternalLink>
      </li>
    ))}
  </ul>
);
