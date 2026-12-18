import React, { Suspense, lazy } from 'react';
import './code-djoda-casestudy.css';
import { CODE, GameLinks, GameLink } from './CodeGameLayout';
import CaseStudy, { Chips, Col, Figure, Frame, HeroImage, Section, Split, Terms, Video } from '../page-components/CaseStudy';
import ExternalLink from '../page-components/ExternalLink';

// three.js and the 26 MB model only load on this page.
const SpineVis = lazy(() => import('./djoda/3dvis'));

const SHOTS = `${CODE}/djoda`;

const LINKS: GameLink[] = [{ label: 'GitHub repo', href: 'https://github.com/Scout-NU/djoda' }];

const SECTIONS = [
  { id: 'overview', label: 'Overview' },
  { id: 'spine', label: 'The 3D spine' },
  { id: 'how-it-works', label: 'How it works' },
  { id: 'landing', label: 'The landing page' },
  { id: 'skills', label: 'Skills and stack' },
];

const spineParts = [
  {
    term: 'Loading and motion',
    text: (
      <>
        The model is a glTF file loaded with Drei&rsquo;s <code>useGLTF</code> and rendered in a
        React Three Fiber <code>Canvas</code>. A <code>useFrame</code> hook turns it a little every
        frame, so it rotates slowly on its own, and <code>OrbitControls</code> lets visitors drag
        and zoom.
      </>
    ),
  },
  {
    term: 'Clicking a region',
    text: (
      <>
        Each region of the model shares a material, so a click reads the clicked mesh&rsquo;s
        material name and highlights every mesh with that name in Djoda yellow. Clicking the same
        region again clears it.
      </>
    ),
  },
  {
    term: 'The side panel',
    text: (
      <>
        The material name is also the key into three lookup tables: the region&rsquo;s name, a
        one-line summary and a longer description. With nothing selected, the panel shows
        instructions instead.
      </>
    ),
  },
  {
    term: 'Styling',
    text: (
      <>
        I styled the panel to match the rest of the site: cream cards with an offset block of colour
        behind each one, in Djoda&rsquo;s blue, pink and purple, under a heading with a blue
        highlight bar.
      </>
    ),
  },
];

export default function CodeDjodaCasestudy() {
  return (
    <CaseStudy
      className="dj-casestudy"
      theme={{ accent: '#3340c4', hero: '#1d1d20', tint: '#ecf170', deep: '#3340c4' }}
      sections={SECTIONS}
      title="Djoda"
      subtitle="An interactive 3D spine for a wellness startup"
      heroMedia={
        <HeroImage
          src={`${SHOTS}/djoda-hero.jpg`}
          alt="Djoda landing page hero: Corsey by Djoda over a photo of a chair"
        />
      }
      meta={[
        { label: 'Timeline', value: 'Spring 2025' },
        { label: 'Studio', value: 'Scout, Northeastern’s student-run design studio' },
        {
          label: 'Role',
          value: 'Front-end developer on a team of four: the landing page’s first half and the 3D spine section’s panel and styling',
        },
        { label: 'Stack', value: 'React, Three.js with React Three Fiber and Drei, CSS' },
      ]}
      outcome="A marketing site for Corsey, Djoda’s posture-tracking seat cover, built around a 3D spine visitors can explore."
      impact="We built the site in React from the designers’ Figma files, meeting with the client weekly to review progress and fold in feedback."
      skip={{ id: 'spine', label: 'Try the 3D spine' }}
    >
      <Section id="overview">
        <Split
          text={
            <>
              <h2>Overview</h2>
              <p>
                Djoda is a wellness technology startup, and Corsey is its first product: a smart
                seat cover that tracks posture. Through Scout, a team of four developers built
                Djoda&rsquo;s site from the designers&rsquo; Figma files.
              </p>
              <p>
                The site has a landing page, a product and pre-order page, a blog and an about page.
                The centrepiece of the landing page is an interactive 3D spine that visitors can
                rotate and click to learn about each region.
              </p>
              <p>
                I built the first half of the landing page (the hero, &ldquo;The Problem&rdquo;
                statistics, Common Spine Issues and the mission and product sections) and the side
                panel and styling of the spine section.
              </p>
            </>
          }
        >
          <Video src={`${CODE}/djoda.mp4`} label="Scrolling through the Djoda site" caption="Scrolling through the site" />
        </Split>
      </Section>

      <Section id="spine">
        <Col>
          <h2>The 3D Spine</h2>
          <p>
            This is the component from the site&rsquo;s repo, running here unchanged. Click a region
            of the spine to highlight it and read about it, click it again to clear it, and drag or
            scroll to move around the model.
          </p>
        </Col>
        <Frame className="dj-viewer-frame">
          <div className="dj-viewer" aria-label="Interactive 3D spine from the Djoda site">
            <Suspense fallback={<div className="dj-wait">Loading the 3D spine model&hellip;</div>}>
              <SpineVis />
            </Suspense>
          </div>
          <p className="dj-credit">
            3D model: &ldquo;
            <ExternalLink href="https://sketchfab.com/3d-models/spine-39ad9be7118d402ca7266fab01b75fed">Spine</ExternalLink>
            &rdquo; by Ruth Lilly Medical Library, IU School of Medicine, licensed under{' '}
            <ExternalLink href="http://creativecommons.org/licenses/by-nc-sa/4.0/">CC BY-NC-SA 4.0</ExternalLink>.
          </p>
        </Frame>
      </Section>

      <Section id="how-it-works">
        <Col>
          <h2>How the Spine Works</h2>
          <p>
            The spine is a React component built on Three.js. The model&rsquo;s material names act
            as the keys for both the highlight and the side panel copy, so one click updates both.
          </p>
          <Terms terms={spineParts} />
        </Col>
      </Section>

      <Section id="landing">
        <Split
          text={
            <>
              <h2>The Landing Page</h2>
              <p>
                I implemented the first half of the landing page, working from mid-fidelity to high
                fidelity. The hero introduces Corsey with More Info and Pre-Order buttons. &ldquo;The
                Problem&rdquo; shows three statistics on back pain and posture. Common Spine Issues is
                a row of scrolling chips. The mission and product sections pair each block of copy
                with a photo.
              </p>
            </>
          }
        >
          <Figure
            src={`${SHOTS}/djoda-chips-mission.jpg`}
            alt="Common Spine Issues chips above the Our Mission section"
            caption="Common Spine Issues and Our Mission"
          />
        </Split>
      </Section>

      <Section id="skills">
        <Col>
          <h2>Skills and Stack</h2>
          <p>
            Djoda was client work on a shared codebase. I turned Figma wireframes into React components,
            worked with 3D on the web through Three.js, and used Git to keep my work integrated with
            three other developers. Weekly meetings with the client set the requirements, and each
            round of feedback went into the next iteration.
          </p>
          <Chips
            items={[
              'React',
              'JavaScript (ES6+)',
              'Three.js',
              'React Three Fiber',
              'Drei',
              'CSS',
              'Figma',
              'Git',
              'Client collaboration',
            ]}
          />
          <div className="dj-links">
            <GameLinks links={LINKS} />
          </div>
        </Col>
      </Section>
    </CaseStudy>
  );
}
