import React, { useEffect, useRef } from 'react';
import '../mainpages/design-style.css';
import './design-marshalls-casestudy.css';
import { useDarkMode } from '../../contexts/DarkModeContext';
import { usePageMode } from '../../hooks/usePageMode';
import { getAssetPath } from '../../utils/assetUtils';
import ImageLightbox from '../page-components/ImageLightbox';
import EmailAssetsGrid from '../page-components/EmailAssetsGrid';
import WebsiteAssetsGrid from '../page-components/WebsiteAssetsGrid';
import InstagramPosts from '../page-components/InstagramPosts';
import { useSingleImageLightbox } from '../../hooks/useLightbox';
import SectionTicks, { scrollToId } from '../page-components/SectionTicks';

/*
 * Marshalls case study, in the layout of the Harbor and Sightline studies: a
 * solid colour hero with an oversized title, a narrow reading column for
 * prose and a wider frame for images. Classes use the mx- prefix because ms-
 * already belongs to the Minesweeper page.
 */

const MARSHALLS = '/pictures/portfolio-content_spring2026/02_DESIGN/01_MARSHALLS';
const TREND = `${MARSHALLS}/02_ECOMM/trending_shop_casestudy`;
const RETAIL = `${MARSHALLS}/01_RETAIL`;

/* Drives the section ticks on the left edge. The ids match the <section>s. */
const SECTIONS = [
  { id: 'overview', label: 'Overview' },
  { id: 'brief', label: 'The Trend Shop brief' },
  { id: 'explorations', label: 'Layout explorations' },
  { id: 'final-concept', label: 'Final concept' },
  { id: 'email', label: 'Email system' },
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
      'A full-screen hero built on evergreen photography.',
      "Evergreen images rarely need replacing, which kept the creative team's workload low. The full-screen graphic left no products to browse beneath it, though, and full-bleed imagery sat outside Marshalls' usual brand patterns."
    ],
    image: 'landing-largeimg-anim.gif',
    alt: 'Exploration A: a full-screen layout built on evergreen photography'
  },
  {
    title: 'B. Seasonal image header',
    text: [
      'An image-led header with seasonal photography, sitting above the product listings.',
      'Seasonal images kept the page current, and the products below the header let shoppers scroll and browse, close to the treasure hunt TJX is known for. The images had to be refreshed every season, though, and the layout could not adapt to fewer than six trend categories.'
    ],
    image: 'header-seasonal-anim.gif',
    alt: 'Exploration B: a seasonal image header above product listings'
  },
  {
    title: 'C. Pattern background',
    text: [
      'A full-screen layout set on an evergreen Marshalls pattern in place of photography.',
      'The pattern never needs updating, so this asked the least of the creative team. It was also the flattest of the three, out of step with the image-led branding across the rest of the site.'
    ],
    image: 'landing-bespoke-anim.gif',
    alt: 'Exploration C: a full-screen layout on a Marshalls pattern'
  }
];

const emailTerms: Term[] = [
  {
    term: 'Header modules',
    text: 'Flexible mastheads that take a changing promo banner without disturbing the brand lockup.'
  },
  {
    term: 'Body cards',
    text:
      'Product and editorial blocks with standard padding and consistent image-to-text proportions.'
  },
  {
    term: 'CTA blocks',
    text: 'High-contrast buttons with fixed bounding boxes, so a copy change never breaks them.'
  }
];

// Each sign as photographed in store, paired with its design file. The page
// shows the resized copies; the lightbox opens the full files, some of which
// run to several megabytes.
const grandOpenings = [
  { label: 'Opening Soon', photo: ['openingsoon-w600.jpg', 'openingsoon.jpg'], graphic: ['3-w1400.jpg', '3.jpg'] },
  { label: "We're Moving", photo: ['weremoving-w600.jpg', 'weremoving.jpg'], graphic: ['1-w1400.jpg', '1.jpg'] },
  { label: "We've Moved", photo: ['wemoved-w600.jpg', 'wemoved.jpg'], graphic: ['2-w1400.jpg', '2.jpg'] },
  { label: "We're Open", photo: ['wereopen-w600.jpg', 'wereopen.jpg'], graphic: ['4-w1400.jpg', '4.png'] }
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
            Designing exploratory web layouts and brand systems at scale
          </p>
        </div>

        {/* The proposed Trend Shop header, pulled up over the bottom of the title. */}
        <figure
          className="mx-hero-media"
          {...lightbox.trigger(
            getAssetPath(`${TREND}/hero-live-1-w2096.jpg`),
            'The proposed Trend Shop header on marshalls.com'
          )}
        >
          <img
            src={getAssetPath(`${TREND}/hero-live-1-w2096.jpg`)}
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
              <dd>E-commerce layouts, modular email and web components, in-store campaigns</dd>
            </div>
            <div>
              <dt>Tools</dt>
              <dd>Photoshop, Illustrator, InDesign, After Effects</dd>
            </div>
          </dl>

          <div className="mx-hero-outcome">
            <p className="mx-outcome">
              Explored layouts for the Trend Shop on marshalls.com and built modular
              templates for email, web and in-store campaigns.
            </p>
            <p className="mx-impact">
              I designed three layout directions for the Trend Shop inside Marshalls'
              brand guidelines, then worked on reusable email, banner and signage
              layouts that carried one campaign from a shopper's inbox to the store
              wall.
            </p>
            <a href="#brief" className="mx-skip" onClick={scrollToId('brief')}>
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
              Marshalls runs on consistency. One brand has to hold across millions of
              shoppers, on the website, in email, on Instagram and on the walls of
              every store, while the browsing still feels fresh enough to explore.
            </p>
            <p>
              During my graphic design co-op at Marshalls, part of The TJX Companies, I
              worked on the layout systems that decide how shoppers meet campaign
              content online and in store. Everything I made sat inside Marshalls'
              brand guidelines, so most of my time went to modular grids, type
              hierarchy and responsive scaling: the structure that lets a small
              creative team turn out a large volume of assets that still read as one
              brand.
            </p>
            {/* File and class names avoid "logo", which some content blockers
                hide on sight. */}
            <div className="mx-brands">
              <img src={getAssetPath(`${MARSHALLS}/brand-tjx.png`)} alt="The TJX Companies" />
              <img src={getAssetPath(`${MARSHALLS}/brand-marshalls.png`)} alt="Marshalls" />
            </div>
          </div>

          <p className="mx-pull" aria-hidden="true">
            One brand has to hold on a phone, in an inbox and on a store wall.
          </p>
        </section>

        {/* ---------- The brief ---------- */}
        <section id="brief" className="mx-section">
          <div className="mx-col">
            <h2>The Trend Shop Brief</h2>
            <p>
              The Trend Shop is a curated page on marshalls.com that gathers what is
              trending into categories shoppers can browse. I was asked to explore
              layouts for it, and the brief pulled in three directions at once.
            </p>
            <Terms terms={briefTerms} />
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
              To find out what would scale, I built and compared three layout
              directions as Photoshop comps. Each one trades the creative team's
              upkeep against how much the page gives shoppers to browse.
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
            {figure(`${TREND}/hero-live-1-w2096.jpg`, 'The proposed Trend Shop header')}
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
            {figure(`${TREND}/where-it-went-live-w2304.jpg`, 'The Trend Shop as it launched on marshalls.com', 'The Trend Shop as it launched')}
          </div>
        </section>

        {/* ---------- Email ---------- */}
        <section id="email" className="mx-section">
          <div className="mx-col">
            <h2>A Modular Email System</h2>
            <p>
              Email was the highest-volume channel. To speed up production without
              losing type and grid integrity, I built a reusable email system from
              three kinds of block.
            </p>
            <Terms terms={emailTerms} />
            <p className="mx-note">
              Each campaign shows its approved email above its content block. Open one
              to see the options that led to it.
            </p>
          </div>

          <div className="mx-frame mx-embed">
            <EmailAssetsGrid />
          </div>
        </section>

        {/* ---------- Web and social ---------- */}
        <section id="web-social" className="mx-section">
          <div className="mx-col">
            <h2>Web Banners and Social</h2>
            <p>
              I designed responsive banner variants for marshalls.com, Summerween
              among them, cropped so the focal point of each lifestyle photo survived
              on desktop, tablet and mobile.
            </p>
          </div>

          <div className="mx-frame mx-embed">
            <WebsiteAssetsGrid />
          </div>

          <div className="mx-col">
            <p>
              The same campaigns carried over into organic social posts and Instagram
              reels, with in-feed styling and promotional bundles.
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
              Part of the co-op took those campaigns off the screen. In-store signs,
              loss-prevention pieces and pin-pad screens are read by people walking
              through a busy store, so each one had to work at a glance, with strong
              contrast, large type and a clear hierarchy.
            </p>
            <h3 className="mx-subhead">Grand Openings</h3>
            <p>
              Bilingual spring grand opening signs, such as Opening Soon, We've Moved
              and stanchion signage, for stores including Manhasset and Washington
              Heights in New York. Each photo from the store sits beside its design
              file.
            </p>
          </div>

          <div className="mx-frame mx-grid-two mx-pairs">
            {grandOpenings.map(s => (
              <div key={s.label}>
                <div className="mx-pair mx-pair--poster">
                  {figure(`${RETAIL}/springGO/${s.photo[0]}`, `${s.label} sign in store`, undefined, `${RETAIL}/springGO/${s.photo[1]}`)}
                  {figure(`${RETAIL}/springGO/${s.graphic[0]}`, `${s.label} sign design`, undefined, `${RETAIL}/springGO/${s.graphic[1]}`)}
                </div>
                <p className="mx-caption">{s.label}</p>
              </div>
            ))}
          </div>

          <div className="mx-col">
            <h3 className="mx-subhead">In-Store Signage</h3>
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
            <h3 className="mx-subhead">Store Design Mockups</h3>
            <p>
              Environmental mockups for the Manhasset and Washington Heights stores,
              each shown before and after.
            </p>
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
              Rigid brand rules pushed me toward more careful decisions about type,
              whitespace and how components scale. With so little room to improvise,
              every choice had to earn its place in the grid.
            </p>
            <p>
              A single banner is quick to make. A framework that lets a whole team
              produce consistent, accessible assets across web, email and stores takes
              far more structural thinking, and that is the work I want to keep doing.
            </p>
            <p>
              Good e-commerce design balances the fun of discovery with how easily
              someone can buy. The Trend Shop explorations were an exercise in holding
              both at once.
            </p>
          </div>

          <p className="mx-pull" aria-hidden="true">
            A framework a whole team can build from takes far more structure than one
            banner.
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
