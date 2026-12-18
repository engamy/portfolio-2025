import React, { useEffect, useState } from 'react';
import './SectionTicks.css';

export interface TickSection {
  id: string;
  label: string;
}

/** Index of the section crossing the middle of the viewport. */
const useActiveSection = (ids: string[]) => {
  const [active, setActive] = useState(0);
  const key = ids.join('|');
  useEffect(() => {
    const list = key.split('|');
    const observer = new IntersectionObserver(
      entries => {
        entries.forEach(entry => {
          if (entry.isIntersecting) {
            const i = list.indexOf(entry.target.id);
            if (i >= 0) setActive(i);
          }
        });
      },
      { rootMargin: '-45% 0px -50% 0px' }
    );
    list.forEach(id => {
      const el = document.getElementById(id);
      if (el) observer.observe(el);
    });
    return () => observer.disconnect();
  }, [key]);
  return active;
};

/** Smooth-scrolls to a section in place of a hash jump. */
export const scrollToId = (id: string) => (e: React.MouseEvent) => {
  const el = document.getElementById(id);
  if (!el) return;
  e.preventDefault();
  el.scrollIntoView({ behavior: 'smooth', block: 'start' });
  window.history.replaceState(null, '', `#${id}`);
};

interface SectionTicksProps {
  sections: TickSection[];
  /** Light ticks for a dark background. */
  light?: boolean;
}

/**
 * A short tick per section, fixed to the left edge, with the current section
 * darker. The label appears on hover or keyboard focus. Hidden below 1152px,
 * where there is no margin for it.
 */
const SectionTicks: React.FC<SectionTicksProps> = ({ sections, light }) => {
  const active = useActiveSection(sections.map(s => s.id));

  return (
    <nav className={`ticks${light ? ' ticks--light' : ''}`} aria-label="Sections">
      <ol>
        {sections.map((s, i) => (
          <li key={s.id}>
            <a
              href={`#${s.id}`}
              className={i === active ? 'is-active' : undefined}
              aria-current={i === active ? 'true' : undefined}
              onClick={scrollToId(s.id)}
            >
              <span className="tick" aria-hidden="true" />
              <span className="tick-label">{s.label}</span>
            </a>
          </li>
        ))}
      </ol>
    </nav>
  );
};

export default SectionTicks;
