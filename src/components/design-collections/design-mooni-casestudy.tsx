import React, { useEffect } from 'react';
import './design-mooni-casestudy.css';
import CaseStudy, { Col, Figure, Frame, HeroImage, Pull, Section, Term } from '../page-components/CaseStudy';
import ImageCarousel, { CarouselImage } from '../page-components/ImageCarousel';
import { getAssetPath } from '../../utils/assetUtils';

// A group project. The two partners stay unnamed on this page: they are
// "a design partner" in captions, and their files are named partner-a/-b.
const MOONI = '/pictures/portfolio-content_spring2026/02_DESIGN/07_MOONI';
const img = (file: string) => `${MOONI}/${file}`;

const SECTIONS = [
  { id: 'overview', label: 'Overview' },
  { id: 'ideation', label: 'Ideation' },
  { id: 'direction', label: 'Direction' },
  { id: 'wordmark', label: 'Wordmark' },
  { id: 'research', label: 'Dressing room visits' },
  { id: 'interface', label: 'Kiosk interface' },
  { id: 'room', label: 'Building the room' },
  { id: 'first-round', label: 'First round' },
  { id: 'final', label: 'Final experience' },
  { id: 'next', label: 'What I would do next' },
  { id: 'takeaways', label: 'Takeaways' }
];

// Sampled from the initial branding sheet. Roles from the team's notes.
const palette = [
  { name: 'Midnight Zone', hex: '#310E5B', role: 'Main: backgrounds and the room' },
  { name: 'Deep Sea', hex: '#1F35A2', role: 'Main' },
  { name: 'Grape Jelly', hex: '#7829D7', role: 'Main' },
  { name: 'Pink Meanie', hex: '#BF44CB', role: 'Secondary accent' },
  { name: 'Moonshine', hex: '#FFFAAE', role: 'Accent and the wordmark' }
];

// The redesigned wordmarks, in the order we drew them. The uppercase try and
// the final follow below, with the reasons for each.
const wordmarks = [
  { file: 'wordmark-01-plain.png', alt: 'Plain lowercase "mooni" in a rounded sans' },
  { file: 'wordmark-02-clover.png', alt: '"mooni" with the two o\'s replaced by a large four-petal clover' },
  { file: 'wordmark-03-clover-i.png', alt: '"mooni" with a small clover floating over the i' },
  { file: 'wordmark-04-dome.png', alt: '"mooni" in a serif inside an outlined dome, with a clover over the i' },
  { file: 'wordmark-05-bell.png', alt: '"mooni" with a solid jellyfish bell over the n and its leg dropping into a tentacle' },
  { file: 'wordmark-06-outline.png', alt: '"mooni" with an outlined jellyfish bell curling over the end of the word' }
];

const photos = [
  { file: 'store-dressing-room-sign.jpg', alt: 'The dressing room entrance at Marshalls under a striped awning' },
  { file: 'store-small-room.jpg', alt: 'A narrow Marshalls dressing room with one mirror and a bench' },
  { file: 'store-bench.jpg', alt: 'The bench and wall hooks in the same small room' },
  { file: 'store-mirror-selfie.jpg', alt: 'Me taking a mirror photo inside the Marshalls dressing room' },
  { file: 'store-fitting-rooms.jpg', alt: 'The Burlington fitting room area with numbered doors and a rack of returns' },
  { file: 'store-booth-selfie.jpg', alt: 'Me in a Burlington fitting booth under shoplifting warning signs' }
];

const painPoints: Term[] = [
  { term: 'Hygiene and convenience', text: 'Trying on outfit after outfit is tiring, hot and unhygienic.' },
  { term: 'Physical mobility', text: 'Changing over and over is hard for anyone with limited mobility.' },
  {
    term: 'Customization',
    text: 'You can only judge the outfits you physically put on, which limits how many combinations you try.'
  }
];

const nextSteps: Term[] = [
  {
    term: 'Redesign the whole physical dressing room',
    text: "I spent most of my time on the things in the room that you interact with. The walls were generated with Claude and Gemini and don't look the way I want, and I would rebuild the rest of the space too: a seat that does something for you, or simply looks great, a more creative room shape and interior, and the holographic materials from our moodboard."
  },
  {
    term: 'Rework the kiosk UX',
    text: 'The switch to layering was a small change. With more time I would make putting on clothes far more intuitive, possibly with separate screens for choosing pieces and for layering them. Getting dressed works differently for different people, and I would research that across more audiences.'
  }
];

/** A numbered list for skimming, matching the Marshalls study. */
const NumberedTerms: React.FC<{ terms: Term[] }> = ({ terms }) => (
  <ol className="mn-numbered">
    {terms.map((t, i) => (
      <li key={String(t.term)}>
        <span className="mn-numbered-num" aria-hidden="true">{i + 1}</span>
        <div>
          <p className="mn-numbered-term">{t.term}</p>
          <p className="mn-numbered-text">{t.text}</p>
        </div>
      </li>
    ))}
  </ol>
);

type Slide = { file: string; name: string; mine: boolean; alt: string; line: string };

// The chip says who made the slide; the narration is what was said over it.
const toSlides = (slides: Slide[]): CarouselImage[] =>
  slides.map((slide, i) => ({
    id: i,
    src: getAssetPath(img(slide.file)),
    alt: slide.alt,
    title: slide.name,
    caption: slide.line,
    narration: slide.line,
    tag: slide.mine ? 'By me' : 'By my design partners',
    tagStrong: slide.mine
  }));

// My in-room images from the first round.
const firstRound = toSlides([
  {
    file: 'r1-08-box.jpg', name: 'The box', mine: true,
    alt: 'A frosted box full of clothes with a screen reading "drift in. take your time."',
    line: 'The box, where you drop the clothes you brought in.'
  },
  {
    file: 'r1-09-box-screen.jpg', name: 'Picking pieces', mine: true,
    alt: 'The box screen showing one selection per category',
    line: 'Picking pieces on the screen, one per category.'
  },
  {
    file: 'r1-10-mirror.jpg', name: 'The mirror', mine: true,
    alt: 'A woman at the mirror beside a glowing jellyfish lamp',
    line: 'The mirror, with the jellyfish lamp beside it.'
  },
  {
    file: 'r1-11-mirror-outfit.jpg', name: 'The outfit on you', mine: true,
    alt: 'The same woman, now shown in a yellow dress in the mirror',
    line: 'The outfit you picked, shown on you in the mirror.'
  }
]);

// The final presentation, slides 1 to 20 without the floor decal close-up.
// The app screens and closing slides that followed are left out.
const finalSlides = toSlides([
  {
    file: 'final-01.jpg', name: 'Title', mine: false,
    alt: 'Mooni title page with the line "make other mirrors jelly"',
    line: "Hi, we're Mooni."
  },
  {
    file: 'final-02.jpg', name: 'The problem', mine: false,
    alt: 'A dressing room floor covered in discarded clothes',
    line: "Picture yourself in a dressing room with an armful of clothes for your next occasion. It's messy, hot and dirty, with too few hooks, almost nowhere to sit and no place for your bag. For anyone with limited mobility, trying everything on is even harder."
  },
  {
    file: 'final-03.jpg', name: 'Mooni', mine: false,
    alt: 'Mooni pain points: hygiene and convenience, physical mobility, customization',
    line: 'So we made Mooni, retail technology for your dressing room and outfit experience. Here is what using a Mooni dressing room and mirror is like.'
  },
  {
    file: 'final-04.jpg', name: 'Sign in the window', mine: false,
    alt: 'A Mooni screen in a store window: dressing rooms available inside',
    line: "Walking past a store, you see a screen saying it has Mooni mirrors. You're curious, so you walk in."
  },
  {
    file: 'final-05.jpg', name: 'Follow the jellies', mine: false,
    alt: 'Jellyfish floor decals leading through a Uniqlo store',
    line: 'Inside, floor decals ask you to follow the jellies toward the Mooni dressing room.'
  },
  {
    file: 'final-07.jpg', name: 'The trail', mine: false,
    alt: 'The jellyfish trail winding between racks toward the back of the store',
    line: 'Intrigued, you keep following the jellies to the fitting rooms.'
  },
  {
    file: 'final-08.jpg', name: 'Fitting room entrance', mine: true,
    alt: 'Uniqlo fitting room entrance, "elevated with Mooni mirrors", with purple curtains',
    line: 'You arrive with everything you want to try on and see the fitting room is elevated with Mooni mirrors.'
  },
  {
    file: 'final-09.jpg', name: 'Inside the room', mine: true,
    alt: 'A dark purple fitting room with a wavy glowing mirror, a jellyfish lamp, the box and a "you\'re glowing" neon sign',
    line: 'Inside: a jellyfish lamp, a glowing sign, a little box and a funky-looking mirror.'
  },
  {
    file: 'final-10.jpg', name: 'Drift in', mine: true,
    alt: 'The box screen: "drift in. take your time. place your pieces in the box."',
    line: 'Drop your clothes into the box and tap "my pieces are in." The box scans every piece you put in it.'
  },
  {
    file: 'final-11.jpg', name: 'Step under the light', mine: true,
    alt: 'The box screen: "now, step under the light" for a quick body scan',
    line: 'The screen asks you to step under the light.'
  },
  {
    file: 'final-12.jpg', name: 'The scanner', mine: true,
    alt: 'The jellyfish lamp glowing above the mirror',
    line: 'Stand under the jellyfish lamp and tap "I\'m in place." The lamp scans your body, and the screen shows when it\'s done.'
  },
  {
    file: 'final-13.jpg', name: 'Scan complete', mine: true,
    alt: 'The screen listing the ten pieces in the box, ready to drag onto the body',
    line: 'Every piece you put in the box is now on the screen.'
  },
  {
    file: 'final-14.jpg', name: 'Layering a look', mine: true,
    alt: 'Five pieces dragged onto the body, listed top layer first with sizes',
    line: 'Choose the pieces you want on your body, then tap "try it on."'
  },
  {
    file: 'final-15.jpg', name: "You're glowing", mine: true,
    alt: 'The screen confirms the look is on the mirror, with a QR code to keep it',
    line: '"You\'re glowing." Look up and to the left.'
  },
  {
    file: 'final-16.jpg', name: 'First look', mine: true,
    alt: 'A woman in the mirror wearing the cardigan, green shirt and white trousers',
    line: 'There you are in the green shirt, cardigan and trousers.'
  },
  {
    file: 'final-17.jpg', name: 'Another look', mine: true,
    alt: 'The screen with a second set of pieces layered on',
    line: 'To try another outfit, deselect the last one and add the leather jacket and skirt.'
  },
  {
    file: 'final-18.jpg', name: 'Second look', mine: true,
    alt: 'The same woman in the mirror wearing the leather jacket and pleated skort',
    line: 'Tap "try it on" again, and the new outfit is on your body in the mirror.'
  },
  {
    file: 'final-19.jpg', name: 'Keep this look', mine: true,
    alt: 'The second look confirmed, with a QR code to save it',
    line: 'Love it? Keep the look, whether you plan to buy it or want to see that leather jacket in other outfits.'
  },
  {
    file: 'final-20.jpg', name: 'Saved to the app', mine: true,
    alt: 'A phone scanning the QR code to save the look',
    line: 'Scan the code, and the look opens in the Mooni app next to your closet of everything you have added.'
  }
]);

// Itim and Quicksand, the brand's faces, used only in the type specimens.
const BRAND_FONTS_HREF =
  'https://fonts.googleapis.com/css2?family=Itim&family=Quicksand:wght@400;600&display=swap';

export default function DesignMooniCasestudy() {
  useEffect(() => {
    if (document.querySelector(`link[href="${BRAND_FONTS_HREF}"]`)) return;
    const link = document.createElement('link');
    link.rel = 'stylesheet';
    link.href = BRAND_FONTS_HREF;
    document.head.appendChild(link);
  }, []);

  return (
    <CaseStudy
      className="mn-casestudy"
      theme={{ accent: '#7829D7', hero: '#310E5B', tint: '#FFFAAE', deep: '#310E5B' }}
      sections={SECTIONS}
      title="mooni"
      heroMedia={<HeroImage src={img('final-09.jpg')} alt={finalSlides[7].alt} />}
      meta={[
        { label: 'Timeline', value: 'Three weeks, Fall 2026' },
        { label: 'Role', value: 'Brand designer in a team of three' },
        { label: 'Course', value: 'ARTG 3460, Northeastern University' },
        { label: 'Tools', value: 'Figma, Photoshop, Illustrator, Gemini, Claude' },
        { label: 'Deliverable', value: '10–20-page presentation' }
      ]}
      outcome="Creating the branding for a completely reimagined dressing room experience"
      impact="With two other designers, I built the branding for a retail tech service that visualizes the clothes you want to try on, on your body, with one tap. I primarily worked on the branding and the physical space."
      skip={{ id: 'final', label: 'Skip to the final experience' }}
    >
      <Section id="overview">
        <Col>
          <h2>Overview</h2>
          <p>
            The brief was to design a brand experience for a service, real or fictional, and bring
            it to life through three activations: a message that introduces someone to the service,
            a physical space or event where the brand comes alive, and an online experience. The
            final deliverable was an in-person presentation walking through how the three worked
            together.
          </p>
          <p>
            For this brief, we created Mooni, a retail tech service that a clothing store brings in
            to redesign its dressing rooms. You drop everything you want to try into a box, choose
            the pieces you want to see, and the mirror shows them on your body without you changing.
            Outfits you like go to the Mooni app on your phone. The goal was to take the stress out of
            trying on clothes.
          </p>
          <p>
            I worked with two other designers. We built the brand together, then split the
            touchpoints: I made the images of the experience inside the dressing room and designed
            the kiosk interface.
          </p>
        </Col>
      </Section>

      <Section id="ideation">
        <Col>
          <h2>Ideation</h2>
          <p>
            Before we talked as a group, each of us made a moodboard on our own. Mine was bright and
            playful, one partner's was cool and dreamy, and the other's was purple and techy.
            Jellyfish and holographic foil turned up on two of the three.
          </p>
        </Col>
        <Frame cols={3} className="mn-boards">
          <Figure src={img('moodboard-amy.jpg')} alt="My moodboard: kawaii characters, chunky display type, stars and sunbursts" caption="Mine" />
          <Figure
            src={img('moodboard-partner-a.jpg')}
            alt="A partner's moodboard: rounded typefaces, jellyfish, a smart mirror, a dressing room and a blue palette"
            caption="A design partner's"
            className="mn-multiply"
          />
          <Figure
            src={img('moodboard-partner-b-v2.jpg')}
            alt="A partner's moodboard: a glowing jellyfish, holographic texture with black stars, and purple brand references"
            caption="Another design partner's"
            className="mn-multiply"
          />
        </Frame>
        <Col>
          <p>
            The concept started as a virtual wardrobe dress-up and split into two parts: a dressing
            room sold to stores, and an app that only works with that store's stock and saves the
            looks you try. The mirror would scan your body to help with fit, and the box would keep
            clothes from walking out. The audience was unisex, and the brand would sell beauty,
            fashion and personalization.
          </p>
          <p>
            For the feel, we wanted casual and friendly, with soft round shapes, minimal like the
            H&amp;M logo with more personality. A chameleon and a jellyfish came up as mascots, and
            the jellyfish stayed, along with a motto: everyone's jelly.
          </p>
          <p>
            The name list leaned on the moon: phases, crescent, lunation, moooon, illoom, daydream.
            The moon keeps changing phase, the way the clothes you wear and how you express yourself
            change over time. Some outfits cycle back around and some are new. We wanted the name
            to carry that idea without making the brand about moon phases, and Mooni came out of
            it.
          </p>
        </Col>
      </Section>

      <Section id="direction">
        <Col>
          <h2>Direction</h2>
          <p>
            The board we agreed on kept the jellyfish and the foil and added glowing smart mirrors,
            neon dressing rooms and deep sea color. From there we drew the first round of the
            brand: a rounded wordmark, the four-petal clover from a moon jelly's bell, rings, wavy
            tentacles and a palette named after the ocean.
          </p>
        </Col>
        <Frame>
          <Figure
            src={img('moodboard-team.jpg')}
            alt="The team moodboard: purple jellyfish, a smart mirror, neon fitting rooms, an octopus, holographic foil and a 'You Glow Girl' neon sign"
            caption="The moodboard we agreed on as a group"
          />
        </Frame>
        <Frame>
          <Figure
            src={img('branding-initial.jpg')}
            alt="Initial branding sheet: the mooni wordmark, Itim and Quicksand, a half-dome, the clover, rings, and five swatches with wavy stripes"
            caption="Our initial branding"
            className="mn-multiply"
          />
        </Frame>

        <Frame className="mn-spec">
          <h3 className="cs-subhead">Color</h3>
          <ul className="mn-palette">
            {palette.map(color => (
              <li key={color.hex} className="mn-swatch">
                <span className="mn-swatch-chip" style={{ backgroundColor: color.hex }} />
                <span className="mn-swatch-name">{color.name}</span>
                <span className="mn-swatch-hex">{color.hex}</span>
                <span className="mn-swatch-role">{color.role}</span>
              </li>
            ))}
          </ul>
        </Frame>

        <Frame className="mn-spec">
          <h3 className="cs-subhead">Type</h3>
          <div className="mn-type">
            <div className="mn-type-face mn-type-face--itim">
              <span className="mn-type-name">Itim</span>
              <span className="mn-type-role">Primary: headlines and screen titles</span>
              <span className="mn-type-sample">drift in. take your time.</span>
            </div>
            <div className="mn-type-face mn-type-face--quicksand">
              <span className="mn-type-name">Quicksand</span>
              <span className="mn-type-role">Secondary: body copy and labels</span>
              <span className="mn-type-sample">
                Our mirrors give in-store shoppers a new, easy way to try on clothing they love. No
                stress. No struggle. Just shop.
              </span>
            </div>
          </div>
        </Frame>
      </Section>

      <Section id="wordmark">
        <Col className="mn-center">
          <h2>Wordmark</h2>
          <p>
            Our first wordmark felt like a starting point, so I proposed redesigning it as a tight,
            solid black-and-white mark with a silhouette people would recognize.
          </p>
        </Col>
        <Frame className="mn-marks">
          {wordmarks.map((mark, i) => (
            <Figure key={mark.file} src={img(mark.file)} alt={mark.alt} caption={String(i + 1)} still className="mn-mark mn-multiply" />
          ))}
        </Frame>
        <Col>
          <p>
            We took number 5 to our professor, who pointed out that it was heavy on the right, where
            the bell sits. We tried an uppercase M to balance it.
          </p>
        </Col>
        <Frame className="mn-mark-solo">
          <Figure
            src={img('wordmark-07-uppercase.png')}
            alt='"Mooni" with an uppercase M and the solid bell'
            still
            className="mn-mark mn-multiply"
          />
        </Frame>
        <Col>
          <p>
            Then we went back to the lowercase. It felt low-key, which suited a calm brand, even with
            the extra weight on the right.
          </p>
        </Col>
        <Frame className="mn-mark-solo">
          <Figure
            src={img('wordmark-05-bell.png')}
            alt='Final lowercase "mooni" wordmark with the solid jellyfish bell and clover'
            caption="Final wordmark"
            still
            className="mn-mark mn-multiply"
          />
        </Frame>
      </Section>

      <Section id="research">
        <Col>
          <h2>Dressing Room Visits</h2>
          <p>
            Before making any images, I went to Marshalls and Burlington and photographed their
            dressing rooms. Mooni's pitch was to come in and redesign rooms like these, and they were
            tiny, cramped and hot. We already had a list of pain points, and after standing in those
            rooms it was clear to me which ones to lead with.
          </p>
        </Col>
        <Frame cols={3} className="mn-photos">
          {photos.map(photo => (
            <Figure key={photo.file} src={img(photo.file)} alt={photo.alt} />
          ))}
        </Frame>
        <Col>
          <h3 className="cs-subhead">Identified Pain Points</h3>
          <NumberedTerms terms={painPoints} />
        </Col>
        <Pull>Standing in real dressing rooms decided which pain points we led with.</Pull>
      </Section>

      <Section id="interface">
        <Col>
          <h2>Kiosk Interface</h2>
          <p>
            I designed the kiosk screens with Claude, working from our brand elements. It kept
            producing generic interfaces, so most of the work was reworking its output until the
            screens used Mooni's type, color and shapes.
          </p>
          <h3 className="cs-subhead">Round One</h3>
        </Col>
        <Frame cols={3}>
          <Figure src={img('screen-r1-welcome.jpg')} alt='Welcome screen: "drift in. take your time."' caption="Welcome" />
          <Figure src={img('screen-r1-pick.jpg')} alt="Picking one top and one bottom with arrows, sizes and a running look" caption="One piece per category" />
          <Figure src={img('screen-r1-glowing.jpg')} alt="You're glowing: the chosen pieces with a QR code to keep the look" caption="You're glowing" />
        </Frame>
        <Col>
          <p>
            Round one walked you through your pieces one category at a time: a top, a bottom or a
            full-body piece. Clothing is worn in layers, so the final switched to drag and drop. You
            drag pieces from your box onto your body, the list orders them top layer first, and you
            set a size for each before trying it on.
          </p>
        </Col>
        <Col>
          <h3 className="cs-subhead">Final Flow</h3>
        </Col>
        <Frame cols={3}>
          <Figure src={img('screen-r2-welcome.jpg')} alt='Welcome: "drift in. take your time."' caption="1. Drop your pieces in" />
          <Figure src={img('screen-r2-light.jpg')} alt='"now, step under the light."' caption="2. Step under the light" />
          <Figure src={img('screen-r2-scanned-v2.jpg')} alt="Scan complete, with every piece from the box listed" caption="3. Scan complete" />
          <Figure src={img('screen-r2-outfit1-v2.jpg')} alt="The first outfit layered on the figure" caption="4. Build a look" />
          <Figure src={img('screen-r2-layers.jpg')} alt="A second outfit with five layers" caption="5. Try another" />
          <Figure src={img('screen-r2-glowing-v2.jpg')} alt="You're glowing, with a QR code to keep the look" caption="6. Keep the look" />
        </Frame>
      </Section>

      <Section id="room">
        <Col>
          <h2>Building the Room</h2>
          <p>
            The room started in Photoshop, from one of my Burlington photos, with the booth painted
            dark. From there I built a rough composite of the lamp and box in the booth and gave it
            to Gemini as a reference to render into a realistic room. Gemini did much better working
            from a reference than inventing a scene on its own. For the final I regenerated the room
            around the wavy mirror and the jellyfish lamp, then placed the kiosk screens into each
            scene.
          </p>
        </Col>
        <Frame cols={2} className="mn-room">
          <Figure src={img('room-01-start.jpg')} alt="My Burlington booth photo with the walls painted dark purple" caption="Painting a Burlington booth" className="mn-multiply" />
          <Figure src={img('room-02-composite.jpg')} alt="A rough composite of the jellyfish lamp and the box in the Burlington booth, made as a reference for Gemini" caption="Composite for Gemini to render" className="mn-multiply" />
          <Figure src={img('room-03-round-one.jpg')} alt="The round-one room: a rounded mirror, the jellyfish lamp and the box" caption="Round one, with Gemini" />
          <Figure src={img('room-04-final-blank.jpg')} alt="The final room before screens: wavy mirror, jellyfish lamp and neon sign" caption="Final room, before the screens" />
        </Frame>
      </Section>

      <Section id="first-round">
        <Col>
          <h2>First Round</h2>
          <p>
            Once the branding was set, my part was the images that walk you through the room
            itself: putting your clothes in the box, using the screen, and seeing the outfit on
            yourself in the mirror. My partners made the walk-in images that lead from the street to
            the fitting room, which appear in the final below.
          </p>
          <p>
            Photoshop was not cooperating, and with the time we had I could not build every scene by
            hand. I generated parts of these images with Gemini and went through a lot of prompts to
            get the room to look the way I pictured it.
          </p>
        </Col>
        <Frame className="mn-show">
          <ImageCarousel images={firstRound} label="First round slides" narrated />
        </Frame>
        <Col>
          <h3 className="cs-subhead">Critique</h3>
          <p>
            Our professor called the presentation strong but disconnected. It was clear we had each
            worked separately and then put the pieces together. He also asked for more detail in the
            walkthrough.
          </p>
          <p>
            Out of that critique we also gave the jellyfish lamp a job. It became the scanner that
            reads your body before the mirror puts clothes on it.
          </p>
        </Col>
      </Section>

      <Section id="final">
        <Col>
          <h2>Final Experience</h2>
          <p>
            For the final, we set the whole walkthrough inside one Uniqlo so the story stayed
            cohesive, and I told it to the audience as if they were the shopper. My partners' images
            take you from the sign in the window along a trail of floor jellies to the fitting rooms,
            and I made everything from the fitting room entrance on, starting on page 7 and ending on
            page 19.
          </p>
          <p>
            Below is a shortened version of the final presentation.
          </p>
        </Col>
        <Frame className="mn-show">
          <ImageCarousel images={finalSlides} label="Final experience slides" narrated />
        </Frame>
      </Section>

      <Section id="next">
        <Col>
          <h2>What I Would Do Next</h2>
          <NumberedTerms terms={nextSteps} />
        </Col>
      </Section>

      <Section id="takeaways">
        <Col>
          <h2>Takeaways</h2>
          <p>
            I learned a lot about working with AI on this project, Gemini especially. It got me to
            scenes I could not have built by hand in three weeks, but only after many rounds of
            prompting. I learned to composite a reference image first, because Gemini is far better
            at building from a reference than inventing a room on its own. The interfaces Claude
            produced also needed heavy reworking before they felt like Mooni.
          </p>
          <p>
            I have worked in teams before, but this team was especially good at merging ideas into
            one brand experience. That came naturally to us, and it made the project fun. The first
            critique showed me that a brand experience holds together only when the story does.
          </p>
        </Col>
      </Section>
    </CaseStudy>
  );
}
