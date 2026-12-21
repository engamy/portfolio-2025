import React, { createContext, ReactNode, useContext, useEffect, useRef } from 'react';
import './CaseStudy.css';
import '../mainpages/design-style.css';
import { useDarkMode } from '../../contexts/DarkModeContext';
import { usePageMode } from '../../hooks/usePageMode';
import { useSingleImageLightbox } from '../../hooks/useLightbox';
import { getAssetPath } from '../../utils/assetUtils';
import HeroTags from './HeroTags';
import ImageLightbox from './ImageLightbox';
import SectionTicks, { scrollToId, TickSection } from './SectionTicks';

/*
 * The shared case study layout, taken from the featured studies (Sightline,
 * Harbor, Marshalls): a solid colour hero with an oversized title, a meta
 * band with the outcome, then a cream page with a narrow reading column for
 * prose and a wider frame for images. Each study passes its own colours.
 *
 * Paths given to the components below are local /pictures/... paths; they
 * go through getAssetPath here, so a page never wraps them itself.
 */

export interface CaseStudyTheme {
  /** Headings, the progress line, the section ticks and the skip link text. */
  accent: string;
  /** Hero background. */
  hero: string;
  /** The hero title and outcome line, on the hero background. */
  tint: string;
  /** Text on the hero. Defaults to near white. */
  heroText?: string;
  /** Terms in a Terms list. Defaults to the accent. */
  deep?: string;
  /** Pull quote panel. Defaults to a warm grey. */
  panel?: string;
}

export interface MetaItem {
  label: string;
  value: ReactNode;
}

interface CaseStudyProps {
  /** Distinguishes the page in CSS: added as a class on <main>. */
  className?: string;
  theme: CaseStudyTheme;
  sections: TickSection[];
  title: ReactNode;
  /** The short descriptor above the title. Optional. */
  subtitle?: ReactNode;
  /** Pulled up over the bottom of the title. Use HeroImage for a picture. */
  heroMedia?: ReactNode;
  meta: MetaItem[];
  /** The large italic line in the band. */
  /** The large line beside the meta. Omit it, with no impact or skip, and
      the meta runs across the band on its own. */
  outcome?: ReactNode;
  /** The paragraph under it. */
  impact?: ReactNode;
  /** A pill link that jumps to a section further down. */
  skip?: { id: string; label: string };
  children: ReactNode;
}

type Trigger = ReturnType<typeof useSingleImageLightbox>['trigger'];
const LightboxContext = createContext<Trigger | null>(null);

export default function CaseStudy({
  className,
  theme,
  sections,
  title,
  subtitle,
  heroMedia,
  meta,
  outcome,
  impact,
  skip,
  children
}: CaseStudyProps) {
  usePageMode({ initial: true });
  const { darkMode, setDarkMode } = useDarkMode();
  const lightbox = useSingleImageLightbox();
  const progressRef = useRef<HTMLDivElement>(null);
  const contentRef = useRef<HTMLDivElement>(null);

  // One scroll listener for the page mode (which the section ticks follow)
  // and the reading-progress line, written straight to the DOM so scrolling
  // never re-renders.
  useEffect(() => {
    const handleScroll = () => {
      if (contentRef.current) {
        setDarkMode(contentRef.current.getBoundingClientRect().top > 0);
      }
      const doc = document.documentElement;
      const max = doc.scrollHeight - window.innerHeight;
      const ratio = max > 0 ? Math.min(window.scrollY / max, 1) : 0;
      if (progressRef.current) {
        progressRef.current.style.transform = `scaleX(${ratio})`;
      }
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    window.addEventListener('resize', handleScroll);
    handleScroll();
    return () => {
      window.removeEventListener('scroll', handleScroll);
      window.removeEventListener('resize', handleScroll);
    };
  }, [setDarkMode]);

  const style = {
    '--cs-accent': theme.accent,
    '--cs-hero': theme.hero,
    '--cs-tint': theme.tint,
    '--cs-hero-text': theme.heroText ?? '#f7f6f2',
    '--cs-deep': theme.deep ?? theme.accent,
    '--cs-panel': theme.panel ?? '#e7e3d9',
    '--ticks-color': theme.accent
  } as React.CSSProperties;

  return (
    <main className={`design-container cs${className ? ` ${className}` : ''}`} style={style}>
      <div className="cs-progress" aria-hidden="true">
        <div ref={progressRef} className="cs-progress-fill" />
      </div>

      <SectionTicks sections={sections} light={darkMode} />

      <LightboxContext.Provider value={lightbox.trigger}>
        <header className="cs-hero">
          <div className="cs-hero-head">
            <h1 className="cs-hero-title">{title}</h1>
            {/* Above the title (order -1), then the subtitle. */}
            <HeroTags />
            {subtitle && <p className="cs-hero-sub">{subtitle}</p>}
          </div>

          {heroMedia && <div className="cs-hero-media">{heroMedia}</div>}

          <div className={`cs-hero-band${impact || skip ? '' : ' cs-hero-band--meta'}`}>
            {/* A headline with nothing beside it centres over the meta. */}
            {outcome && !impact && !skip && <p className="cs-outcome cs-outcome--center">{outcome}</p>}
            <dl className="cs-meta">
              {meta.map(m => (
                <div key={m.label}>
                  <dt>{m.label}</dt>
                  <dd>{m.value}</dd>
                </div>
              ))}
            </dl>

            {(impact || skip) && (
              <div className="cs-hero-outcome">
                {outcome && <p className="cs-outcome">{outcome}</p>}
                {impact && <p className="cs-impact">{impact}</p>}
                {skip && (
                  <a href={`#${skip.id}`} className="cs-skip" onClick={scrollToId(skip.id)}>
                    {skip.label} <span aria-hidden="true">↓</span>
                  </a>
                )}
              </div>
            )}
          </div>
        </header>

        <div className="cs-content" ref={contentRef}>
          {children}
        </div>
      </LightboxContext.Provider>

      <ImageLightbox
        isOpen={lightbox.isOpen}
        currentImage={lightbox.currentImage}
        onClose={lightbox.close}
      />
    </main>
  );
}

/* ---------- Building blocks ---------- */

/** A tick-tracked section. Its id must match an entry in `sections`. */
export const Section: React.FC<{ id: string; className?: string; children: ReactNode }> = ({
  id,
  className,
  children
}) => (
  <section id={id} className={`cs-section${className ? ` ${className}` : ''}`}>
    {children}
  </section>
);

/** The narrow reading column for headings and prose. */
export const Col: React.FC<{ className?: string; children: ReactNode }> = ({ className, children }) => (
  <div className={`cs-col${className ? ` ${className}` : ''}`}>{children}</div>
);

/** The wider frame for images, boards and embeds. `cols` lays children in a grid. */
export const Frame: React.FC<{ cols?: 2 | 3; className?: string; children: ReactNode }> = ({
  cols,
  className,
  children
}) => (
  <div
    className={['cs-frame', cols ? `cs-grid cs-grid-${cols}` : '', className ?? '']
      .filter(Boolean)
      .join(' ')}
  >
    {children}
  </div>
);

/** Prose that wraps around a figure on one side, then runs full width
    below it. Set `flip` to put the figure on the left. */
export const Split: React.FC<{ text: ReactNode; flip?: boolean; children: ReactNode }> = ({
  text,
  flip,
  children
}) => (
  <div className={`cs-split${flip ? ' cs-split--flip' : ''}`}>
    <div className="cs-split-media">{children}</div>
    <div className="cs-split-text">{text}</div>
  </div>
);

export interface Term {
  term: ReactNode;
  text: ReactNode;
}

/** Term and description pairs, the term in the display face. */
export const Terms: React.FC<{ terms: Term[] }> = ({ terms }) => (
  <dl className="cs-terms">
    {terms.map((t, i) => (
      <div key={i}>
        <dt>{t.term}</dt>
        <dd>{t.text}</dd>
      </div>
    ))}
  </dl>
);

/** A large italic line on a panel, between sections of prose. */
export const Pull: React.FC<{ children: ReactNode }> = ({ children }) => (
  <p className="cs-pull" aria-hidden="true">
    {children}
  </p>
);

/** A row of short labelled values, such as skills or a tech stack. */
export const Chips: React.FC<{ items: string[] }> = ({ items }) => (
  <ul className="cs-chips">
    {items.map(item => (
      <li key={item}>{item}</li>
    ))}
  </ul>
);

interface FigureProps {
  /** Local /pictures/... path. */
  src: string;
  alt: string;
  caption?: ReactNode;
  /** A larger file for the lightbox. Defaults to src. */
  full?: string;
  /** Leave out of the lightbox (for GIFs, logos and the like). */
  still?: boolean;
  className?: string;
}

/** An image that opens in the page's lightbox. */
export const Figure: React.FC<FigureProps> = ({ src, alt, caption, full, still, className }) => {
  const trigger = useContext(LightboxContext);
  const props = !still && trigger ? trigger(getAssetPath(full ?? src), alt) : {};
  return (
    <figure className={`cs-figure${still ? ' cs-figure--still' : ''}${className ? ` ${className}` : ''}`} {...props}>
      <img src={getAssetPath(src)} alt={alt} loading="lazy" decoding="async" />
      {caption && <figcaption>{caption}</figcaption>}
    </figure>
  );
};

/** A video in the same frame as a Figure. Plays muted and loops. */
export const Video: React.FC<{ src: string; label: string; caption?: ReactNode; poster?: string }> = ({
  src,
  label,
  caption,
  poster
}) => (
  <figure className="cs-figure cs-figure--still">
    <video
      src={getAssetPath(src)}
      poster={poster ? getAssetPath(poster) : undefined}
      aria-label={label}
      autoPlay
      muted
      loop
      playsInline
    />
    {caption && <figcaption>{caption}</figcaption>}
  </figure>
);

/** The hero picture, pulled up over the title. */
export const HeroImage: React.FC<{ src: string; alt: string; full?: string }> = ({ src, alt, full }) => (
  <Figure src={src} alt={alt} full={full} className="cs-hero-figure" />
);
