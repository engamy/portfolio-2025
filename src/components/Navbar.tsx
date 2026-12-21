import React, { useCallback, useEffect, useRef, useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import './navbar-style.css';
import SectionLink from './page-components/SectionLink';
import SocialLinks from './page-components/SocialLinks';
import { SectionId } from '../utils/sectionScroll';
import { PROJECTS, projectPath } from '../data/landingProjects';
import useNavBackground from '../hooks/useNavBackground';

interface NavbarProps {
  /** For a page whose backdrop is an image: whether the part under the bar
      is dark. Leave it out to sample the page's colour. */
  imageDark?: boolean;
}

/** Landing sections with a nav link. /#featured still scrolls when linked
 * to directly, but has no entry of its own. */
const NAV_SECTIONS: { id: SectionId; label: string }[] = [
  { id: 'home', label: 'Home' }
];

/** The project listing and every project page, so the Projects tab
    stays current while reading a case study. */
const PROJECT_PATHS = new Set(['/projects', ...PROJECTS.map(projectPath)]);

const isCurrent = (to: string, pathname: string) =>
  to === '/projects' ? PROJECT_PATHS.has(pathname) : pathname === to;

/** Routed pages that sit after the landing sections in the nav. */
const PAGE_LINKS = [
  { to: '/projects', label: 'Projects' },
  { to: '/creative-lab', label: 'Creative Lab' },
  { to: '/about', label: 'About' }
];

const Navbar: React.FC<NavbarProps> = ({ imageDark }) => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const location = useLocation();

  // The bar takes the colour of whatever sits beneath it. The colours live
  // on the document element so the safe-area strip above can match.
  useNavBackground(imageDark);

  const closeMenu = useCallback(() => setIsMenuOpen(false), []);

  // Close on Escape, on a click outside the header, and when the viewport
  // grows past the breakpoint where the menu button disappears.
  useEffect(() => {
    if (!isMenuOpen) return;

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        closeMenu();
        document.getElementById('menu-btn')?.focus();
      }
    };
    const onClick = (event: MouseEvent) => {
      const header = document.querySelector('.site');
      if (header && !header.contains(event.target as Node)) closeMenu();
    };
    const onResize = () => {
      if (window.innerWidth > 760) closeMenu();
    };

    document.addEventListener('keydown', onKeyDown);
    document.addEventListener('click', onClick);
    window.addEventListener('resize', onResize);
    return () => {
      document.removeEventListener('keydown', onKeyDown);
      document.removeEventListener('click', onClick);
      window.removeEventListener('resize', onResize);
    };
  }, [isMenuOpen, closeMenu]);

  // Any route change closes the menu.
  useEffect(() => {
    closeMenu();
  }, [location.pathname, location.hash, closeMenu]);

  const navItems = (
    <>
      {NAV_SECTIONS.map(({ id, label }) => (
        <li key={id}>
          <SectionLink
            id={id}
            onNavigate={closeMenu}
            current={id === 'home' && location.pathname === '/'}
          >
            {label}
          </SectionLink>
        </li>
      ))}
      {PAGE_LINKS.map(link => (
        <li key={link.to}>
          <Link
            to={link.to}
            aria-current={isCurrent(link.to, location.pathname) ? 'page' : undefined}
            onClick={closeMenu}
          >
            {link.label}
          </Link>
        </li>
      ))}
    </>
  );

  // Publish the header's real height as --nav-h, for anything that sticks
  // below it (the Projects filter bar). Measured, because the row's height
  // depends on which controls show at each width.
  const headerRef = useRef<HTMLElement>(null);
  useEffect(() => {
    const header = headerRef.current;
    if (!header) return;
    const root = document.documentElement;
    const publish = () => root.style.setProperty('--nav-h', `${header.offsetHeight}px`);
    publish();
    const observer = new ResizeObserver(publish);
    observer.observe(header);
    return () => observer.disconnect();
  }, []);

  return (
    <header className="site" ref={headerRef}>
      <div className="site-inner">
        <Link className="brand" to="/" onClick={closeMenu}>
          Amy Eng
        </Link>

        <nav className="nav-desktop" aria-label="Main">
          <ul className="nav">{navItems}</ul>
        </nav>

        <div className="site-right">
          <SocialLinks size="sm" />
        </div>

        <button
          type="button"
          className="menu-btn"
          id="menu-btn"
          aria-expanded={isMenuOpen}
          aria-controls="mobile-menu"
          aria-label={isMenuOpen ? 'Close menu' : 'Open menu'}
          onClick={() => setIsMenuOpen(open => !open)}
        >
          <svg className="i-open" viewBox="0 0 24 24" aria-hidden="true">
            <path d="M3 6h18M3 12h18M3 18h18" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
          </svg>
          <svg className="i-close" viewBox="0 0 24 24" aria-hidden="true">
            <path d="M5 5l14 14M19 5L5 19" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
          </svg>
        </button>
      </div>

      <div className="mobile-menu" id="mobile-menu" hidden={!isMenuOpen}>
        <nav aria-label="Menu">
          <ul className="menu-list">{navItems}</ul>
        </nav>
        <SocialLinks size="md" onNavigate={closeMenu} />
      </div>
    </header>
  );
};

export default Navbar;
