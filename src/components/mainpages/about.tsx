import React, { useEffect, useMemo, useRef, useState } from 'react';
import './about-style.css';
import { useScrollVisibility } from '../../hooks/useScrollVisibility';
import { getAssetPath } from '../../utils/assetUtils';
import { usePageMode } from '../../hooks/usePageMode';
import ExternalLink from '../page-components/ExternalLink';
import ContactButtons from '../page-components/ContactButtons';
import AboutStars, { burstAboutStars } from '../page-components/AboutStars';
import { Icon } from '../page-components/IconSprite';
import { useScrollReveal } from '../../hooks/useScrollReveal';

import { ICONS, socials } from '../../data/socials';

const ABOUT = '/pictures/portfolio-content_spring2026/05_ABOUT';
const CAPE_COD = { src: `${ABOUT}/capecod2026_pfp.jpg`, alt: 'Amy smiling on the rocks at Cape Cod at sunset' };
// The phone Polaroid's other shots, one per tap, in a fresh order each visit.
const SHOTS = [
  { file: 'bled', alt: 'Amy above Lake Bled, with the island church and mountains behind her' },
  { file: 'brooklynbridge', alt: 'Amy on the Brooklyn Bridge at night, the Manhattan skyline behind her' },
  { file: 'dafam', alt: 'Amy and her family in sunglasses in Santorini' },
  { file: 'ellie', alt: 'Amy hugging an orange and white cat' },
  { file: 'ferriswheel', alt: 'Amy in a red jacket on a Ferris wheel at night' },
  { file: 'gifford', alt: 'Amy taking a selfie with a calico cat at the Gifford Cat Shelter' },
  { file: 'grad', alt: "Amy in a graduation cap and gown holding a 'Go Huskies' chalkboard" },
  { file: 'greece', alt: 'Amy smiling beside bright pink bougainvillea' },
  { file: 'joehisashi', alt: 'Amy in front of posters for a Joe Hisaishi concert' },
  { file: 'mfa-v2', alt: 'Amy sitting in a patch of rainbow light on a gallery floor' },
  { file: 'sparkler', alt: 'Amy holding a lit sparkler' },
  { file: 'tjx', alt: 'Amy under silver TJX balloons' },
  { file: 'via', alt: 'Amy in front of the Via Separations sign' },
  { file: 'yosemite', alt: 'Amy at Tunnel View in Yosemite, with El Capitan behind her' }
].map(s => ({ src: `${ABOUT}/polaroid/${s.file}.jpg`, alt: s.alt }));

/** What fades in on scroll on phones. */
const REVEAL_PHONE = '.about-intro > p, .about-contacticon, .experience-title, .experience, .testimony';
const REVEAL_DESKTOP = '.about-intro > p, .about-contacticon, .experience-title, .experience';
const PHONE = '(max-width: 768px)';
const DESKTOP = '(min-width: 769px)';


export default function About() {
  usePageMode({ initial: true, flipAfterScroll: true });

  // The heading stays pinned and fades out once the page scrolls.
  const isH1Visible = useScrollVisibility(20);
  const containerRef = useRef<HTMLElement>(null);
  useScrollReveal(containerRef, REVEAL_PHONE, { query: PHONE });
  // On desktop the text rises in, each job's two sides slide together, and
  // the testimonies draw in one after another, left to right.
  useScrollReveal(containerRef, REVEAL_DESKTOP, { query: DESKTOP, stagger: 110, maxSteps: 5 });
  useScrollReveal(containerRef, '.testimony', { query: DESKTOP, stagger: 350 });

  // Phones only (the button is hidden on desktop). The photo is a Polaroid. It
  // develops slowly out of the dark when the page loads. A tap fires a flash
  // over the screen, swaps in the next shot, which develops the same way while
  // the print gives a shake, and throws the stars around it outward.
  const photoRef = useRef<HTMLButtonElement>(null);
  const shots = useMemo(() => {
    const rest = [...SHOTS];
    for (let i = rest.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [rest[i], rest[j]] = [rest[j], rest[i]];
    }
    return [CAPE_COD, ...rest];
  }, []);
  // Taps so far. It keys the image and the flash so each tap remounts them
  // and their animations start over from the first frame.
  const [takes, setTakes] = useState(0);
  const shot = takes % shots.length;
  // Load the next shot ahead of time so it is ready under the flash.
  useEffect(() => {
    new Image().src = getAssetPath(shots[(shot + 1) % shots.length].src);
  }, [shot, shots]);
  const flash = () => {
    setTakes(n => n + 1);
    const el = photoRef.current;
    if (!el) return;
    const r = el.getBoundingClientRect();
    burstAboutStars(r.left + r.width / 2, r.top + r.height / 2);
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    el.animate(
      [
        { rotate: '0deg' },
        { rotate: '-3deg', offset: 0.15 },
        { rotate: '2.5deg', offset: 0.35 },
        { rotate: '-1.5deg', offset: 0.55 },
        { rotate: '1deg', offset: 0.75 },
        { rotate: '0deg' }
      ],
      { duration: 1100, delay: 250, easing: 'ease-in-out' }
    );
    el.querySelector('.about-photo-star')?.animate(
      [{ rotate: '0deg', scale: 1 }, { rotate: '540deg', scale: 1.35, offset: 0.5 }, { rotate: '720deg', scale: 1 }],
      { duration: 850, easing: 'cubic-bezier(0.3, 0, 0.3, 1)', composite: 'add' }
    );
  };

  return (
    <main
      ref={containerRef}
      className="about-container"
      style={{
        backgroundImage: `url(${getAssetPath('/pictures/portfolio-content_spring2026/05_ABOUT/about-background-blank-v2.jpg')})`
      }}
    >
      <div className="about-band-m" aria-hidden="true" />
      <AboutStars />

      <div className="about-intro">
        <button
          type="button"
          ref={photoRef}
          className="about-photo-m"
          onClick={flash}
          aria-label="Take another photo of Amy"
        >
          <span className="about-photo-pic">
            <img
              key={takes}
              src={getAssetPath(shots[shot].src)}
              alt={shots[shot].alt}
              className="about-profile-image"
            />
          </span>
          <Icon id="i-star" className="about-photo-star" />
        </button>
        {takes > 0 && <span key={takes} className="about-flash-screen" aria-hidden="true" />}
        <p className="about-photo-hint" aria-hidden="true">
          Tap the photo to take another
        </p>
        <h1 style={{ opacity: isH1Visible ? 1 : 0 }}>Hello, I'm Amy!</h1>
        <p>
          I'm a <strong>Computer Science and Interaction Design</strong> major at{' '}
          <strong>Northeastern University</strong>, currently based in <strong>Boston</strong>. I
          grew up in New Jersey with my family and plan to settle in <strong>New York</strong> after
          graduation, though I'm open to relocating.
          <br /><br />
          I've been coding since middle school and I'm comfortable across software development, with
          hands-on <strong>full-stack</strong> experience in <strong>React and TypeScript</strong>. My
          passion is <strong>product design and user-centered work</strong>. I do my best thinking
          when I'm asking what a user needs and how each decision will affect them, and I want to see
          my work make <strong>a real difference for real people</strong>.
          <br /><br />
          I'm also a lifelong artist and still draw whenever I can. I work in both{' '}
          <strong>traditional and digital media</strong>, and I bring that to solving problems
          through <strong>creative, user-focused design</strong>.
          <br /><br />
          Thanks for visiting. Feel free to reach out!
        </p>

        <div className="about-contacticon">
          {socials.map(social => (
            <ExternalLink key={social.href} href={social.href}>
              <img src={getAssetPath(`${ICONS}/${social.icon}`)} alt={social.label} />
            </ExternalLink>
          ))}
          <div className="about-buttons">
            <ContactButtons />
          </div>
        </div>

        {/* <div className="resumes">
          <p>Download my Design Resume <a href="" target="_blank">here</a>!</p>
          <p>Download my CS Resume <a href={`${process.env.PUBLIC_URL}/pictures/portfolio-content_spring2026/05_ABOUT/EngAmy_CSResume_09292025.pdf`} target="_blank">here</a>!</p>
        </div> */}
      </div>

      <div className="about-inner-container">
        <div className="experience-container">
          <div className="experience-title">
            <h2>Experience</h2>
          </div>
          <div className="experience-inner-container">

            <div className="experience">
              <div className="experience-details">
                <h3>Code4Community</h3>
                <p>Product Designer</p>
              </div>
              <div className="experience-time-place">
                <p>Boston, MA</p>
                <p>January 2027 - Present</p>
              </div>
            </div>

            <div className="experience">
              <div className="experience-details">
                <h3>Sandbox NU</h3>
                <p>UX Designer for Sightline</p>
              </div>
              <div className="experience-time-place">
                <p>Boston, MA</p>
                <p>September 2026 - Present</p>
              </div>
            </div>

            <div className="experience">
              <div className="experience-details">
                <h3>NExT Consulting</h3>
                <p>Software Engineer & Product Designer</p>
              </div>
              <div className="experience-time-place">
                <p>Boston, MA</p>
                <p>January 2026 - April 2026</p>
              </div>
            </div>

            <div className="experience">
              <div className="experience-details">
                <h3>Engine Red Design Agency</h3>
                <p>Content Designer</p>
              </div>
              <div className="experience-time-place">
                <p>Boston, MA</p>
                <p>May 2025 - April 2026</p>
              </div>
            </div>

            <div className="experience">
              <div className="experience-details">
                <h3>Northeastern University Political Review (NUPR)</h3>
                <p>Layout Designer</p>
              </div>
              <div className="experience-time-place">
                <p>Boston, MA</p>
                <p>October 2024 - Present</p>
              </div>
            </div>

            <div className="experience">
              <div className="experience-details">
                <h3>Community Built Association (CBA)</h3>
                <p>Website Designer</p>
              </div>
              <div className="experience-time-place">
                <p>Remote</p>
                <p>March 2024 - January 2026</p>
              </div>
            </div>

            <div className="experience">
              <div className="experience-details">
                <h3>Northeastern University</h3>
                <p>DRC Notetaker</p>
              </div>
              <div className="experience-time-place">
                <p>Boston, MA</p>
                <p>September 2025 - December 2025</p>
              </div>
            </div>

            <div className="experience">
              <div className="experience-details">
                <h3>The TJX Companies, Inc. (Marshalls)</h3>
                <p>Graphic Design Co-op/Intern</p>
              </div>
              <div className="experience-time-place">
                <p>Framingham, MA</p>
                <p>January 2025 - June 2025</p>
              </div>
            </div>

            <div className="experience">
              <div className="experience-details">
                <h3>Scout (A Northeastern Student-led Design Agency)</h3>
                <p>Studio Team - Developer</p>
                <p>Playground Team - Designer</p>
              </div>
              <div className="experience-time-place">
                <p>Boston, MA</p>
                <p>January 2025 - May 2025</p>
                <p>September 2024 - December 2024</p>
              </div>
            </div>

            <div className="experience">
              <div className="experience-details">
                <h3>Burning Rose YDSA</h3>
                <p>Graphic Designer, Illustrator, and Layout Designer</p>
              </div>
              <div className="experience-time-place">
                <p>Boston, MA</p>
                <p>September 2024 - May 2025</p>
              </div>
            </div>

            <div className="experience">
              <div className="experience-details">
                <h3>Outlier AI</h3>
                <p>AI Writing Evaluator</p>
              </div>
              <div className="experience-time-place">
                <p>Remote</p>
                <p>May 2024 - September 2024</p>
              </div>
            </div>

            <div className="experience">
              <div className="experience-details">
                <h3>Kumon Learning Center</h3>
                <p>Teaching Assistant</p>
              </div>
              <div className="experience-time-place">
                <p>New Jersey</p>
                <p>August 2019 - August 2023</p>
              </div>
            </div>

            <div className="experience">
              <div className="experience-details">
                <h3>NJHEART (Helping Educate Anti-Racist Teachers)</h3>
                <p>Website Manager</p>
              </div>
              <div className="experience-time-place">
                <p>New Jersey</p>
                <p>January 2022 - June 2023</p>
              </div>
            </div>

            <div className="experience">
              <div className="experience-details">
                <h3>Steel City Codes</h3>
                <p>Project-based Java Summer Camp Volunteer Instructor</p>
              </div>
              <div className="experience-time-place">
                <p>New Jersey</p>
                <p>June 2022</p>
              </div>
            </div>

          </div>
        </div>

        <div className="experience-container">
          <div className="experience-title">
            <h2>Education</h2>
          </div>
          <div className="experience-inner-container">

            <div className="experience">
              <div className="experience-details">
                <h3>Northeastern University</h3>
                <p>Computer Science and Interaction Design</p>
                <p><span>GPA: 3.84/4.00</span></p>
              </div>
              <div className="experience-time-place">
                <p>Boston, MA</p>
                <p>September 2023 - May 2027</p>
              </div>
            </div>

            <div className="experience">
              <div className="experience-details">
                <h3>Hunterdon Central Regional High School</h3>
                <p><span>GPA: 3.90/4.00</span></p>
              </div>
              <div className="experience-time-place">
                <p>New Jersey</p>
                <p>September 2019 - June 2023</p>
              </div>
            </div>
          </div>
        </div>

        <div className="experience-container experience-container--testimonies">
          <div className="experience-title">
            <h2>Testimonies</h2>
          </div>
          <div className="testimonies-container">

            <div className="testimony">
              <div className="testimony-quote">
                <span className="quote-mark quote-mark--open" aria-hidden="true">“</span>
                <span className="quote-mark quote-mark--close" aria-hidden="true">”</span>
                <p>
                  It has been wonderful having Amy on our team. 
                  She is a <span>hard worker</span>, a resourceful 
                  <span> problem solver</span>, and a 
                  <span> skilled designer</span>... 
                  She has been a <span>go-getter</span> since day 
                  one and we have loved having her.
                </p>
              </div>
              <div className="testimony-name">
                <p>-Marshalls Creative Team</p>
              </div>
            </div>

            <div className="testimony">
              <div className="testimony-quote">
                <span className="quote-mark quote-mark--open" aria-hidden="true">“</span>
                <span className="quote-mark quote-mark--close" aria-hidden="true">”</span>
                <p>
                [Amy’s] work really shined, was executed at a very 
                professional level, and was refined, clean, and 
                solid.... She also demonstrated that <span>her work can 
                stand up against an established designer</span> on the team, 
                <span> even surpassing at times.</span>
                </p>
              </div>
              <div className="testimony-name">
                <p>-Marshalls Creative Manager</p>
              </div>
            </div>

            <div className="testimony">
              <div className="testimony-quote">
                <span className="quote-mark quote-mark--open" aria-hidden="true">“</span>
                <span className="quote-mark quote-mark--close" aria-hidden="true">”</span>
                <p>
                  Amy was a <span>fantastic team member</span>, continuously
                  seeking opportunities to deliver more value to the client.
                  Amy demonstrated <span>impressive adaptability and
                  capability</span> across both software engineering and
                  UI/UX product design.
                </p>
              </div>
              <div className="testimony-name">
                <p>-NExT Consulting Manager</p>
              </div>
            </div>

          </div>
        </div>
      </div>

    </main>
  );
} 