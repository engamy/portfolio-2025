import React from 'react';
import { Link } from 'react-router-dom';
import './SeeAllProjects.css';

/** The way back to the full list, closing every project page. Rendered by
    App.tsx above the footer, so the pages themselves need nothing. */
const SeeAllProjects: React.FC = () => (
  <div className="see-all-projects">
    <Link className="btn btn--primary" to="/projects">
      See all projects <span aria-hidden="true">→</span>
    </Link>
  </div>
);

export default SeeAllProjects;
