import React, { useEffect } from 'react';
import './design-sinsear-casestudy.css';
import CaseStudy, { Col, Figure, Frame, HeroImage, Pull, Section, Split } from '../page-components/CaseStudy';

const SINSEAR = '/pictures/portfolio-content_spring2026/02_DESIGN/06_SINSEAR';
const img = (file: string) => `${SINSEAR}/${file}`;

const SECTIONS = [
  { id: 'overview', label: 'Overview' },
  { id: 'concept', label: 'Finding the concept' },
  { id: 'identity', label: 'Identity' },
  { id: 'packaging', label: 'Packaging' },
  { id: 'campaign', label: 'Launch campaign' },
  { id: 'iterations', label: 'Iterations' }
];

// Sampled from the final logo and label artwork.
const palette = [
  { name: 'Sinsear Yellow', hex: '#F4EC30', role: 'Background' },
  { name: 'Sear Red', hex: '#E42828', role: 'Lips, wordmark, calls to action' },
  { name: 'Flame Green', hex: '#8CC440', role: 'Inner flames and the gums' },
  { name: 'Char', hex: '#101814', role: 'Mouth and body copy' },
  { name: 'Flame Orange', hex: '#E08410', role: 'Flame pattern artwork' }
];

const flavors = ['Glacier Cherry', 'Verdict Blue', 'Sworn Grape', 'Flashpoint Lime', 'Confession Punch'];

// First round and final presentation versions of each touchpoint.
const revisions = [
  { name: 'Wall Ad', draft: 'draft-wallad.jpg', final: 'final-wallad.jpg' },
  { name: 'Storefront', draft: 'draft-liquorstore.jpg', final: 'final-liquorstore.jpg' },
  { name: 'Social', draft: 'draft-social.jpg', final: 'final-social.jpg' },
  { name: 'Six-Pack', draft: 'draft-sixpack.jpg', final: 'final-sixpack.jpg' }
];

// Images on a white background or with white margins. They are multiplied
// onto the page so the white takes on the cream behind it.
const MULTIPLY = new Set([
  'sketch-mood-drink-v2.jpg',
  'sketch-mouth-on-fire-v2.jpg',
  'logo-sketch-v2.jpg',
  'moodboard-amy.jpg',
  'draft-social.jpg',
  'draft-sixpack.jpg',
  'final-social.jpg',
  'final-sixpack.jpg'
]);

// Display and body faces from the brand, loaded only on this page.
const BRAND_FONTS_HREF =
  'https://fonts.googleapis.com/css2?family=42dot+Sans:wght@400;700&family=Special+Gothic+Condensed+One&family=Special+Gothic+Expanded+One&display=swap';

/** A Figure from this project's folder, multiplied onto the page when it has a white ground. */
const Fig: React.FC<{ file: string; alt: string; caption?: string; className?: string }> = ({
  file,
  alt,
  caption,
  className
}) => (
  <Figure
    src={img(file)}
    alt={alt}
    caption={caption}
    className={[MULTIPLY.has(file) ? 'ss-multiply' : '', className ?? ''].filter(Boolean).join(' ') || undefined}
  />
);

export default function DesignSinsearCasestudy() {
  useEffect(() => {
    if (document.querySelector(`link[href="${BRAND_FONTS_HREF}"]`)) return;
    const link = document.createElement('link');
    link.rel = 'stylesheet';
    link.href = BRAND_FONTS_HREF;
    document.head.appendChild(link);
  }, []);

  return (
    <CaseStudy
      className="ss-casestudy"
      theme={{ accent: '#E42828', hero: '#101814', tint: '#F4EC30', deep: '#101814', panel: '#F4EC30' }}
      sections={SECTIONS}
      title="Sinsear"
      subtitle="Branding a party drink that knows when you're lying"
      heroMedia={
        <HeroImage
          src={img('final-launch.jpg')}
          alt='Sinsear launch page: the headline "Liar, liar, mouth on fire." beside a bottle bursting through a burnt hole in yellow paper'
        />
      }
      meta={[
        { label: 'Timeline', value: 'Two weeks, September to October 2026' },
        { label: 'Role', value: 'Brand designer, working with a design partner' },
        { label: 'Course', value: 'ARTG 3460, Northeastern University' },
        { label: 'Tools', value: 'Adobe Illustrator, Photoshop' },
        { label: 'Deliverable', value: 'Six-page 11x17 brand launch presentation' }
      ]}
      outcome="A beverage brand and launch campaign, from the first drink idea to the logo, label, bottle, ads and social post."
      impact="Sinsear tastes like the flavor on the label when you tell the truth and like hot sauce when you lie. My design partner and I built the brand around my fanged mouth direction, then revised every touchpoint after the first round."
      skip={{ id: 'campaign', label: 'Skip to the campaign' }}
    >
      <Section id="overview">
        <Col>
          <h2>Overview</h2>
          <p>
            The brief was to invent a beverage and build its brand in two weeks: brainstorm drink
            ideas, narrow to one, map every touchpoint the brand would need, then present the launch
            on four to six 11x17 pages.
          </p>
          <p>
            Sinsear is a carbonated party drink that tastes different depending on the last thing
            you said. Tell the truth and you get the flavor on the label. Tell a lie and you get hot
            sauce. Liars aren't allowed to react, so the only person who knows for sure is the one
            holding the bottle, and everyone else has to read their face. It comes in a beer-sized
            bottle shaped like hot sauce, in alcoholic and zero proof versions.
          </p>
        </Col>
        <Pull>Liar, liar, mouth on fire.</Pull>
      </Section>

      <Section id="concept">
        <Col>
          <h2>Finding the Concept</h2>
          <p>
            I came into the down-select with two ideas. The first was Mood Drink, a drink that
            changes color as you drink it and comes with edible glitter so it feels like a potion. I
            liked the idea of a drink that changes with your mood or with whoever is drinking it,
            but I wanted it to be an interactive game. So I asked myself what would be a reason I
            wouldn't want it to change, and landed on lying.
          </p>
          <p>
            Around then I had eaten really spicy Hunan food that made me cry from the heat, and that
            gave the lie its consequence: the drink turns super spicy. That idea became Mouth on
            Fire, a hot sauce shaped bottle holding beer or another alcoholic drink, and it became
            the project.
          </p>
        </Col>
        <Frame cols={2} className="ss-sketches">
          <Fig
            file="sketch-mood-drink-v2.jpg"
            alt="Sketch of Mood Drink: a dark purple carton with a straw, labeled edible glitter"
            caption="Mood Drink"
          />
          <Fig
            file="sketch-mouth-on-fire-v2.jpg"
            alt="Sketch of Mouth on Fire: beer and alcohol bottles shaped like hot sauce"
            caption="Mouth on Fire"
          />
        </Frame>

        <Split
          flip
          text={
            <>
              <h3 className="cs-subhead">Working with a Partner</h3>
              <p>
                My design partner and I started with about an hour of ideating together face to
                face. Through mind mapping we agreed the brand should feel bold, fierce and
                devilish, a drink that dares you, and that it would be red and yellow.
              </p>
              <p>
                From there we each came up with our own ideas separately, with a moodboard of logo
                directions, palettes and type. Because of that hour together, the directions we
                brought back were close to each other. We agreed to go in my direction with the
                fanged mouth.
              </p>
            </>
          }
        >
          <Fig
            file="moodboard-amy.jpg"
            alt="My moodboard: hot sauce labels, three hand-drawn mouth logos, palettes and a type system"
            caption="My moodboard"
            className="ss-moodboard"
          />
        </Split>
      </Section>

      <Section id="identity">
        <Split
          text={
            <>
              <h2>Identity</h2>
              <p>
                The logo is a mouth caught mid-burn. The fangs and the flames curling off the lips
                carry the hot sauce half of the drink, and the open mouth reads as someone about to
                speak, which is the moment the drink is judging.
              </p>
              <p>
                The name joins sin and sear. The first wordmark set a lowercase "sin" in black next
                to "SEAR" in red. For the presentation we moved both halves to capitals and drew
                "SIN" as a red outline.
              </p>
              <p>
                The feedback at critique was that from a distance the outline got lost in the yellow
                background, so the packaging and posters read as just "SEAR". After critique we
                filled "SIN" in solid black so the whole name holds up from across a room.
              </p>
            </>
          }
        >
          <div className="ss-logo-pair">
            <Fig file="logo-sketch-v2.jpg" alt="Pencil sketch of the fanged mouth with flames curling off the lips" caption="Sketch" />
            <Fig file="logo-final.png" alt="Final Sinsear logo: red lips with fangs and green-lined flames" caption="Final mark" className="ss-bare" />
          </div>
        </Split>

        <Frame cols={3}>
          <Fig file="wordmark-draft-v2.jpg" alt='First wordmark: lowercase black "sin" with red "SEAR" above the logo' caption="First wordmark" />
          <Fig file="wordmark-outlined.jpg" alt='Presentation wordmark: outlined red "SIN" with solid red "SEAR" above the logo' caption="Presented at critique" />
          <Fig file="wordmark-final-v2.jpg" alt='Final wordmark: solid black "SIN" with red "SEAR" above the logo' caption="Final, after critique" />
        </Frame>

        <Frame className="ss-spec">
          <h3 className="cs-subhead">Color</h3>
          <ul className="ss-palette">
            {palette.map(color => (
              <li key={color.hex} className="ss-swatch">
                <span className="ss-swatch-chip" style={{ backgroundColor: color.hex }} />
                <span className="ss-swatch-name">{color.name}</span>
                <span className="ss-swatch-hex">{color.hex}</span>
                <span className="ss-swatch-role">{color.role}</span>
              </li>
            ))}
          </ul>
        </Frame>

        <Frame className="ss-spec">
          <h3 className="cs-subhead">Type</h3>
          <div className="ss-type">
            <div className="ss-type-face ss-type-face--expanded">
              <span className="ss-type-name">Special Gothic Expanded One</span>
              <span className="ss-type-role">Headlines and the wordmark</span>
              <span className="ss-type-sample">
                Liar, liar, <em>mouth on fire.</em>
              </span>
            </div>
            <div className="ss-type-face ss-type-face--condensed">
              <span className="ss-type-name">Special Gothic Condensed One</span>
              <span className="ss-type-role">Subheads and flavor names</span>
              <span className="ss-type-sample">The party drink that knows when you're lying.</span>
            </div>
            <div className="ss-type-face ss-type-face--body">
              <span className="ss-type-name">42dot Sans</span>
              <span className="ss-type-role">Body copy and label text</span>
              <span className="ss-type-sample">
                We made a drink that can't be fooled. It pours sweet for the honest and burns for the
                liars.
              </span>
            </div>
          </div>
        </Frame>
      </Section>

      <Section id="packaging">
        <Split
          text={
            <>
              <h2>Packaging</h2>
              <p>
                The bottle borrows its shape from hot sauce so it looks like a dare on the table.
                The label had to work like a real one, so the final version has the legal copy a
                malt beverage needs: the government warning, volume and ABV, a barcode, and where it
                was brewed. The back panel explains the game in the brand's voice, and a QR code
                links to more party games and house rules.
              </p>
              <p>
                Each flavor name sounds like part of a trial. The first round had three flavors, and
                the final has five: {flavors.join(', ')}.
              </p>
            </>
          }
        >
          <Fig
            file="bottles-final.png"
            alt="Two Sinsear Glacier Cherry bottles, tilted toward each other, with the yellow label and neck band"
            className="ss-bare"
          />
        </Split>
        <Frame cols={2}>
          <Fig file="label-draft.jpg" alt="First label draft with placeholder copy and a nutrition panel" caption="First label, with placeholder copy" />
          <Fig
            file="label-final-v2.jpg"
            alt="Final wraparound label with brand copy, a QR code, the Glacier Cherry flavor name and a government warning"
            caption="Final label"
          />
        </Frame>
        <Frame>
          <Fig
            file="final-party-photo.jpg"
            alt="Two people at a party, one holding Sinsear bottles behind their back"
            caption="Packaging page from the final presentation"
          />
        </Frame>
      </Section>

      <Section id="campaign">
        <Col>
          <h2>Launch Campaign</h2>
          <p>
            The campaign leans on the idea that the drink keeps your secrets. For the wall ad, I
            photographed a wall outside TD Garden by North Station that runs large format ads, then
            replaced the White Claw ad with ours. The bottle casts a devil's shadow, and the copy
            reads "Go ahead, tell them it's sweet. We won't say a word."
          </p>
          <p>
            The campaign also covers a liquor store front, with Sinsear ads on the doors and lower
            window, and a social post.
          </p>
        </Col>
        <Frame cols={2} className="ss-wall">
          <Fig file="tdgarden-photo.jpg" alt="The wall outside TD Garden as photographed, with a White Claw ad" caption="The wall as I photographed it" />
          <Fig
            file="final-wallad.jpg"
            alt={'The same wall with the Sinsear ad: a giant bottle with a horned shadow and the line "We won\'t say a word."'}
            caption="With the Sinsear ad"
          />
        </Frame>
        <Frame cols={2}>
          <Fig file="liquorstore-photo.jpg" alt="The liquor store front before, with whiskey ads on the windows" caption="The storefront before" />
          <Fig file="final-liquorstore.jpg" alt="The liquor store front with Sinsear ads on the doors and lower window" caption="With the Sinsear wrap" />
        </Frame>
        <Frame className="ss-social">
          <Fig
            file="final-social-phone.jpg"
            alt='A hand holding a phone showing the Sinsear social post: "Are you brave enough to play the game?" over a gloved hand gripping the bottle'
            caption="Social post"
          />
        </Frame>
      </Section>

      <Section id="iterations">
        <Col>
          <h2>Iterations</h2>
          <p>
            We presented a first round of every touchpoint, plus a set of subway posters, then
            revised. The posters were cut, and each piece that stayed got simpler.
          </p>
        </Col>
        <Frame className="ss-revisions">
          {revisions.map(rev => (
            <div key={rev.name} className="ss-revision">
              <h3 className="cs-subhead">{rev.name}</h3>
              <div className="ss-revision-pair">
                <Fig file={rev.draft} alt={`${rev.name}, first round`} caption="First round" />
                <Fig file={rev.final} alt={`${rev.name}, final`} caption="Final" />
              </div>
            </div>
          ))}
        </Frame>
      </Section>
    </CaseStudy>
  );
}
