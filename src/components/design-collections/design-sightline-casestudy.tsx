import React, { useEffect, useRef } from 'react';
import '../mainpages/design-style.css';
import './design-sightline-casestudy.css';
import { useDarkMode } from '../../contexts/DarkModeContext';
import { usePageMode } from '../../hooks/usePageMode';
import { getAssetPath } from '../../utils/assetUtils';
import ImageLightbox from '../page-components/ImageLightbox';
import { useSingleImageLightbox } from '../../hooks/useLightbox';
import SectionTicks, { scrollToId } from '../page-components/SectionTicks';
import Flipbook from '../page-components/Flipbook';

const SIGHTLINE = '/pictures/portfolio-content_spring2026/02_DESIGN/04_SIGHTLINE';

/* Drives the section ticks on the left edge. The ids match the <section>s. */
const SECTIONS = [
  { id: 'overview', label: 'Overview' },
  { id: 'brand-workshop', label: 'Brand workshop' },
  { id: 'competitive-analysis', label: 'Competitive analysis' },
  { id: 'design-system', label: 'Design system' },
  { id: 'brand-book', label: 'Brand book' },
  { id: 'user-research', label: 'User research' },
  { id: 'iteration', label: 'Lo-fis and mid-fis' },
  { id: 'ab-testing', label: 'A/B testing' },
  { id: 'final-flow', label: 'Final reporting flow' },
  { id: 'takeaways', label: 'Takeaways' }
];

// The six apps the design team audited. `mine` marks the three I audited.
const competitors = [
  {
    name: 'FEMA',
    icon: 'icon-fema.png',
    mine: true,
    note:
      'Accessible design, large clear type and calm, human language. It works mainly as a top-down resource and recovery hub, with no real-time public reporting.',
  },
  {
    name: 'Watch Duty',
    icon: 'icon-watchduty.png',
    mine: true,
    note:
      'Our strongest reference for mapping several kinds of disaster at once. Its icons and shaded regions make active hazard boundaries easy to read.',
  },
  {
    name: 'MyShake',
    icon: 'icon-myshake.png',
    mine: true,
    note:
      'A counter-example. Safety instructions buried deep in the app and an inconsistent color system made it harder to use in an emergency.',
  },
  {
    name: 'Citizen',
    icon: 'icon-citizen.png',
    note:
      'Real-time safety alerts with high engagement. The constant notifications and live video overlays can make it overwhelming.',
  },
  {
    name: 'Genasys Protect',
    icon: 'icon-genasys.png',
    note:
      'Clear and simple for official evacuation zone alerts, with little room for the public to contribute data.',
  },
  {
    name: 'Waze',
    icon: 'icon-waze.png',
    note:
      'Community reporting done well. Drivers flag hazards from a quick grid of icons, and the app thanks them for helping people nearby.',
  },
];

// Token values sampled from the Sightline color page in Figma.
const tokenScales = [
  {
    name: 'Primary blue',
    role: 'Structure, primary actions and selected states',
    tokens: [
      { label: '700', hex: '#021D39' },
      { label: '600', hex: '#022D59' },
      { label: '500 Main', hex: '#054A91' },
      { label: '400', hex: '#0069D5' },
      { label: '300', hex: '#358FEC' },
      { label: '200 Secondary', hex: '#BBDEFF', light: true },
      { label: '100', hex: '#DEEFFE', light: true },
      { label: '50', hex: '#F3F9FF', light: true },
    ],
  },
  {
    name: 'Accent',
    role: 'Time-sensitive hazards, alerts and anything that needs attention',
    tokens: [
      { label: '400', hex: '#CB4700' },
      { label: '300', hex: '#E75A0E' },
      { label: '200', hex: '#FF8A4B', light: true },
      { label: '100', hex: '#FFC9AD', light: true },
      { label: '50', hex: '#FFEDE4', light: true },
    ],
  },
  {
    name: 'Text and neutrals',
    role: 'Body copy, borders and surfaces',
    tokens: [
      { label: '900', hex: '#110D07' },
      { label: '500', hex: '#271F16' },
      { label: '400', hex: '#4B443B' },
      { label: '300', hex: '#86827D' },
      { label: '200', hex: '#B9B9B9', light: true },
      { label: '100', hex: '#EEEEEE', light: true },
      { label: '50', hex: '#F9F9F9', light: true },
      { label: '20', hex: '#FEFFFF', light: true },
    ],
  },
  {
    name: 'Success',
    role: 'Confirmations and completed actions',
    tokens: [
      { label: '700', hex: '#0E3F00' },
      { label: '600', hex: '#175E04' },
      { label: '500', hex: '#34891D' },
      { label: '300', hex: '#5FB049' },
      { label: '100', hex: '#A5D399', light: true },
      { label: '50', hex: '#DAF3D3', light: true },
    ],
  },
];

// The mobile type hierarchy, each level in regular, medium and bold.
const typeScale = [
  { role: 'H1', size: 24, sample: 'Flooding reported near you' },
  { role: 'H2', size: 20, sample: 'Submerged vehicle details' },
  { role: 'Body', size: 16, sample: 'Neighbor’s vehicle is completely submerged under rainwater.' },
  { role: 'Sub', size: 12, sample: 'Level 3: Moderate · 1:28:14 PM' },
];

const quotes = [
  {
    text:
      'I think a user will feel more confident about reporting the things they see, since [evidence first] leads with asking a user what kind of natural disaster event and damage they are witnessing.',
    side: 'Evidence first',
  },
  {
    text:
      'Sometimes I don’t take photos of a situation, so I prefer to describe what I see first before submitting a photo.',
    side: 'Evidence first',
  },
  {
    text:
      'Images are more descriptive and I think can be more useful for data collection. People also may be confused with the disaster types if it doesn’t fall into a specific category.',
    side: 'Photos first',
  },
];

// User flows 1 and 2, rebuilt from the P0 scenarios board as boxes and
// arrows. Every row starts from the empty report form; `action` is the label
// on the arrow into a box. `system` marks screens the app shows rather than
// form states, and `added` marks the row that only applies to an active
// disaster.
type FlowStep = { action: string; label: string; system?: boolean };
type FlowRow = { steps: FlowStep[]; added?: boolean };

const sharedRows = (openDropdown: string): FlowRow[] => [
  {
    steps: [
      { action: openDropdown, label: 'Empty report, disaster type dropdown open' },
      { action: 'Click "Flooding"', label: 'Report with "Flooding" selected' },
    ],
  },
  {
    steps: [
      { action: 'Edit location', label: 'Report with location (editing)' },
      { action: 'Update', label: 'Report with updated location' },
    ],
  },
  {
    steps: [
      { action: 'Edit time', label: 'Report with time (editing)' },
      { action: 'Update', label: 'Report with updated time' },
      { action: 'Click add photos', label: 'Photo upload', system: true },
      { action: 'Add photos', label: 'Report with photos and empty description' },
      { action: 'Input description', label: 'Report with description (editing)' },
      { action: 'Update', label: 'Report with updated description' },
      { action: 'Click review', label: 'Read-only view of report', system: true },
    ],
  },
];

// Flows 1 and 2 share every step, so they're shown as one flow with the
// concern-type row labelled.
const userFlows: { title: string; rows: FlowRow[] }[] = [
  {
    title: 'User flow: filling out a disaster report',
    rows: [
      ...sharedRows('Edit disaster type'),
      {
        added: true,
        steps: [{ action: 'Select concern type', label: 'Report with concern type and follow-up questions' }],
      },
    ],
  },
];

// Overview screens: onboarding, the flood boundary map, the community feed
// and a report in progress.
const heroScreens = [
  { file: 'hero-onboarding.jpg', alt: 'Sightline onboarding: setting a new password', scroll: false },
  { file: 'hero-map.jpg', alt: 'Map of Boston with flood boundaries, a Start Report button and map filters', scroll: false },
  { file: 'hero-feed.jpg', alt: 'Community feed with a post about a water spillage, tagged Fenway and Flooding', scroll: false },
  { file: 'hero-report.jpg', alt: 'Disaster report for an impassable roadway with photos, location, time and severity', scroll: true },
];

const reviewFeatures = [
  {
    name: 'Searchable evidence types',
    note:
      'Users search a list of flooding evidence and can select several. If nothing fits, they can add what they typed as a new evidence type. Disaster type works the same way, though the MVP only covers flooding for now.',
  },
  {
    name: 'Details for each type',
    note:
      'Each evidence type gets its own page for photos, a description and a severity rating, with a counter like 1 of 2 so users know how much is left.',
  },
  {
    name: 'Location and time from the photo',
    note:
      'Location and time are filled in from the photo. An Edit button opens a map or time picker, and the field is marked as edited.',
  },
  {
    name: 'A report log to review',
    note:
      'Before submitting, users see every piece of evidence in one log, with an edit button on each and a note when an optional field is missing.',
  },
];

// The final reporting flow, exported screen by screen from Figma. Screens
// taller than a phone scroll inside a phone-height frame.
const flowSteps = [
  { file: 'final-1-disaster-type.jpg', label: 'Choose the disaster type', alt: 'Disaster type search with Flooding highlighted, above the question Is the disaster currently active?', scroll: false },
  { file: 'final-2-evidence-types.jpg', label: 'Pick the evidence types', alt: 'List of flooding evidence types, each with a short description and an icon', scroll: true },
  { file: 'final-3-evidence-search.jpg', label: 'Search or add a type', alt: 'Evidence search for Impass, showing Impassable Roadway and an option to add Impass as a new evidence type', scroll: false },
  { file: 'final-4-evidence-report.jpg', label: 'Add photos and details', alt: 'Impassable Roadway details: six photos, edited location and time, a description and a severity slider', scroll: true },
  { file: 'final-5-report-log-v3.jpg', label: 'Review the report log', alt: 'Flooding report log with Impassable Roadway expanded to show five photos and four more, its location, time, description and Level 4: High severity, an Edit button, and Sinkhole collapsed below', scroll: true },
  { file: 'final-6-success.jpg', label: 'Report submitted', alt: 'Report Submitted confirmation screen', scroll: false },
];

// The brand book, page by page in print order: front cover, pages 2 to 31,
// back cover. Rendered from the team's Figma export at 1100 x 1700.
const BRAND_BOOK_TITLES = [
  'Front cover', 'Brand overview', 'Table of contents', 'Logo', 'Logo construction',
  'Color', 'Color palette', 'Typography', 'Figtree type specimen', 'Components',
  'Component foundations', 'Inputs', 'Selection controls', 'Icons', 'Icon set',
  'Product vision', 'Product sitemap', 'Disaster map sitemap', 'Disaster map, annotated',
  'Map overlay, annotated', 'Map timeframe, annotated', 'Alerts sitemap', 'Alerts, annotated',
  'Disaster report sitemap', 'Disaster report, annotated', 'Community feed sitemap',
  'Community feed, annotated', 'Profile sitemap', 'Profile, annotated', 'Landing sitemap',
  'Onboarding, annotated', 'Back cover'
];

const brandBookPages = BRAND_BOOK_TITLES.map((title, i) => ({
  src: getAssetPath(
    `/pictures/portfolio-content_spring2026/02_DESIGN/04_SIGHTLINE/brandbook/page-${String(i + 1).padStart(2, '0')}.jpg`
  ),
  alt: `Sightline brand book, page ${i + 1}: ${title}`
}));

// Figtree is only used by the design system section, so it loads from here.
const FIGTREE_HREF =
  'https://fonts.googleapis.com/css2?family=Figtree:wght@400;500;700&display=swap';

export default function DesignSightlineCasestudy() {
  usePageMode({ initial: true });
  const { darkMode, setDarkMode } = useDarkMode();
  const lightbox = useSingleImageLightbox();
  const progressRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (document.querySelector(`link[href="${FIGTREE_HREF}"]`)) return;
    const link = document.createElement('link');
    link.rel = 'stylesheet';
    link.href = FIGTREE_HREF;
    document.head.appendChild(link);
  }, []);

  // One scroll listener for the navbar mode and the reading-progress line:
  // dark navbar over the hero, light once the content reaches the top. The
  // line is written straight to the DOM so scrolling never re-renders.
  useEffect(() => {
    const handleScroll = () => {
      const content = document.querySelector('.sl-content');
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

  // Clickable figure that opens its image in the lightbox.
  const figure = (file: string, alt: string, caption?: string, className = '') => (
    <figure
      className={`sl-figure ${className}`.trim()}
      {...lightbox.trigger(getAssetPath(`${SIGHTLINE}/${file}`), alt)}
    >
      <img src={getAssetPath(`${SIGHTLINE}/${file}`)} alt={alt} loading="lazy" decoding="async" />
      {caption && <figcaption>{caption}</figcaption>}
    </figure>
  );

  // App screen in an iPhone frame. The screenshots already include the status
  // bar and Dynamic Island, so the frame is a bezel only. A screen taller than
  // a phone scrolls inside it. Clicking opens the full screen in the lightbox.
  // `hint` puts the scroll note under the phone; the final flow puts it under
  // each step's caption instead and passes false.
  const phone = (file: string, alt: string, scroll = false, hint = true) => (
    <>
      <figure
        className="sl-phone"
        {...lightbox.trigger(getAssetPath(`${SIGHTLINE}/${file}`), alt)}
      >
        <div className={`sl-phone-screen${scroll ? ' sl-phone-screen--scroll' : ''}`}>
          {/* width/height reserve a phone-shaped space until the image loads. */}
          <img
            src={getAssetPath(`${SIGHTLINE}/${file}`)}
            alt={alt}
            width={393}
            height={852}
            loading="lazy"
            decoding="async"
          />
        </div>
      </figure>
      {scroll && hint && <p className="sl-phone-hint">Scroll to see the full screen</p>}
    </>
  );

  return (
    <main className="design-container sl-casestudy">
      <div className="sl-progress" aria-hidden="true">
        <div ref={progressRef} className="sl-progress-fill" />
      </div>

      <SectionTicks sections={SECTIONS} light={darkMode} />

      {/* ---------- Hero ---------- */}
      <header className="sl-hero">
        <div className="sl-hero-head">
          <h1 className="sl-hero-title">Sightline</h1>
          <p className="sl-hero-sub">
            Designing a citizen science app for disaster reporting
          </p>
          {/* Decorative: the title already names the app. */}
          <img
            className="sl-hero-logo"
            src={getAssetPath(`${SIGHTLINE}/sightline-logo.png`)}
            alt=""
            width={192}
            height={192}
          />
        </div>

        {/* The four overview screens, pulled up over the bottom of the title. */}
        <div className="sl-hero-phones">
          {heroScreens.map(screen => (
            <div key={screen.file} className="sl-step">
              {phone(screen.file, screen.alt, screen.scroll)}
            </div>
          ))}
        </div>

        <div className="sl-hero-band">
          <dl className="sl-meta">
            <div>
              <dt>Timeline</dt>
              <dd>Fall 2026</dd>
            </div>
            <div>
              <dt>Role</dt>
              <dd>UX Designer, with product design and UX research work</dd>
            </div>
            <div>
              <dt>Client</dt>
              <dd>NASA-funded citizen science initiative</dd>
            </div>
            <div>
              <dt>Tools</dt>
              <dd>Figma</dd>
            </div>
            <div>
              <dt>Team</dt>
              <dd>A project lead, a design lead, two designers and a team of developers</dd>
            </div>
          </dl>

          <div className="sl-hero-outcome">
            <p className="sl-outcome">
              Designed the flow residents use to report flooding to a NASA-funded
              research team.
            </p>
            <p className="sl-impact">
              I owned the disaster reporting flow from the first lo-fi to the
              version we tested with users, and ran the A/B test that decided
              whether a report starts with evidence or with photos.
            </p>
            <a href="#final-flow" className="sl-skip" onClick={scrollToId('final-flow')}>
              Skip to the final flow <span aria-hidden="true">→</span>
            </a>
          </div>
        </div>
      </header>

      <div className="sl-content">

        {/* ---------- Overview ---------- */}
        <section id="overview" className="sl-section">
          <div className="sl-col">
            <h2>Overview</h2>
            <p>
              Sightline is a mobile app for reporting natural hazards, built for a
              NASA-funded citizen science initiative. Researchers on the project map
              where floodwater travels using National Weather Service data and share
              the results with state officials. Processing that data takes time, so it
              rarely reaches residents while it could still help them.
            </p>
            <p>
              Sightline sends information the other way. It alerts people when they
              are near a flood boundary, and it lets them report what they see with
              photos, a location and a description. Reports appear in a community feed
              and on a shared map, and researchers can use them to check and improve
              their models. The first phase focuses on flooding.
            </p>
            <p>
              I was a UX designer on a team with a project lead, a design lead, another
              designer and a team of developers. I owned the disaster reporting flow,
              from the first lo-fi through the version we tested with users. I also
              took on product design work, shaping what the reporting feature needed to
              include, and UX research, from competitor audits to the A/B test.
            </p>
          </div>

          <p className="sl-pull" aria-hidden="true">
            Flood data rarely reaches residents while it could still help them.
          </p>
        </section>

        {/* ---------- Brand workshop ---------- */}
        <section id="brand-workshop" className="sl-section">
          <div className="sl-col">
            <h2>Finding the Brand as a Team</h2>
            <p>
              Before anyone designed a screen, the whole team, developers included,
              met for a brand workshop. We voted on adjectives and personality traits,
              pinned references to a moodboard and an anti-moodboard, and got a read on
              how each of us pictured the app looking and feeling.
            </p>
            <p>
              A second workshop turned to the people we were designing for and to the
              industry around us: what value the app could add to someone's life, and
              what makes a disaster app trustworthy. Those boards gave Sightline its
              positioning, a tone of voice that is clear, transparent and
              alert-focused, and eventually its name.
            </p>
            <p className="sl-credit">
              The brand work was led by designers Jayden Ngo and Cindy Lin. I took part
              in the workshops and contributed pages to the brand book.
            </p>
          </div>

          <div className="sl-frame">
            {figure(
              'workshop-moodboard.jpg',
              'FigJam moodboard of app screens, maps, weather visuals and type references, beside an anti-moodboard of styles to avoid',
              'Workshop 1: the moodboard and anti-moodboard'
            )}
          </div>

          <div className="sl-frame">
            {figure(
              'workshop-positioning.jpg',
              'Three brand statements above boards on trust, language and identity. One reads: Sightline establishes trust with its users by relying on our communities for real-time, on-the-ground natural disaster updates.',
              'Workshop 2: positioning, tone of voice and what makes us trustworthy'
            )}
          </div>

          <div className="sl-frame sl-workshop-pair">
            {figure(
              'workshop-audience.jpg',
              'Boards asking who we are designing for and how Sightline could improve their quality of life, with a value triangle from each designer',
              'Who we are designing for, and the value we could add'
            )}
            {figure(
              'workshop-naming.jpg',
              'Sticky note of name and logo ideas: eye motif, web, climateweb, damweb, webeye, sightline, birdseye',
              'Where the name and the eye motif came from'
            )}
          </div>
        </section>

        {/* ---------- Competitive Analysis ---------- */}
        <section id="competitive-analysis" className="sl-section">
          <div className="sl-col">
            <h2>Competitive Analysis</h2>
            <p>
              We audited six apps that cover emergency alerts, crowd-sourced hazard
              maps and public safety interfaces, looking at information hierarchy,
              language and visual design. I audited FEMA, Watch Duty and MyShake.
            </p>
          </div>
          <ul className="sl-frame sl-apps">
            {competitors.map(c => (
              <li key={c.name} className="sl-app">
                <img
                  className="sl-app-icon"
                  src={getAssetPath(`${SIGHTLINE}/${c.icon}`)}
                  alt=""
                  width={56}
                  height={56}
                  loading="lazy"
                />
                <div>
                  <h3 className="sl-app-name">
                    {c.name}
                    {c.mine && <span className="sl-app-tag">My audit</span>}
                  </h3>
                  <p className="sl-app-note">{c.note}</p>
                </div>
              </li>
            ))}
          </ul>
          <div className="sl-frame sl-audits">
            {figure(
              'fema-audit.jpg',
              'Audit board for the FEMA app: annotated screens with notes on hierarchy, language and visual design',
              'My audit of FEMA'
            )}
            {figure(
              'watchduty-audit.jpg',
              'Audit board for Watch Duty: annotated map and alert screens with notes on hierarchy, language and visuals',
              'My audit of Watch Duty'
            )}
            {figure(
              'myshake-audit.jpg',
              'Audit board for MyShake: annotated screens noting buried safety content and an inconsistent color system',
              'My audit of MyShake'
            )}
          </div>
        </section>

        {/* ---------- Design System ---------- */}
        <section id="design-system" className="sl-section">
          <div className="sl-col">
            <h2>Design System</h2>
            <p>
              Our team built the Sightline design system together, aiming for an
              interface that reads as trustworthy and stays legible under stress.
              Figtree is the typeface throughout, set in a four-level mobile hierarchy
              from 24px headings down to 12px supporting text.
            </p>
            <p>
              The primary blues carry structure and institutional trust, with Primary
              500 as the main action color. The orange accent is reserved for
              time-sensitive hazards and alerts, such as the emergency banner at the top
              of every report. High-contrast neutrals handle body copy, and a green
              success scale confirms completed actions.
            </p>
          </div>

          <div className="sl-frame sl-system">
            <div className="sl-tokens">
              {tokenScales.map(scale => (
                <div key={scale.name} className="sl-scale">
                  <div className="sl-scale-head">
                    <h3>{scale.name}</h3>
                    <span>{scale.role}</span>
                  </div>
                  <ul className="sl-swatches">
                    {scale.tokens.map(token => (
                      <li
                        key={token.hex}
                        className={`sl-swatch${token.light ? ' sl-swatch--light' : ''}`}
                        style={{ backgroundColor: token.hex }}
                      >
                        <span className="sl-swatch-label">{token.label}</span>
                        <span className="sl-swatch-hex">{token.hex}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>

            <div className="sl-system-side">
              <figure className="sl-logo">
                <img
                  className="sl-logo-mark"
                  src={getAssetPath(`${SIGHTLINE}/sightline-logo.png`)}
                  alt="Sightline app icon: a blue eye shape on a white rounded square"
                  width={192}
                  height={192}
                  loading="lazy"
                />
                <figcaption className="sl-caption">
                  Sightline logo developed by the design team
                </figcaption>
              </figure>

              <div className="sl-typescale">
                <h3 className="sl-typescale-title">Figtree type hierarchy</h3>
                {typeScale.map(level => (
                  <div key={level.role} className="sl-type-row">
                    <span className="sl-type-role">
                      {level.role}
                      <span>{level.size}px</span>
                    </span>
                    <span className="sl-type-samples" style={{ fontSize: `${level.size}px` }}>
                      <span className="sl-type-w400">{level.sample}</span>
                      <span className="sl-type-w500">{level.sample}</span>
                      <span className="sl-type-w700">{level.sample}</span>
                    </span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* ---------- Brand book ---------- */}
        <section id="brand-book" className="sl-section">
          <div className="sl-col">
            <h2>The Brand Book</h2>
            <p>
              Everything the team decided came together in a 32-page brand book: the
              logo and its construction, color, type, components and icons, followed
              by the product sitemap and an annotated walkthrough of every screen.
              Click or swipe to turn the pages.
            </p>
          </div>
          <div className="sl-frame sl-brandbook">
            <Flipbook pages={brandBookPages} label="Sightline brand book" ratio={1100 / 1700} />
          </div>
        </section>

        {/* ---------- User Research ---------- */}
        <section id="user-research" className="sl-section">
          <div className="sl-col">
            <h2>User Research</h2>
            <p>
              Our primary user is a resident who comes across a hazard, such as rising
              floodwater, a power outage or a damaged building, and wants to report it
              quickly. They have no training as a field agent or emergency worker, so
              every step has to make sense the first time.
            </p>
            <p>
              Early client feedback asked for a clear difference between reporting
              during an ongoing disaster and following up afterward. We mapped both
              flows and found that they shared almost every step, and that a separate
              mode toggle would add a decision users had to make before they could
              report anything. We designed one flow that adapts to context: a single
              live observation during an event, or several evidence types reported
              together afterward.
            </p>
          </div>
          <div className="sl-frame sl-frame--wide sl-flows">
            {userFlows.map(flow => (
              <div key={flow.title} className="sl-flow">
                <h3 className="sl-flow-title">{flow.title}</h3>
                <div className="sl-chart">
                  <div className="sl-box sl-box--start">
                    Empty report submission form
                    <span>Disaster type, location and time</span>
                  </div>
                  <div className="sl-chart-rows">
                    {flow.rows.map((row, r) => (
                      <ol
                        key={r}
                        className={`sl-chart-row${row.added ? ' sl-chart-row--added' : ''}`}
                      >
                        {row.steps.map(step => (
                          <li key={step.label} className="sl-chart-step">
                            <span className="sl-arrow">
                              <span className="sl-arrow-label">{step.action}</span>
                            </span>
                            <span className={`sl-box${step.system ? ' sl-box--system' : ''}`}>
                              {step.label}
                            </span>
                          </li>
                        ))}
                        {row.added && <li className="sl-chart-tag">Active-disaster only</li>}
                      </ol>
                    ))}
                  </div>
                </div>
              </div>
            ))}
            <p className="sl-caption">
              The reporting flow. Blue boxes are screens the app shows; the rest are
              states of the report form.
            </p>
          </div>
        </section>

        {/* ---------- Lo-fis and mid-fis ---------- */}
        <section id="iteration" className="sl-section">
          {/* The short text stays in view while the lo-fi scrolls past. */}
          <div className="sl-split">
            <div className="sl-split-text">
              <h2>Lo-fis and Mid-fis</h2>
              <p>
                I started the reporting flow with a five-screen lo-fi:
                pick a disaster type from a dropdown, check off what you're reporting,
                attach photos, confirm and submit. Keeping it simple let me test the
                order of steps before spending time on visuals.
              </p>
              <p>
                From there I iterated in mid-fidelity. Each round answered a question
                the last one raised:
                how to log several pieces of evidence in one report, what changes when
                a user is notified inside a flood boundary, how users add an evidence
                type that isn't on the list, and how to describe urgency so people
                rate it consistently. Between September 27 and October 15 I made more
                than 100 screens across six boards.
              </p>
            </div>
            {figure(
              'lofi-09-27.jpg',
              'Five-screen lo-fi of the reporting flow from September 27',
              'The first lo-fi, September 27'
            )}
          </div>

          <div className="sl-frame">
            <div className="sl-boards">
              {figure('midfi-09-28-v2.jpg', 'Mid-fi board from September 28 with two versions of the reporting flow', 'September 28')}
              {figure('midfi-10-05.jpg', 'Mid-fi board from October 5 to 8 mapping active and post-disaster branches of the flow', 'October 5 to 8')}
              {figure('iteration-10-9.jpg', 'Mid-fi board from October 9 covering adding and deleting an evidence type and editing location and time', 'October 9')}
              {figure('midfi-10-14-v2.jpg', 'Mid-fi board from October 14 with the disaster type grid and urgency levels', 'October 14')}
            </div>
            <p className="sl-caption">Mid-fi boards from four rounds of iteration</p>
          </div>

          <div className="sl-frame sl-iterations">
            {figure(
              'confirm-iter-1-options.jpg',
              'Two options for the report log: collapsible sections with photo grids, and cards with a photo carousel, leading to the Report Submitted screen',
              'Report log, round 1: two layouts'
            )}
            {figure(
              'confirm-iter-2-missing.jpg',
              'Report log variations for no fields missing, severity missing, description missing, and both missing, with orange warnings on the missing fields',
              'Report log, round 2: warnings for missing optional fields'
            )}
          </div>
        </section>

        {/* ---------- A/B Testing ---------- */}
        <section id="ab-testing" className="sl-section">
          <div className="sl-col">
            <h2>A/B Testing the Evidence Flow</h2>
            <p>
              Through the mid-fis and into the hi-fis, we didn't know whether users
              would find it more natural to start the disaster reporting flow with
              the evidence types or with their photos. Reports can hold several pieces of evidence, so the order shaped
              the whole flow. We tested two versions with users. In mine, users choose what
              kind of evidence they are reporting and then add photos and details for
              each one. In the alternative, users attach all their photos first and then
              tag each photo with an evidence type.
            </p>
          </div>

          <div className="sl-frame sl-ab">
            <div className="sl-ab-option sl-ab-option--chosen">
              <span className="sl-ab-label">Kept</span>
              <h3>Evidence first</h3>
              {figure('ab-evidence-first.jpg', 'Evidence-first flow: choose evidence types, then add photos, a description and urgency for each')}
            </div>
            <div className="sl-ab-option">
              <span className="sl-ab-label">Tested</span>
              <h3>Photos first</h3>
              {figure('ab-photos-first.jpg', 'Photos-first flow: attach all photos, then tag each one with an evidence type')}
            </div>
          </div>

          <div className="sl-col">
            <p>
              I planned the study with our project lead and design lead. Twenty-one
              participants tried both flows as clickable prototypes, in random order to
              reduce recency bias, and then answered a survey or talked us through it in
              a moderated interview.
            </p>
            <p>
              62% preferred evidence first, and 48% found it easier to complete against
              29% for photos first, even though it asks for a description and severity
              for each piece of evidence. Testers said naming the problem first matched
              what they were seeing, while the photo tags confused them. The case for
              photos first was real too: it matches how people take pictures in the
              moment, and a fixed list of categories felt restrictive to some. We kept
              evidence first, with a way to add your own evidence type so nobody is
              forced into a category that doesn't fit.
            </p>
          </div>

          <p className="sl-pull" aria-hidden="true">
            62% of 21 testers preferred{' '}
            <span className="sl-nowrap">starting with the evidence.</span>
          </p>

          <div className="sl-frame sl-quotes">
            {quotes.map(q => (
              <blockquote key={q.text} className="sl-quote">
                <p>&ldquo;{q.text}&rdquo;</p>
                <cite>Tester who preferred {q.side.toLowerCase()}</cite>
              </blockquote>
            ))}
          </div>

          {/* The affinity map, cluster by cluster: each flow in its own column,
              why testers preferred it above what tripped them up. */}
          <div className="sl-frame sl-affinity">
            <div className="sl-affinity-col">
              <h3 className="sl-affinity-head">Evidence first</h3>
              {figure(
                'affinity-1-evidence-intuitive.jpg',
                'Affinity cluster, intuitive to pick problem first: notes saying it made sense to name the problem before adding photos',
                'Picking the problem first felt intuitive'
              )}
              {figure(
                'affinity-2-evidence-detail.jpg',
                'Affinity clusters: more freedom to describe each piece of evidence, dislike of tagging photos, and notes on a quicker process',
                'More room to describe each piece of evidence'
              )}
              {figure(
                'affinity-4-evidence-friction.jpg',
                'Affinity clusters of friction in the evidence-first flow: feature wishes, unclear whether the same evidence type can be reported twice, and a missed evidence header',
                'Friction: a missed header and a limiting dropdown'
              )}
            </div>
            <div className="sl-affinity-col">
              <h3 className="sl-affinity-head">Photos first</h3>
              {figure(
                'affinity-3-photos-why.jpg',
                'Affinity clusters: photos first matches the real-life flow, clearer structure, and picking a category first feels restrictive',
                'Matches how people take photos'
              )}
              {figure(
                'affinity-5-photos-friction.jpg',
                'Affinity clusters of friction in the photos-first flow: lost an opposing intuition for the flow, outlines and photo selection, and confusion attaching photos to evidence tags',
                'Friction: attaching photos to evidence tags'
              )}
              {figure(
                'affinity-6-photos-wording.jpg',
                'Affinity cluster on misleading wording in the photos-first flow',
                'Friction: misleading wording'
              )}
            </div>
            <div className="sl-affinity-wide">
              {figure(
                'affinity-7-general.jpg',
                'General feedback clusters: wants the slider to slide, the 911 pop-up, a missing back button, and a quicker way to upload photos',
                'General feedback on both flows'
              )}
            </div>
          </div>
        </section>

        {/* ---------- The final reporting flow ---------- */}
        <section id="final-flow" className="sl-section">
          <div className="sl-col">
            <h2>The Final Reporting Flow</h2>
            <p>
              Testing also showed where evidence first fell short. The dropdown felt
              limiting, some testers missed that each evidence type was its own report,
              and the severity slider couldn't be dragged. The final flow keeps evidence
              first and answers each of those, with more filled in automatically,
              clearer language for severity and a report log to check everything before
              submitting.
            </p>
          </div>

          <div className="sl-frame sl-features">
            {reviewFeatures.map(feature => (
              <div key={feature.name} className="sl-feature">
                <h3>{feature.name}</h3>
                <p>{feature.note}</p>
              </div>
            ))}
          </div>

          <ol className="sl-frame sl-frame--wide sl-steps">
            {flowSteps.map((step, i) => (
              <li key={step.file} className="sl-step">
                <span className="sl-step-label">
                  <span className="sl-step-num">{i + 1}</span>
                  {step.label}
                  {step.scroll && <span className="sl-step-hint">Scroll to see the full screen</span>}
                </span>
                {phone(step.file, step.alt, step.scroll, false)}
              </li>
            ))}
          </ol>

        </section>

        {/* ---------- Impact ---------- */}
        <section id="takeaways" className="sl-section">
          <p className="sl-pull" aria-hidden="true">
            Our users report from the middle of the hazard. The flow has to make
            sense on the first try, in the words they already use.
          </p>

          <div className="sl-col">
            <h2>Impact and Takeaways</h2>
            <p>
              Sightline shows how a clear interface hierarchy can turn community
              observations into structured data that researchers can use to track
              hazards.
            </p>
            <p>
              I learned to design for someone with no training who is reporting from
              the middle of a hazard. Terms that read clearly to a researcher, like
              evidence type or severity level, can stall a resident trying to describe
              what is in front of them, so every step had to use words they already
              know and make sense on the first try.
            </p>
            <p>
              I also learned to test assumptions before committing to them. Our team
              didn't know whether evidence first or photos first would feel more
              natural until we put both in front of users, and the flow we didn't
              choose still pointed to real problems, like needing an Other option.
            </p>
            <p>
              Working through more than 100 lo-fi and mid-fi screens is what surfaced
              the hard cases: reporting several kinds of evidence at once, adding a
              type that isn't on the list, and rating severity consistently. Most of
              those only appeared once I'd drawn the flow several different ways.
            </p>
          </div>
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
