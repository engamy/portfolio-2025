import React, { useEffect, useRef, useState } from 'react';
import '../mainpages/design-style.css';
import './design-marshalls-casestudy.css';
import { useDarkMode } from '../../contexts/DarkModeContext';
import { usePageMode } from '../../hooks/usePageMode';
import { getAssetPath } from '../../utils/assetUtils';
import ImageLightbox from '../page-components/ImageLightbox';
import {
  APPROVED_ONLY,
  CONTENT_BLOCKS,
  EmailFrame,
  emailCampaigns
} from '../../data/marshallsEmailAssets';
import InstagramPosts from '../page-components/InstagramPosts';
import { useSingleImageLightbox } from '../../hooks/useLightbox';
import SectionTicks, { scrollToId } from '../page-components/SectionTicks';
import ExternalLink from '../page-components/ExternalLink';

/*
 * Marshalls case study, in the layout of the Harbor and Sightline studies: a
 * solid colour hero with an oversized title, a narrow reading column for
 * prose and a wider frame for images. Classes use the mx- prefix because ms-
 * already belongs to the Minesweeper page.
 */

const MARSHALLS = '/pictures/portfolio-content_spring2026/02_DESIGN/01_MARSHALLS';
const TREND = `${MARSHALLS}/02_ECOMM/trending_shop_casestudy`;
const RETAIL = `${MARSHALLS}/01_RETAIL`;
const SITE = `${MARSHALLS}/02_ECOMM/site_assets`;

/* Drives the section ticks on the left edge. The ids match the <section>s. */
const SECTIONS = [
  { id: 'overview', label: 'Overview' },
  // Wraps the brief, explorations and final concept sections, so one tick
  // stays lit across all three.
  { id: 'trend-shop', label: 'Trend Shop' },
  { id: 'email', label: 'Email' },
  { id: 'web-social', label: 'Web and social' },
  { id: 'in-store', label: 'In store' },
  { id: 'takeaways', label: 'Takeaways' }
];

interface Term {
  term: string;
  text: string;
}

const briefTerms: Term[] = [
  {
    term: 'Editorial, with little upkeep',
    text:
      'The page had to feel fresh and on trend while asking as little as possible of the creative team: fewer images to source overall, and fewer to choose for each trend category.'
  },
  {
    term: 'Brand guardrails',
    text:
      'Corporate rules on logo placement, type tracking and promotional badges left very little room for open-ended visual experiments.'
  },
  {
    term: 'Every screen size',
    text:
      'The layout had to keep its momentum on an ultra-wide desktop monitor and on a small phone.'
  }
];

const constraintTerms: Term[] = [
  {
    term: 'Grid',
    text:
      'A modular 12-column grid with fixed gutters: 24px on desktop, 16px on tablet and 12px on mobile, so the rhythm stayed predictable.'
  },
  {
    term: 'Type',
    text:
      'Corporate-approved sans-serif families with locked leading, so the layout held when live text was dropped in.'
  },
  {
    term: 'Visual weight',
    text:
      'Required whitespace ratios, so promotional badges never overpowered the product and lifestyle photography.'
  }
];

const explorations = [
  {
    title: 'A. Full-screen evergreen imagery',
    text: [
      'The most editorial option that still stayed inside the constraints: a full-screen hero built on evergreen photography.',
      "Evergreen images rarely need replacing, which kept the creative team's workload low. The full-screen graphic left no products to browse beneath it, though, and full-bleed imagery sat outside Marshalls' usual brand patterns."
    ],
    image: 'landing-largeimg-anim.gif',
    alt: 'Exploration A: a full-screen layout built on evergreen photography'
  },
  {
    title: 'B. Seasonal image header',
    text: [
      'The most realistic option that still felt creative: an image-led header with seasonal photography, sitting above the product listings.',
      'Seasonal images kept the page current, and the products below the header let shoppers scroll and browse, close to the treasure hunt TJX is known for. The images had to be refreshed every season, though, and the layout could not adapt to fewer than six trend categories.'
    ],
    image: 'header-seasonal-anim.gif',
    alt: 'Exploration B: a seasonal image header above product listings'
  },
  {
    title: 'C. Pattern background',
    text: [
      'The safest option, with the least commitment: a full-screen layout set on an evergreen Marshalls pattern in place of photography.',
      'The pattern never needs updating, so this asked the least of the creative team. It was also the flattest of the three, less in step with the image-led branding across the rest of the site.'
    ],
    image: 'landing-bespoke-anim.gif',
    alt: 'Exploration C: a full-screen layout on a Marshalls pattern'
  }
];

// Each sign as photographed in store, paired with its design file. The page
// shows the resized copies; the lightbox opens the full files, some of which
// run to several megabytes.
// Two columns: opening on the left, closing on the right, before above after.
// `label` names the sign for alt text; `caption` says when it goes up.
const grandOpenings = [
  { label: 'Opening Soon', caption: 'Before opening', photo: ['openingsoon-w600.jpg', 'openingsoon.jpg'], graphic: ['3-w1400.jpg', '3.jpg'] },
  { label: "We're Moving", caption: 'Before closing', photo: ['weremoving-w600.jpg', 'weremoving.jpg'], graphic: ['1-w1400.jpg', '1.jpg'] },
  { label: "We're Open", caption: 'After opening', photo: ['wereopen-w600.jpg', 'wereopen.jpg'], graphic: ['4-w1400.jpg', '4.png'] },
  { label: "We've Moved", caption: 'After closing', photo: ['wemoved-w600.jpg', 'wemoved.jpg'], graphic: ['2-w1400.jpg', '2.jpg'] }
];

const inStoreSignage = [
  {
    label: 'Pin-pad promotional screen',
    photo: ['pinpad_thumbnail-w520.jpg', 'pinpad_thumbnail.jpg'],
    graphic: ['pinpad_lightbox-w600.jpg', 'pinpad_lightbox.jpg']
  },
  {
    label: 'Loss-prevention violator',
    photo: ['violator_thumbnail-w520.jpg', 'violator_thumbnail.jpg'],
    graphic: ['violator_lightbox-w1200.jpg', 'violator_lightbox.jpg']
  }
];

const storeMockups = [
  ['before_manhasset-1.jpeg', 'after_manhasset-1.jpg'],
  ['before_manhasset-2.jpeg', 'after_manhasset-2.jpg'],
  ['before_washingtonHeights-1.jpg', 'after_washingtonHeights-1.jpg'],
  ['before_washingtonHeights-2.png', 'after_washingtonHeights-2.jpg'],
  ['before_washingtonHeights-3.png', 'after_washingtonHeights-3.jpg']
];

/** A numbered list for skimming: each number in an outlined circle, the term
    and its description stacked beside it. */
const NumberedTerms: React.FC<{ terms: Term[] }> = ({ terms }) => (
  <ol className="mx-numbered">
    {terms.map((t, i) => (
      <li key={t.term}>
        <span className="mx-numbered-num" aria-hidden="true">{i + 1}</span>
        <div>
          <p className="mx-numbered-term">{t.term}</p>
          <p className="mx-numbered-text">{t.text}</p>
        </div>
      </li>
    ))}
  </ol>
);

const Terms: React.FC<{ terms: Term[] }> = ({ terms }) => (
  <dl className="mx-terms">
    {terms.map(t => (
      <div key={t.term}>
        <dt>{t.term}</dt>
        <dd>{t.text}</dd>
      </div>
    ))}
  </dl>
);

export default function DesignMarshallsCasestudy() {
  usePageMode({ initial: true });
  const { darkMode, setDarkMode } = useDarkMode();
  const lightbox = useSingleImageLightbox();
  // The email section shows every iteration by default, or only the
  // approved emails as a masonry grid.
  const [emailView, setEmailView] = useState<'all' | 'approved'>('all');
  const progressRef = useRef<HTMLDivElement>(null);

  // One scroll listener for the page mode (which the section ticks follow)
  // and the reading-progress line. The line is written straight to the DOM
  // so scrolling never re-renders.
  useEffect(() => {
    const handleScroll = () => {
      const content = document.querySelector('.mx-content');
      if (content) setDarkMode(content.getBoundingClientRect().top > 0);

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

  // Clickable figure that opens its image in the lightbox, or a larger file
  // when one is given.
  const figure = (path: string, alt: string, caption?: string, full?: string) => (
    <figure className="mx-figure" {...lightbox.trigger(getAssetPath(full ?? path), alt)}>
      <img src={getAssetPath(path)} alt={alt} loading="lazy" decoding="async" />
      {caption && <figcaption>{caption}</figcaption>}
    </figure>
  );

  // One email in a row of options. Sources from the email data are already
  // resolved through getAssetPath. Videos play inline and skip the lightbox.
  const emailFrame = (frame: EmailFrame, alt: string, caption: string, approved = false) =>
    frame.video ? (
      <figure className="mx-figure mx-email">
        <video src={frame.src} autoPlay muted loop playsInline aria-label={alt} />
        {caption && <figcaption>{caption}</figcaption>}
      </figure>
    ) : (
      <figure
        className={`mx-figure mx-email${approved ? ' mx-email--approved' : ''}`}
        {...lightbox.trigger(frame.src, alt)}
      >
        <img src={frame.src} alt={alt} loading="lazy" decoding="async" />
        {caption && <figcaption>{caption}</figcaption>}
      </figure>
    );

  return (
    <main className="design-container mx-casestudy">
      <div className="mx-progress" aria-hidden="true">
        <div ref={progressRef} className="mx-progress-fill" />
      </div>

      <SectionTicks sections={SECTIONS} light={darkMode} />

      {/* ---------- Hero ---------- */}
      <header className="mx-hero">
        <div className="mx-hero-head">
          <h1 className="mx-hero-title">Marshalls</h1>
          <p className="mx-hero-sub">
            Retail design for marshalls.com and 1,200+ stores
          </p>
        </div>

        {/* The proposed Trend Shop header, pulled up over the bottom of the title. */}
        <figure
          className="mx-hero-media"
          {...lightbox.trigger(
            getAssetPath(`${TREND}/hero-live-1-v2.jpg`),
            'The proposed Trend Shop header on marshalls.com'
          )}
        >
          <img
            src={getAssetPath(`${TREND}/hero-live-1-v2.jpg`)}
            alt="The proposed Trend Shop header on marshalls.com"
          />
        </figure>

        <div className="mx-hero-band">
          <dl className="mx-meta">
            <div>
              <dt>Timeline</dt>
              <dd>January to June 2025</dd>
            </div>
            <div>
              <dt>Role</dt>
              <dd>Graphic Design Co-op, Marshalls (The TJX Companies)</dd>
            </div>
            <div>
              <dt>Scope</dt>
              <dd>E-commerce layouts, email, web banners, social, in-store signage</dd>
            </div>
            <div>
              <dt>Tools</dt>
              <dd>Photoshop, Illustrator, InDesign, After Effects</dd>
            </div>
          </dl>

          <div className="mx-hero-outcome">
            <p className="mx-outcome">
              Led concepts for a new Trend Shop on marshalls.com, and designed for
              email, web, social and in-store signage.
            </p>
            <ul className="hero-stats">
              <li>
                <span className="hero-stat-num">12</span>
                <span className="hero-stat-label">Trend Shop directions</span>
              </li>
              <li>
                <span className="hero-stat-num">6M+</span>
                <span className="hero-stat-label">email subscribers</span>
              </li>
              <li>
                <span className="hero-stat-num">1,200+</span>
                <span className="hero-stat-label">stores with my signage</span>
              </li>
              <li>
                <span className="hero-stat-num">1.5M+</span>
                <span className="hero-stat-label">Instagram followers</span>
              </li>
            </ul>
            <a href="#trend-shop" className="mx-skip" onClick={scrollToId('trend-shop')}>
              Skip to the Trend Shop <span aria-hidden="true">→</span>
            </a>
          </div>
        </div>
      </header>

      <div className="mx-content">

        {/* ---------- Overview ---------- */}
        <section id="overview" className="mx-section">
          <div className="mx-col">
            <h2>Overview</h2>
            <p>
              During my graphic design co-op at Marshalls, part of The TJX Companies, I
              explored new layouts for the Trend Shop page on marshalls.com and
              designed campaign assets for email, the website, social and stores.
            </p>
            <p>
              Marshalls has detailed brand guidelines, with rules for type, color,
              logo placement and promotional badges, and most of the templates I
              worked in were already set. The interesting part of the job was finding
              where I had room to try something new, through composition, image
              choice, cropping and motion, so each piece felt fresh and still
              unmistakably Marshalls.
            </p>
            {/* File and class names avoid "logo", which some content blockers
                hide on sight. */}
            <div className="mx-brands">
              <img src={getAssetPath(`${MARSHALLS}/brand-tjx.png`)} alt="The TJX Companies" />
              <img src={getAssetPath(`${MARSHALLS}/brand-marshalls.png`)} alt="Marshalls" />
            </div>
          </div>

          <p className="mx-pull" aria-hidden="true">
            How far can I push this idea while still being Marshalls?
          </p>
        </section>

        <div id="trend-shop" className="mx-trend">
        {/* ---------- The brief ---------- */}
        <section id="brief" className="mx-section">
          <div className="mx-col">
            <h2>The Trend Shop Brief</h2>
            <p>
              The Trend Shop is a curated page on{' '}
              <ExternalLink href="https://www.marshalls.com">marshalls.com</ExternalLink>, a
              site with about 7.8M visits a month, that gathers what is
              trending into categories shoppers can browse. I was asked to explore
              layouts for it, and the brief pulled in three directions at once.
            </p>
            <NumberedTerms terms={briefTerms} />
          </div>

          <div className="mx-frame mx-grid-two">
            {figure(`${TREND}/brief-goals-summary-w1200.jpg`, 'Trend Shop brief: summary of goals', 'The goals from the brief')}
            {figure(`${TREND}/brief-competitive-matrix-w1200.jpg`, 'Trend Shop brief: competitive matrix', 'How competitors present trend shops')}
          </div>

          <div className="mx-col">
            <h3 className="mx-subhead">Constraints</h3>
            <p>Inside the brief, three system rules shaped every comp.</p>
            <Terms terms={constraintTerms} />
          </div>
        </section>

        {/* ---------- Explorations ---------- */}
        <section id="explorations" className="mx-section">
          <div className="mx-col">
            <h2>Three Layout Directions</h2>
            <p>
              Across the project I delivered 7 header and 5 landing-page directions,
              plus a wordmark. These are the three I presented side by side. Each
              offered a different balance between how creative
              and fresh the page felt for shoppers and how much work it would take
              the creative team to keep up.
            </p>
          </div>

          {explorations.map(ex => (
            <div key={ex.title} className="mx-split">
              <div className="mx-split-text">
                <h3 className="mx-subhead">{ex.title}</h3>
                {ex.text.map(t => (
                  <p key={t}>{t}</p>
                ))}
              </div>
              {figure(`${TREND}/${ex.image}`, ex.alt)}
            </div>
          ))}
        </section>

        {/* ---------- Final concept and the live site ---------- */}
        <section id="final-concept" className="mx-section">
          <div className="mx-col">
            <h2>The Proposed Header</h2>
            <p>
              The direction I proposed paired a modular header with category pills
              that send shoppers straight to the strongest trend categories. Because
              it works as a header, product listings sit directly below it, so
              shoppers can keep scrolling into their own treasure hunt.
            </p>
          </div>

          <div className="mx-frame">
            {figure(`${TREND}/hero-live-1-v2.jpg`, 'The proposed Trend Shop header')}
          </div>

          <div className="mx-col">
            <h3 className="mx-subhead">What Launched</h3>
            <p>
              My co-op ended after this first exploration phase. The Trend Shop that
              launched on marshalls.com took a different direction from the options I
              designed, and working through such specific constraints taught me how to
              design inside a tightly defined system.
            </p>
          </div>

          <div className="mx-frame">
            {figure(`${TREND}/where-it-went-live-v2.jpg`, 'The Trend Shop as it launched on marshalls.com', 'The Trend Shop as it launched')}
          </div>
        </section>

        </div>

        {/* ---------- Email ---------- */}
        <section id="email" className="mx-section">
          <div className="mx-col">
            <h2>Designing Within the Email System</h2>
            <p>
              Marshalls' emails are assembled from an existing set of modules:
              headers, product and editorial cards, and call-to-action blocks, each
              with fixed padding and proportions. I designed campaigns inside that
              system for a list of more than 6 million subscribers. For most of them I made several layouts, from close to the
              template to more experimental, and one was approved to send.
            </p>
          </div>

          <div className="mx-email-view" role="group" aria-label="Show emails">
            <button
              type="button"
              className="chip"
              aria-pressed={emailView === 'all'}
              onClick={() => setEmailView('all')}
            >
              All iterations
            </button>
            <button
              type="button"
              className="chip"
              aria-pressed={emailView === 'approved'}
              onClick={() => setEmailView('approved')}
            >
              Approved only
            </button>
          </div>

          {emailView === 'all' ? (
            <>
              <div className="mx-frame mx-email-rows">
                {emailCampaigns.map(c => (
                  <div key={c.name} className="mx-email-row">
                    <h3 className="mx-email-name">{c.name}</h3>
                    <div className="mx-email-strip">
                      {c.options.map((frame, i) =>
                        emailFrame(frame, `${c.name} email, option ${i + 1}`, `Option ${i + 1}`)
                      )}
                      {emailFrame(c.approved, `${c.name} email, approved`, 'Approved', true)}
                    </div>
                  </div>
                ))}
              </div>

              <div className="mx-col">
                <h3 className="mx-subhead mx-subhead--center">More Approved Emails</h3>
              </div>
              <div className="mx-frame mx-email-strip">
                {APPROVED_ONLY.map((frame, i) => (
                  <React.Fragment key={frame.src}>
                    {/* All approved, so no outline or caption to set them apart. */}
                    {emailFrame(frame, `Approved Marshalls email ${i + 1}`, '')}
                  </React.Fragment>
                ))}
              </div>
            </>
          ) : (
            // Every approved email, in the masonry layout the section used
            // before the iterations were laid out.
            <div className="mx-frame mx-email-masonry">
              {[...emailCampaigns.map(c => c.approved), ...APPROVED_ONLY].map((frame, i) => (
                <React.Fragment key={frame.src}>
                  {emailFrame(frame, `Approved Marshalls email ${i + 1}`, '')}
                </React.Fragment>
              ))}
            </div>
          )}

          <div className="mx-col">
            <h3 className="mx-subhead mx-subhead--center">Content Blocks</h3>
          </div>
          <div className="mx-frame mx-blocks">
            {CONTENT_BLOCKS.map((src, i) => (
              <figure
                key={src}
                className="mx-figure"
                {...lightbox.trigger(src, `Marshalls content block ${i + 1}`)}
              >
                <img src={src} alt={`Marshalls content block ${i + 1}`} loading="lazy" decoding="async" />
              </figure>
            ))}
          </div>
        </section>

        {/* ---------- Web and social ---------- */}
        <section id="web-social" className="mx-section">
          <div className="mx-col">
            <h2>Web Banners and Social</h2>
            <p>
              For Summerween I designed the marshalls.com banner in desktop and
              mobile versions, cropping the studio photos so the subject of each read
              clearly at its size.
            </p>
          </div>

          {/* Desktop and mobile at the same height, side by side. */}
          <div className="mx-frame mx-banners">
            {figure(
              `${SITE}/sitebanner_desktop_live-w2000.jpg`,
              'Summerween banner live on marshalls.com, desktop',
              'Desktop',
              `${SITE}/sitebanner_desktop.jpg`
            )}
            {figure(
              `${SITE}/sitebanner_mobile_live-w560.jpg`,
              'Summerween banner live on marshalls.com, mobile',
              'Mobile',
              `${SITE}/sitebanner_mobile.jpg`
            )}
          </div>

          <div className="mx-col">
            <p>
              I also made posts for Marshalls' Instagram, with more than 1.5 million
              followers, on topics that were trending at the time.
            </p>
          </div>

          <div className="mx-frame mx-embed">
            <InstagramPosts />
          </div>
        </section>

        {/* ---------- In store ---------- */}
        <section id="in-store" className="mx-section">
          <div className="mx-col">
            <h2>Carrying Campaigns Into Stores</h2>
            <p>
              I used studio photography to design signage for more than 1,200 stores,
              including bilingual English and Spanish signs. Shoppers had to
              understand each one instantly, within Marshalls' brand guidelines.
            </p>
            <h3 className="mx-subhead mx-subhead--center">Grand Openings</h3>
          </div>

          <div className="mx-frame mx-grid-two mx-pairs">
            {grandOpenings.map(s => (
              <div key={s.label}>
                <div className="mx-pair mx-pair--poster">
                  {figure(`${RETAIL}/springGO/${s.photo[0]}`, `${s.label} sign in store`, undefined, `${RETAIL}/springGO/${s.photo[1]}`)}
                  {figure(`${RETAIL}/springGO/${s.graphic[0]}`, `${s.label} sign design`, undefined, `${RETAIL}/springGO/${s.graphic[1]}`)}
                </div>
                <p className="mx-caption">{s.caption}</p>
              </div>
            ))}
          </div>

          <div className="mx-col">
            <h3 className="mx-subhead mx-subhead--center">In-Store Signage</h3>
          </div>

          <div className="mx-frame mx-grid-two mx-pairs">
            {inStoreSignage.map(s => (
              <div key={s.label}>
                <div className="mx-pair mx-pair--signage">
                  {figure(`${RETAIL}/signage/${s.photo[0]}`, `${s.label} in store`, undefined, `${RETAIL}/signage/${s.photo[1]}`)}
                  {figure(`${RETAIL}/signage/${s.graphic[0]}`, `${s.label} design`, undefined, `${RETAIL}/signage/${s.graphic[1]}`)}
                </div>
                <p className="mx-caption">{s.label}</p>
              </div>
            ))}
          </div>

          <div className="mx-col">
            <h3 className="mx-subhead mx-subhead--center">Store Design Mockups</h3>
          </div>

          <div className="mx-frame">
            <div className="mx-mockup-labels" aria-hidden="true">
              <span>Before</span>
              <span>After</span>
            </div>
            {storeMockups.map(([before, after]) => (
              <div key={before} className="mx-grid-two mx-mockup-row">
                {figure(`${RETAIL}/storedesign_mockups/${before}`, 'Store design mockup, before')}
                {figure(`${RETAIL}/storedesign_mockups/${after}`, 'Store design mockup, after')}
              </div>
            ))}
          </div>
        </section>

        {/* ---------- Takeaways ---------- */}
        <section id="takeaways" className="mx-section">
          <div className="mx-col">
            <h2>Takeaways</h2>
            <p>
              Marshalls' type, color and badge rules were fixed, so my ideas had to
              come through in composition, image choice, cropping and motion. Working
              that way made me more deliberate about every decision I did control.
            </p>
            <p>
              Bringing several layouts to each email campaign, and seeing which ones
              were approved, taught me where Marshalls had room to move and how to
              use that room.
            </p>
            <p>
              Good e-commerce design balances the fun of discovery with how easily
              someone can buy. The Trend Shop explorations were an exercise in holding
              both at once.
            </p>
          </div>

          <p className="mx-pull" aria-hidden="true">
            I stopped testing how far I could push the brand and started building
            my ideas from it.
          </p>
        </section>
      </div>

      <ImageLightbox
        isOpen={lightbox.isOpen}
        currentImage={lightbox.currentImage}
        onClose={lightbox.close}
      />
    </main>
  );
}
