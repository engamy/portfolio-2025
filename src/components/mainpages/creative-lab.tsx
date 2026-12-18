import React, { useEffect, useMemo } from 'react';
import { useLocation } from 'react-router-dom';
import './creative-lab.css';
import { usePageMode } from '../../hooks/usePageMode';
import MasonryGrid from '../page-components/MasonryGrid';
import SectionTicks from '../page-components/SectionTicks';
import { uncategorizedArt } from '../../data/artAssorted';
import { extraordinaryArt, motionVideos } from '../../data/artCollections';
import { shuffle } from '../../utils/shuffle';

/* The ids are also the hashes the old collection routes redirect to. */
const SECTIONS = [
  { id: 'extraordinary-portfolio', label: '(Extra)ordinary Portfolio' },
  { id: 'visual-explorations', label: 'Art & Graphic Design' },
  { id: 'motion-animation', label: 'Motion & Animation' }
];

/**
 * Creative Lab and fine art on one scrolling page. The three collections used
 * to be separate pages; their routes now redirect to the sections here.
 */
export default function CreativeLab() {
  usePageMode({ initial: true });
  const location = useLocation();

  // Shuffled once per visit rather than on every render, so the order holds
  // steady while the lightbox steps through it.
  const explorations = useMemo(() => shuffle(uncategorizedArt), []);

  // Arriving at /creative-lab#section. The grids above load their images
  // after this runs and keep pushing the section down, so hold it in place
  // while the page grows, for up to four seconds, and let go the moment the
  // visitor scrolls on their own.
  useEffect(() => {
    const id = location.hash.slice(1);
    const target = id ? document.getElementById(id) : null;
    if (!target) return;

    const align = () => {
      const top = target.getBoundingClientRect().top + window.scrollY - 64;
      window.scrollTo({ top, behavior: 'auto' });
    };
    const observer = new ResizeObserver(align);
    const stop = () => {
      observer.disconnect();
      window.clearTimeout(timer);
      ['wheel', 'touchstart', 'keydown', 'pointerdown'].forEach(type =>
        window.removeEventListener(type, stop)
      );
    };
    const timer = window.setTimeout(stop, 4000);
    ['wheel', 'touchstart', 'keydown', 'pointerdown'].forEach(type =>
      window.addEventListener(type, stop, { passive: true })
    );
    observer.observe(document.body);
    align();
    return stop;
  }, [location.hash]);

  return (
    <main className="cl-page">
      <SectionTicks sections={SECTIONS} light />

      <header className="cl-head">
        <h1>Creative Lab</h1>
        <p className="cl-sub">Analog explorations, motion graphics, and visual design.</p>
      </header>

      <section id="extraordinary-portfolio" className="cl-section">
        <div className="cl-intro">
          <div>
            <h2>(Extra)ordinary Portfolio</h2>
            <p className="cl-meta">AP Art &amp; Design 5 · 2022 to 2023 · mixed media, collage, ink</p>
          </div>
          <div className="cl-writing">
            <p>
              The theme of this portfolio is the collapsing of boundaries between the ordinary and
              extraordinary found in everything around us.
            </p>
            <p>
              While the norms are used as standards for order, goodness, and positivity, their antonyms
              are grounded with disorder, evil, and negativity. This portfolio aims to unsettle the
              arbitrary concepts of these qualities and show the beauty of their coexistence in the
              things, emotions, and ideas around us. Ultimately, I hope to return the visibility and
              justice to those traditionally suppressed, marginalized elements.
            </p>
          </div>
        </div>
        <MasonryGrid images={extraordinaryArt} showTitles />
      </section>

      <section id="visual-explorations" className="cl-section">
        <div className="cl-intro cl-intro--center">
          <div>
            <h2>Art &amp; Graphic Design</h2>
            <p className="cl-meta">Experimental art, printmaking, physical crafts</p>
          </div>
        </div>
        <MasonryGrid images={explorations} />
      </section>

      <section id="motion-animation" className="cl-section">
        <div className="cl-intro cl-intro--center">
          <div>
            <h2>Motion &amp; Animation</h2>
            <p className="cl-meta">Video, motion media, dynamic graphics</p>
          </div>
        </div>
        <ul className="cl-videos">
          {motionVideos.map(video => (
            <li key={video.id}>
              <a href={video.youtubeUrl} target="_blank" rel="noopener noreferrer">
                <span className="cl-video-thumb">
                  <img src={video.thumbnail} alt="" loading="lazy" />
                </span>
                <span className="cl-video-title">{video.title}</span>
                <span className="cl-video-meta">
                  {video.description} · {video.year}
                  <span className="visually-hidden"> (opens YouTube in a new tab)</span>
                </span>
              </a>
            </li>
          ))}
        </ul>
      </section>
    </main>
  );
}
