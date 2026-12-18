import React, { useEffect } from 'react';
import './design-kahsay-casestudy.css';
import { getAssetPath } from '../../utils/assetUtils';
import ImageLightbox from '../page-components/ImageLightbox';
import { useSingleImageLightbox } from '../../hooks/useLightbox';
import AutoplayVideo from '../page-components/AutoplayVideo';
import CaseStudy, { Col, Figure, Frame, HeroImage, Section, Split } from '../page-components/CaseStudy';

const KAHSAY = '/pictures/portfolio-content_spring2026/02_DESIGN/03_KAHSAY';

const summary = [
  { label: 'Client', value: 'Kahsay' },
  { label: 'Type', value: 'Freelance brand and web design' },
  { label: 'Role', value: 'Independent brand and web designer, contracted by Kahsay LLC' },
  { label: 'Tools', value: 'Figma, Adobe Illustrator, Photoshop, Wix' },
  { label: 'Timeline', value: 'May 2025 to September 2026' },
  { label: 'Live site', value: 'kahsay.app', href: 'https://kahsay.app' },
];

const fMarks = [14, 15, 16, 18, 19, 20, 21, 24, 25];

const wordmarkTests = [
  { n: 14, font: 'Pier Sans' },
  { n: 15, font: 'Mori' },
  { n: 17, font: 'Hanken Grotesk' },
  { n: 19, font: 'Radio Grotesk, customized' },
];

// Three of the palette options from the color review. The final palette came
// out of Kahsay's review of these and isn't one of them. The first
// swatch is the primary color.
// `mockup` drives the live app layout mockup under each palette: the pill
// colors, and the fill colors of its three meters in order.
const palettes = [
  {
    name: 'Option 1',
    swatches: [
      { label: 'Oxblood', hex: '#7C2D34' },
      { label: 'Deep Teal', hex: '#2E6B67' },
      { label: 'Honey', hex: '#DDA96B' },
      { label: 'Cream', hex: '#F7F3EE' },
      { label: 'Wine Ink', hex: '#2B2020' },
    ],
    mockup: {
      dish: 'Uni Pasta',
      meta: 'Italian-Japanese · Creamy · Briny',
      match: 94,
      blurb: 'A bold step from your usuals, but the silky, oceanic richness fits what you already love.',
      filter: 'Shellfish-free',
      pill: { bg: '#2E6B67', fg: '#F7F3EE' },
      meters: ['#7C2D34', '#2E6B67', '#DDA96B'],
    },
  },
  {
    name: 'Option 2',
    swatches: [
      { label: 'Deliberate Plum', hex: '#5D325A' },
      { label: 'Saffron', hex: '#FBAD4D' },
      { label: 'Sage', hex: '#B9CB66' },
      { label: 'Warm Bone', hex: '#F5F1EA' },
      { label: 'Deep Aubergine Ink', hex: '#241E28' },
    ],
    mockup: {
      dish: 'Miso Black Cod',
      meta: 'Japanese · Broiled · Umami-forward',
      match: 96,
      blurb: 'New to you, but it lands right inside your taste profile. Rich, buttery, and a little sweet.',
      filter: 'Nut-free',
      pill: { bg: '#FBAD4D', fg: '#241E28' },
      meters: ['#FBAD4D', '#B9CB66', '#5D325A'],
    },
  },
  {
    name: 'Option 3',
    swatches: [
      { label: 'Deep Clay', hex: '#9C4A32' },
      { label: 'Forest Sage', hex: '#4C6152' },
      { label: 'Soft Wheat', hex: '#D8B88C' },
      { label: 'Warm Ivory', hex: '#F6F2EC' },
      { label: 'Espresso', hex: '#2C2521' },
    ],
    mockup: {
      dish: 'Birria Tacos',
      meta: 'Mexican · Braised · Rich & savory',
      match: 95,
      blurb: 'Deeply savory and a little indulgent. A new find that still sits comfortably in your comfort zone.',
      filter: 'Dairy-free',
      pill: { bg: '#D8B88C', fg: '#2C2521' },
      meters: ['#D8B88C', '#4C6152', '#9C4A32'],
    },
  },
];

// Display typefaces from the type review, set live. Each is paired with Plus
// Jakarta Sans for body text. Tilt Warp ships in one weight, so it is set at
// 400 to avoid a synthesized bold.
// The final brand guidelines, rebuilt from the guideline pages delivered to
// the client. Burnt Sienna reads #BC4A22 on the original page, but its swatch
// there is #8C4A22, which is used here.
const guideColors = [
  {
    name: 'Emeralds',
    role: 'Primary accent',
    colors: [
      { name: 'Pine', hex: '#0F5C46' },
      { name: 'Deep Spruce', hex: '#0A4133' },
      { name: 'Jade', hex: '#1A7A5E' },
      { name: 'Pale Eucalyptus', hex: '#E2ECE7' },
    ],
  },
  {
    name: 'Coppers',
    role: 'Secondary accent',
    colors: [
      { name: 'Burnt Copper', hex: '#A85C2E' },
      { name: 'Burnt Sienna', hex: '#8C4A22' },
      { name: 'Pink Clay', hex: '#F1E2D6' },
    ],
  },
  {
    name: 'Champagnes',
    role: 'Tertiary accent for foodies',
    colors: [
      { name: 'Wheat', hex: '#D9C08A' },
      { name: 'Bronze Olive', hex: '#8C6D22' },
      { name: 'Vanilla Cream', hex: '#F6EEDD' },
      { name: 'Oat', hex: '#EFE3D0' },
    ],
  },
  {
    name: 'Neutrals',
    role: 'Text, borders, background',
    colors: [
      { name: 'Ink', hex: '#1F2420' },
      { name: 'Ink Soft', hex: '#3F4741' },
      { name: 'Muted Ink', hex: '#6F7872' },
      { name: 'Pale Ink', hex: '#A6ADA8' },
      { name: 'Warm Ivory', hex: '#FAF6EF' },
    ],
  },
];

const guideFaces = [
  { id: 'onest', name: 'Onest', role: 'is our typeface for display text.' },
  { id: 'jakarta', name: 'Plus Jakarta Sans', role: 'is our typeface for body text.' },
];

const guideScale = [
  {
    id: 'headline',
    role: 'Headline',
    sample: 'Discover your next favorite dish.',
    spec: 'Onest ExtraBold',
  },
  {
    id: 'header',
    role: 'Header',
    sample: 'Your tastes, mapped.',
    spec: 'Onest Bold',
  },
  {
    id: 'subheader',
    role: 'Subheader',
    sample: 'A look at where your palate has traveled this year.',
    spec: 'Onest SemiBold',
  },
  {
    id: 'paragraph',
    role: 'Paragraph',
    sample:
      "Every dish you rate tells us a little more about what you love. Over time those ratings turn into a map, one that shows the cuisines you keep coming back to and the corners of the world your palate hasn't reached yet. The more you log, the clearer the picture gets, and the easier it becomes to find your next favorite meal.",
    spec: 'Plus Jakarta Sans Regular',
  },
  {
    id: 'label',
    role: 'Label',
    sample: 'Portuguese · Dessert',
    spec: 'Plus Jakarta Sans SemiBold',
  },
  {
    id: 'button',
    role: 'Button',
    sample: '',
    spec: 'Plus Jakarta Sans Medium',
  },
];

const voiceDo = [
  'Tonight, something new: Black Cod',
  "A little outside your usual. You're ready for it.",
  "This one's a little different. We think it's for you.",
];

const voiceDont = [
  { line: 'Order now. Get the lamb.', why: 'Too authoritative' },
  { line: 'Based on your flavor profile, our algorithm recommends…', why: 'The machinery is talking' },
];

// The three meters on the mockup's filter screen, with how full each bar is.
const mockupMeters = [
  { label: 'Match to your palate', value: 'High', fill: 92 },
  { label: 'Adventurousness', value: 'Medium', fill: 58 },
  { label: 'Spice level', value: 'Low', fill: 18 },
];

const typefaces = [
  { name: 'DM Sans', stack: '"DM Sans", sans-serif', weight: 700 },
  { name: 'Tilt Warp', stack: '"Tilt Warp", sans-serif', weight: 400 },
  { name: 'Gabarito', stack: '"Gabarito", sans-serif', weight: 700 },
];

// Fonts used only by the type specimens and the guidelines. Loaded from this
// page so the rest of the site doesn't download them. DM Sans is already
// loaded site-wide.
const SPECIMEN_FONTS_HREF =
  'https://fonts.googleapis.com/css2?family=Gabarito:wght@700&family=Onest:wght@600;700;800&family=Plus+Jakarta+Sans:ital,wght@0,400;0,500;0,600;0,700;0,800;1,400&family=Tilt+Warp&display=swap';

const SECTIONS = [
  { id: 'overview', label: 'Overview' },
  { id: 'logo', label: 'Logo' },
  { id: 'wordmark', label: 'Wordmark' },
  { id: 'brand-guidelines', label: 'Brand Guidelines' },
  { id: 'landing-page', label: 'Landing Page' },
  { id: 'looking-back', label: 'Looking Back' },
];

// The summary's Role line is the large line in the hero band; the rest are
// the meta list beside it.
const role = summary.find(item => item.label === 'Role')!;
const meta = summary
  .filter(item => item !== role)
  .map(item => ({
    label: item.label,
    value: item.href ? (
      <a href={item.href} target="_blank" rel="noopener noreferrer">
        {item.value}
      </a>
    ) : (
      item.value
    ),
  }));

export default function DesignKahsayCasestudy() {
  useEffect(() => {
    if (document.querySelector(`link[href="${SPECIMEN_FONTS_HREF}"]`)) return;
    const link = document.createElement('link');
    link.rel = 'stylesheet';
    link.href = SPECIMEN_FONTS_HREF;
    document.head.appendChild(link);
  }, []);

  // The device frames wrap their screenshot in a bezel, which the shared
  // Figure can't do, so they open in a lightbox of their own.
  const lightbox = useSingleImageLightbox();

  const k = (file: string) => `${KAHSAY}/${file}`;

  // Site screenshot set inside a laptop frame. Opens in the lightbox.
  const deviceShot = (file: string, alt: string) => (
    <figure
      className="ks-device ks-device--laptop ks-device--zoom"
      {...lightbox.trigger(getAssetPath(k(file)), alt)}
    >
      <div className="ks-device-screen">
        <img src={getAssetPath(k(file))} alt={alt} loading="lazy" decoding="async" />
      </div>
    </figure>
  );

  // Screen recording playing inside a laptop or phone frame.
  const deviceVideo = (file: string, device: 'laptop' | 'phone') => (
    <div className={`ks-device ks-device--${device}`}>
      <AutoplayVideo src={k(file)} className="ks-device-screen" />
    </div>
  );

  // App layout mockup in one palette: a dish recommendation card and a filter
  // screen, built live so the colors are exact. Decorative, so it is exposed
  // to screen readers as a single labelled image.
  const mockup = (palette: (typeof palettes)[number]) => {
    const [primary, , , bg, ink] = palette.swatches.map(sw => sw.hex);
    const m = palette.mockup;
    const vars = {
      '--m-primary': primary,
      '--m-bg': bg,
      '--m-ink': ink,
      '--m-pill-bg': m.pill.bg,
      '--m-pill-fg': m.pill.fg,
    } as React.CSSProperties;
    return (
      <div
        className="ks-mock"
        style={vars}
        role="img"
        aria-label={`${palette.name} app layout mockup: a ${m.dish} recommendation card and a filter screen`}
      >
        <div className="ks-mock-card" aria-hidden="true">
          <div className="ks-mock-head">
            <span className="ks-mock-pill">Adventurous pick</span>
          </div>
          <div className="ks-mock-body">
            <span className="ks-mock-title">{m.dish}</span>
            <span className="ks-mock-meta">{m.meta}</span>
            <span className="ks-mock-match">{m.match}% palate match</span>
            <span className="ks-mock-blurb">{m.blurb}</span>
            <span className="ks-mock-actions">
              <span className="ks-mock-btn">Find it nearby</span>
              <span className="ks-mock-btn ks-mock-btn--ghost">Save</span>
            </span>
          </div>
        </div>

        <div className="ks-mock-card ks-mock-body" aria-hidden="true">
          <span className="ks-mock-kicker">Tonight's picks</span>
          <span className="ks-mock-title">Chosen for you</span>
          <span className="ks-mock-meta">
            Omakase-style. We make the call so you don't have to.
          </span>
          <span className="ks-mock-label">Filters</span>
          <span className="ks-mock-chips">
            {[m.filter, 'Spicy', 'Under $25', 'Veg'].map((chip, i) => (
              <span key={chip} className={`ks-mock-chip${i === 0 ? ' ks-mock-chip--on' : ''}`}>
                {chip}
              </span>
            ))}
          </span>
          {mockupMeters.map((meter, i) => (
            <span key={meter.label} className="ks-mock-meter">
              <span className="ks-mock-meter-row">
                <span>{meter.label}</span>
                <span>{meter.value}</span>
              </span>
              <span className="ks-mock-track">
                <span
                  className="ks-mock-fill"
                  style={{ width: `${meter.fill}%`, backgroundColor: m.meters[i] }}
                />
              </span>
            </span>
          ))}
        </div>
      </div>
    );
  };

  return (
    <CaseStudy
      className="ks-casestudy"
      theme={{ accent: '#0F5C46', hero: '#0A4133', tint: '#D9C08A', deep: '#0F5C46' }}
      sections={SECTIONS}
      title="Kahsay"
      subtitle="Designing a brand identity for a foodtech startup"
      heroMedia={
        <HeroImage src={k('tongue-logo.png')} alt="The Kahsay logo, a smiling face with a red tongue" />
      }
      meta={meta}
      outcome={role.value}
    >
      <Section id="overview">
        <Col>
          <h2>Overview</h2>
          <p>
            Kahsay is a food discovery app, live on iOS and Android. It learns your
            flavor profile through short games, then recommends dishes you're likely
            to love and the nearby restaurants that serve them.
          </p>
          <p>
            Kahsay engaged me as an independent designer to create a logo. Through a
            series of scoped projects over 16 months, the work grew into the logo, the
            wordmark, brand guidelines, and the marketing site. My client wanted a
            modern, tech-forward brand. Because the product is about taste, I also
            wanted it to feel warm and personal, and most of my recommendations tried
            to do both. I documented each recommendation with research
            and side-by-side comparisons so Kahsay could weigh the options.
          </p>
        </Col>
        <Frame>
          {deviceShot('desktop-hero.jpg', 'Kahsay marketing site, desktop hero')}
        </Frame>
      </Section>

      <Section id="logo">
        <Col>
          <h2>Logo</h2>
          <p>
            When the app was still called Flavorly, my client asked for a typographic
            F. I explored a range of F marks and also pitched a friendly tongue
            character. Kahsay's founders chose the tongue.
          </p>
        </Col>

        <Frame className="ks-logo-explore">
          <Figure src={k('flavorly-sketches.jpg')} alt="Flavorly F sketches" caption="F sketches" />
          <div className="ks-fgrid">
            {fMarks.map(n => (
              <Figure key={n} src={k(`flavorly-f-${n}.jpg`)} alt="Flavorly F mark exploration" />
            ))}
            <p className="cs-caption ks-fgrid-caption">Digital F marks</p>
          </div>
          <Figure
            src={k('tongue-logo.png')}
            alt="The tongue logo"
            caption="The tongue"
            className="ks-figure--bare"
          />
        </Frame>

        <Split
          flip
          text={
            <p>
              Later the product was renamed after omakase, the Japanese tradition of
              letting the chef choose your meal, and I suggested shortening the name
              to Kahsay. The new name called for a more refined direction, so I
              revisited whether the tongue still fit. I proposed OMA, a bloodhound. A
              bloodhound finds what nobody else can, which is roughly what the app
              does.
            </p>
          }
        >
          <div className="ks-oma">
            <Figure src={k('oma-logo.jpg')} alt="OMA, the bloodhound mascot" caption="OMA" />
            <Figure
              src={k('oma-wordmark.jpg')}
              alt="OMA with the Kahsay wordmark"
              caption="OMA with the wordmark"
            />
          </div>
        </Split>

        <Split
          text={
            <>
              <p>
                OMA launched during Kahsay's first two rounds of app testing with early
                testers, who sent feedback through an in-app button. Kahsay wasn't
                testing the mascot, but people noticed the switch. Most comments about it
                said the same thing: they didn't understand why it was a dog, and they
                wanted the tongue back.
              </p>
              <p>
                Before going back, Kahsay considered a new mark altogether, and I
                sketched another round of options. Kahsay went back to the tongue
                because that's what its users asked for.
              </p>
              <p>
                Testers needed the bloodhound idea explained before OMA made sense. The
                tongue told them right away that the app was about food and taste, and
                that's what a logo seen for a second on a home screen has to do.
              </p>
            </>
          }
        >
          <Figure
            src={k('logo-ideation-sketches.jpg')}
            alt="Hand-drawn Kahsay logo ideation sheet: thirteen concepts including cloches, location pins, a tongue-shaped K and a hand holding a fork, beside the brand traits Expert, Premium, Craving, Bold, Human and Calm"
            caption="Logo ideation after OMA"
          />
        </Split>
      </Section>

      <Section id="wordmark">
        <Col>
          <h2>Wordmark</h2>
          <p>
            Before recommending typefaces, I wrote up research on how letterforms
            shape what people expect food to taste like, along with a review of how
            food apps brand themselves. One study I cited, The Taste of Typeface
            (2015), found that people associate rounded type with sweetness and
            angular type with bitter, salty and sour flavors. Delivery apps like
            DoorDash and Uber Eats use minimal sans serifs that signal speed, while
            recommendation products lean toward warmer type. I presented options
            ranging from plain text to versions with a custom detail. My client chose
            a clean, plain-text wordmark set in Plus Jakarta Sans, in line with the
            modern direction they had in mind from the start.
          </p>
        </Col>
        <Frame cols={2} className="ks-wordmarks">
          {wordmarkTests.map(t => (
            <Figure
              key={t.n}
              src={k(`wordmark-test-${t.n}.jpg`)}
              alt={`Wordmark test in ${t.font}`}
              caption={t.font}
            />
          ))}
        </Frame>
        <Frame className="ks-final-wordmark">
          <Figure
            src={k('final-wordmark.jpg')}
            alt="Final Kahsay wordmark with tagline"
            caption="Final wordmark, Plus Jakarta Sans"
            className="ks-figure--bare"
          />
        </Frame>
      </Section>

      <Section id="brand-guidelines">
        <Col>
          <h2>Brand Guidelines</h2>
          <p>
            I ran a brand positioning exercise with Kahsay's founders. Each rated where
            Kahsay should sit on seven scales, such as tech-forward versus warm and
            human, or adventurous versus reassuring, and named brands Kahsay should
            and shouldn't resemble. Responses converged on warm and human. I combined
            them into a list of traits, each paired with its limit, such as "curated,
            but not exclusive" and "confident, but not loud."
          </p>
          <p>
            Alongside that, I ran a color and type review. I presented six palettes
            and four display typefaces paired with Plus Jakarta Sans, with more than
            a dozen rejected options in an appendix. Every palette met WCAG AA
            contrast standards. For the three strongest palettes, I used Claude to
            build quick app layout mockups, which let Kahsay's founders compare each
            one as it would look in the product.
          </p>
        </Col>

        <Frame className="ks-wide">
          <div className="ks-palettes">
            {palettes.map(palette => (
              <div key={palette.name} className="ks-palette">
                <h3 className="ks-palette-name">{palette.name}</h3>
                <ul className="ks-dots">
                  {palette.swatches.map(swatch => (
                    <li key={swatch.hex} className="ks-dot">
                      <span
                        className="ks-dot-chip"
                        style={{ backgroundColor: swatch.hex }}
                        title={swatch.label}
                      />
                      <span className="ks-dot-hex">{swatch.hex}</span>
                    </li>
                  ))}
                </ul>
                {mockup(palette)}
              </div>
            ))}
          </div>
          <p className="cs-caption">Three of the palette options I proposed to Kahsay</p>
        </Frame>

        <Col className="ks-wide">
          <h3 className="cs-subhead">Display typeface options</h3>
        </Col>
        <Frame className="ks-wide">
          <div className="ks-typefaces">
            {typefaces.map(face => (
              <div
                key={face.name}
                className="ks-typeface"
                style={{
                  '--ks-display': face.stack,
                  '--ks-display-weight': face.weight,
                } as React.CSSProperties}
              >
                <h3 className="ks-type-name">{face.name}</h3>
                <span className="ks-type-pairing">with Plus Jakarta Sans</span>
                <span className="ks-type-alphabet" aria-hidden="true">
                  Aa Bb Cc Dd Ee Ff Gg Hh Ii Jj Kk Ll Mm Nn Oo Pp Qq Rr Ss Tt Uu Vv Ww Xx
                  Yy Zz
                </span>
                <span className="ks-type-headline">
                  Discover your <em>next favorite dish.</em>
                </span>
                <span className="ks-type-sub">
                  Recommendations powered by <em>your</em> flavor profile.
                </span>
                <span className="ks-type-body">
                  Kahsay is named after <em>omakase</em>, which is Japanese for "I'll
                  leave it up to you." We were tired of wasting time trying to find that
                  hidden gem, so we built the solution.
                </span>
                <span className="ks-type-body ks-type-body--strong">Leave it up to Kahsay!</span>
              </div>
            ))}
          </div>
        </Frame>

        <Col className="ks-wide">
          <h3 className="cs-subhead">Final Color &amp; Type Identity</h3>
        </Col>
        <Frame className="ks-wide ks-guide">
          <div className="ks-guide-intro">
            <div className="ks-guide-colors">
              {guideColors.map(group => (
                <div key={group.name} className="ks-guide-group">
                  <h4 className="ks-guide-group-name">{group.name}</h4>
                  <span className="ks-guide-group-role">{group.role}</span>
                  <ul className="ks-guide-swatches">
                    {group.colors.map(color => (
                      <li key={color.hex} className="ks-guide-swatch">
                        <span className="ks-guide-chip" style={{ backgroundColor: color.hex }} />
                        <span className="ks-guide-swatch-text">
                          <span className="ks-guide-swatch-name">{color.name}</span>
                          <span className="ks-guide-swatch-hex">{color.hex}</span>
                        </span>
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
            <p className="ks-guide-prose">
              The final system uses emerald greens as the primary palette, with
              copper, champagne and warm neutral accents. Onest is the display
              typeface and Plus Jakarta Sans handles body text. The app's interface now
              pulls from these guidelines. The red logo came before the palette, and
              Kahsay kept it separate because the tongue only reads as a tongue in red,
              and red is a common appetite cue in food branding.
            </p>
          </div>

          <div className="ks-guide-type">
            <div className="ks-guide-faces">
              {guideFaces.map(face => (
                <div key={face.name} className={`ks-guide-face ks-guide-face--${face.id}`}>
                  <h4 className="ks-guide-face-name">{face.name}</h4>
                  <span className="ks-guide-face-role">{face.role}</span>
                  <span className="ks-guide-face-glyphs" aria-hidden="true">
                    Aa Bb Cc Dd Ee Ff Gg Hh Ii Jj Kk Ll Mm Nn Oo Pp Qq Rr Ss Tt Uu Vv
                    Ww Xx Yy Zz
                    <br />
                    0 1 2 3 4 5 6 7 8 9
                    <br />
                    ! @ # $ % ^ &amp; * ( ) : ; . , &ldquo; &rdquo;
                  </span>
                </div>
              ))}
            </div>

            <div className="ks-guide-scale">
              {guideScale.map(level => (
                <div key={level.role} className="ks-guide-level">
                  <span className="ks-guide-level-role">{level.role}</span>
                  <div className="ks-guide-level-sample">
                    {level.role === 'Button' ? (
                      <span className="ks-guide-buttons">
                        <span className="ks-guide-btn">Click here</span>
                        <span className="ks-guide-btn ks-guide-btn--copper">Learn more</span>
                      </span>
                    ) : (
                      <span className={`ks-guide-sample ks-guide-sample--${level.id}`}>
                        {level.sample}
                      </span>
                    )}
                    <span className="ks-guide-level-spec">{level.spec}</span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </Frame>

        <Split
          text={
            <>
              <h3 className="cs-subhead">Verbal identity</h3>
              <p>
                I also wrote the verbal identity. It comes down to one rule: point,
                don't push. Kahsay recommends a dish with confidence and leaves the
                choice to the user, so it says "A little outside your usual. You're
                ready for it." rather than "Order now."
              </p>
            </>
          }
        >
          <div className="ks-voice-cards">
            <div className="ks-voice-card ks-voice-card--do">
              <h4 className="ks-voice-card-title">We sound like&hellip;</h4>
              <ul>
                {voiceDo.map(line => (
                  <li key={line}>&ldquo;{line}&rdquo;</li>
                ))}
              </ul>
            </div>
            <div className="ks-voice-card ks-voice-card--dont">
              <h4 className="ks-voice-card-title">We don't sound like&hellip;</h4>
              <ul>
                {voiceDont.map(item => (
                  <li key={item.line}>
                    &ldquo;{item.line}&rdquo; <span className="ks-voice-why">({item.why})</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </Split>
      </Section>

      <Section id="landing-page">
        <Split
          text={
            <>
              <h2>Landing Page</h2>
              <p>
                The site explains the app quickly and sends visitors to the App Store or
                Google Play. It opens with the headline and download buttons beside a
                phone showing a dish recommendation. From there it moves through
                features, testimonials, the story behind the name, and an FAQ. I designed
                separate desktop and mobile layouts in Figma and built the site in Wix.
                The photography is stock. The app screens in the phone mockups were
                produced by Kahsay, and the site around them is my work.
              </p>
            </>
          }
        >
          {deviceShot('desktop-about.jpg', 'Kahsay site on desktop: the about section explaining the name')}
        </Split>

        {/* The recordings cover every section of both layouts, so they stand in
            for the individual screenshots. */}
        <Frame className="ks-recordings">
          {deviceVideo('desktop-recording.mp4', 'laptop')}
          {deviceVideo('mobile-recording.mp4', 'phone')}
        </Frame>
      </Section>

      <Section id="looking-back">
        <Col>
          <h2>Looking Back</h2>
          <p>
            Next time I would run the positioning exercise first, along with a
            written brief. Without either in place early on, the exercise brought out
            different views on what the brand should look like. Starting with both
            would have given Kahsay's founders a shared reference point for
            decisions like the logo and the mascot, instead of working through them
            one at a time. I now treat a brief and a positioning exercise as the
            first step of any brand project.
          </p>
        </Col>
      </Section>

      <ImageLightbox
        isOpen={lightbox.isOpen}
        currentImage={lightbox.currentImage}
        onClose={lightbox.close}
      />
    </CaseStudy>
  );
}
