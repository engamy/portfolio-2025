import React from 'react';
import './design-cupnews-casestudy.css';
import CaseStudy, { Col, Figure, Frame, HeroImage, Pull, Section, Term } from '../page-components/CaseStudy';

const CUPNEWS = '/pictures/portfolio-content_spring2026/02_DESIGN/08_CUPNEWS';
const img = (file: string) => `${CUPNEWS}/${file}`;

const SECTIONS = [
  { id: 'overview', label: 'Overview' },
  { id: 'research', label: 'Researching Cup Noodles' },
  { id: 'hook', label: 'Finding the hook' },
  { id: 'anchors', label: 'Drawing the anchors' },
  { id: 'presentation', label: 'Final presentation' },
  { id: 'next', label: 'What I would do next' },
  { id: 'takeaways', label: 'Takeaways' }
];

// From the research copy: where people meet the brand.
const buyIt = [
  'Grocery and convenience stores',
  'Gas stations, dollar and value stores',
  'Campus stores and dining halls',
  'Vending machines, outside the US'
];

const eatIt = [
  'In the pantry, with the non-perishables',
  'Late nights studying, working or traveling',
  'A quick lunch break',
  'Anywhere with hot water or a microwave'
];

const pillars: Term[] = [
  { term: 'Convenience', text: 'Quick, portable, non-perishable, and nothing to clean up.' },
  { term: 'Craving', text: 'Salty, rich flavor. Taste is never traded for speed.' },
  { term: 'Accessible for all', text: 'Cheap, sold almost everywhere, and only needs hot water.' }
];

const nextSteps: Term[] = [
  {
    term: 'Redesign the Heat Cup',
    text: 'Make more design decisions on the microwave itself, and mock up the screen in the door so it looks like real glass with a picture behind it.'
  },
  {
    term: 'Give the anchors names and personalities',
    text: 'Decide who each anchor is, including their names and genders, and how they talk, then make character sheets with turnarounds, expressions and poses so they look the same in every episode.'
  },
  {
    term: 'Move the designs further from Cuphead',
    text: "I think they're cute as they are, but I would change their designs a little so they read as their own characters."
  }
];

/** A numbered list for skimming, matching the other case studies. */
const NumberedTerms: React.FC<{ terms: Term[] }> = ({ terms }) => (
  <ol className="cn-numbered">
    {terms.map((t, i) => (
      <li key={String(t.term)}>
        <span className="cn-numbered-num" aria-hidden="true">{i + 1}</span>
        <div>
          <p className="cn-numbered-term">{t.term}</p>
          <p className="cn-numbered-text">{t.text}</p>
        </div>
      </li>
    ))}
  </ol>
);

/** The gold bars from the cup's rim, drawn in CSS. */
const Rim: React.FC = () => <div className="cn-rim" aria-hidden="true" />;

export default function DesignCupnewsCasestudy() {
  return (
    <CaseStudy
      className="cn-casestudy"
      theme={{ accent: '#D92128', hero: '#C2532F', tint: '#F6D7A3', deep: '#9E2A1B', panel: '#F8F6F1' }}
      sections={SECTIONS}
      title="Cup News"
      heroMedia={
        <HeroImage
          src={img('page-1-cup-news.jpg')}
          alt="The Cup News page: the Cup News logo, a short description of the show, and the two cup-noodle anchors cheering in red linework"
        />
      }
      meta={[
        { label: 'Timeline', value: 'Two weeks, Fall 2026: one for research, one for the brand extension' },
        { label: 'Role', value: 'Solo: research, illustration and brand extension' },
        { label: 'Course', value: 'ARTG 3460, Northeastern University' },
        { label: 'Tools', value: 'Krita, Photoshop, Illustrator' },
        { label: 'Deliverable', value: 'Four-page 11x17 printed presentation' }
      ]}
      outcome="A daily cartoon that runs about as long as your noodles take to cook"
      impact="I researched Nissin's Cup Noodles and extended the brand into Cup News, a short daily news cartoon hosted by two cup-noodle anchors that you watch on the cup, in the microwave and on your phone."
      skip={{ id: 'presentation', label: 'Skip to the final presentation' }}
    >
      <Section id="overview">
        <Col>
          <h2>Overview</h2>
          <p>
            The assignment came in two halves. First, research an existing brand: where people come
            across it, what it stands for and how it talks. Then use that research to design a
            brand extension and present its touchpoints on printed 11x17 pages.
          </p>
          <p>
            I chose Nissin's Cup Noodles. My extension is Cup News, a cartoon that posts every day
            and runs for about as long as it takes to cook and eat a cup. Two cup-noodle anchors
            report the funniest, weirdest and most oddly specific stories from around the world.
          </p>
        </Col>
      </Section>

      <Section id="research">
        <Col>
          <h2>Researching Cup Noodles</h2>
          <p>I started with a mind map of everything I associated with the brand.</p>
        </Col>
        <Frame className="cn-mindmap">
          <Figure
            src={img('mind-map-v3.jpg')}
            alt="Hand-drawn mind map with Cup Noodles at the center, branching to fast, taste, distinct, accessible and students, each with notes such as 2 min, bold broth, yellow line pattern on packaging and only needs hot water"
            caption="My mind map of the Cup Noodles brand"
            className="cn-multiply"
          />
        </Frame>

        <Col>
          <h3 className="cs-subhead">Touchpoints</h3>
          <p>
            Cups are sold one at a time or in 24-packs, so you either eat one when you need it or
            stock up for a stretch of late nights.
          </p>
          <div className="cn-touch">
            <div className="cn-touch-box">
              <h4 className="cn-touch-head">Where you buy it</h4>
              <ul>
                {buyIt.map(item => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            </div>
            <div className="cn-touch-box">
              <h4 className="cn-touch-head">Where you eat it</h4>
              <ul>
                {eatIt.map(item => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            </div>
          </div>
        </Col>
        <Frame className="cn-proof">
          <Figure
            src={img('research-shelf.jpg')}
            alt="A visitor looking up at a wall stacked floor to ceiling with Cup Noodles in every flavor"
            className="cn-proof-wide"
          />
          <Figure
            src={img('research-cup-egg.jpg')}
            alt="A Cup Noodles cup on an orange ground, with noodles lifted on a fork beside a soft-boiled egg and scallions"
          />
          <Figure
            src={img('research-cup-fork.jpg')}
            alt="A Cup Noodles cup on an orange cloth with bok choy and garlic, noodles twirled on a fork"
          />
        </Frame>

        <Col>
          <div className="cn-ritual">
            <Rim />
            <div className="cn-ritual-body">
              <p className="cn-ritual-figure">
                2<span>min</span>
              </p>
              <p className="cn-ritual-text">
                Hot water and two minutes, every time. The cup is the bowl, and the red lettering and
                yellow rim pattern make it easy to spot on any shelf.
              </p>
            </div>
            <Rim />
          </div>
        </Col>

        <Col>
          <h3 className="cs-subhead">Brand Pillars</h3>
          <NumberedTerms terms={pillars} />
          <p className="cn-mission">
            <strong>Mission:</strong> Give anyone access to a satisfying, delicious meal.
          </p>
          <p>
            <strong>Vision:</strong> Create a world where a good meal is never out of reach.
          </p>

          <h3 className="cs-subhead">Voice and Tone</h3>
          <div className="cn-voice">
            <div>
              <p className="cn-voice-setting">In formal settings</p>
              <p className="cn-voice-word">Bold</p>
              <p className="cn-voice-text">Confident in the value of what it sells.</p>
            </div>
            <div>
              <p className="cn-voice-setting">In casual settings</p>
              <p className="cn-voice-word">Self-aware</p>
              <p className="cn-voice-text">It embraces being cheap but tasty.</p>
            </div>
          </div>
          <p>
            Online, the tone is playful and very current: hashtags, casual captions, TikTok
            recipes, collaboration announcements and partnerships with colleges and dorms.
          </p>
        </Col>
        <Frame cols={2} className="cn-proof-pair">
          <Figure
            src={img('research-website-v2.jpg')}
            alt="The Cup Noodles Chicken product page, listing flavors and noting it cooks in 2:15 minutes"
            caption="The product page: cooks in 2:15"
          />
          <Figure
            src={img('research-reel-v2.jpg')}
            alt="An Instagram ad from Cup Noodles with the line 'Do you. Eat cup.'"
            caption="An Instagram ad: “Do you. Eat cup.”"
            className="cn-phone"
          />
        </Frame>
      </Section>

      <Section id="hook">
        <Col>
          <h2>Finding the Hook</h2>
          <p>
            I looked for pain points in the process of making a cup. I love Cup Noodles, and I know I
            get bored during the two minutes it cooks. I usually start scrolling on my phone. The
            brand had nothing for that wait, so I built Cup News inside it: a cartoon short enough
            to finish before your noodles do.
          </p>
        </Col>
        <Pull>The wait was a gap in the experience, and people were already filling it with their phones.</Pull>
      </Section>

      <Section id="anchors">
        <Col>
          <h2>Drawing the Anchors</h2>
          <p>
            The look came from Cuphead and its 1930s rubber-hose cartoon style, which I had in mind
            while thinking about Cup Noodles. I worked out the anchors in pen first; one note on the
            page reads "talks w/ his chopsticks."
          </p>
        </Col>
        <Frame cols={2} className="cn-start">
          <Figure
            src={img('cuphead-promo.png')}
            alt="Official Cuphead promotional art: Cuphead and Mugman, two cup-headed cartoon characters, under the title 'Cuphead: Don't Deal With the Devil'"
            caption={
              <>
                Cuphead promotional art, via{' '}
                <a href="https://en.wikipedia.org/wiki/Cuphead" target="_blank" rel="noopener noreferrer">
                  Wikipedia
                </a>
              </>
            }
            still
          />
          <Figure
            src={img('sketches.jpg')}
            alt="Pen sketches of the cup-noodle anchors: a waving cup with steam and chopsticks, a nervous cup labeled 'talks with his chopsticks', and a cup holding a microphone and making a peace sign"
            caption="My early sketches in pen"
            className="cn-multiply"
          />
        </Frame>
        <Col>
          <p>
            I redrew them in Krita with a pen and tablet, then colored the linework in the brand's
            red, black and orange, plus white for colored backgrounds.
          </p>
        </Col>
        <Frame className="cn-ways">
          <Figure src={img('duo-red.png')} alt="The two anchors in red linework" caption="Red" still className="cn-way" />
          <Figure src={img('duo-black.png')} alt="The two anchors in black linework" caption="Black" still className="cn-way" />
          <Figure src={img('duo-orange.png')} alt="The two anchors in orange linework" caption="Orange" still className="cn-way" />
          <Figure src={img('duo-white.png')} alt="The two anchors in white linework on orange" caption="White" still className="cn-way cn-way--dark" />
        </Frame>
        <Col>
          <p>The same characters became an episode frame and a sticker.</p>
        </Col>
        <Frame cols={2} className="cn-pieces">
          <Figure
            src={img('episode-frame.png')}
            alt="Episode frame: the two anchors at a news desk, a Breaking tag, and a Cup News lower-third reading Biggest story yet, over a video player bar at 0:14 of 2:15"
            caption="Episode frame"
            still
            className="cn-piece"
          />
          <Figure
            src={img('sticker-linework.png')}
            alt="Sticker artwork: one anchor in a circle, holding a microphone and looking up"
            caption="Sticker artwork"
            still
            className="cn-piece"
          />
        </Frame>
        <Col>
          <h3 className="cs-subhead">Wordmark</h3>
          <p>
            I made the wordmark in Illustrator. Cup Noodles has no W, so I looked into the typeface
            its logo uses and altered it to draw one.
          </p>
        </Col>
        <Frame className="cn-logos">
          <Figure src={img('logo-cup-noodles.png')} alt="The Cup Noodles logo" caption="Cup Noodles" still className="cn-logo" />
          <Figure src={img('logo-cup-news.png')} alt="The Cup News logo in the same lettering" caption="Cup News" still className="cn-logo" />
        </Frame>
      </Section>

      <Section id="presentation">
        <Col>
          <h2>Final Presentation</h2>
          <p>
            Four printed 11x17 pages: the show, then each way to watch it. I built the Heat Cup in
            Photoshop from a microwave image I found online and the phone from a YouTube screenshot.
            The code on the cup is a mockup and doesn't scan.
          </p>
        </Col>
        <Frame className="cn-pages">
          <Figure
            src={img('page-1-cup-news.jpg')}
            alt="Page one: the Cup News logo, a description of the show, and the two anchors cheering"
          />
          <Figure
            src={img('page-2-cup-back.jpg')}
            alt="Page two: the back of a Cup Noodles cup with a Cup News logo and code added above the directions, beside the headline 'Today's episode is already up.'"
          />
          <Figure
            src={img('page-3-heat-cup.jpg')}
            alt="Page three: a white microwave wrapped in the noodle pattern, its door screen playing Cup News, beside the headline 'Do you. Heat cup.' and three steps: heat, watch, enjoy"
          />
          <Figure
            src={img('page-4-phone.jpg')}
            alt="Page four: a hand holding a phone playing the Cup News episode on YouTube, a round Cup News sticker, and the headline 'Where you go, we go.' Commenter names are blurred."
          />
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
            This project showed me that I design best from a gap in an experience that already
            exists. I eat Cup Noodles often and know how boring the wait is, and the research showed
            that the two minutes are part of every cup and that the brand had nothing in them.
            Building from my own experience and from evidence about the brand gave the idea
            something solid to stand on, and it made every touchpoint easier to justify.
          </p>
        </Col>
      </Section>
    </CaseStudy>
  );
}
