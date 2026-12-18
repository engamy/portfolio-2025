import React from 'react';
import './code-games-cs.css';
import CaseStudy, { Chips, Col, Frame, Section, Split, Terms, Video } from '../page-components/CaseStudy';
import ExternalLink from '../page-components/ExternalLink';
import { CODE } from './CodeGameLayout';

const REPO = 'https://github.com/engamy/pipe-fantasy';

const SECTIONS = [
  { id: 'overview', label: 'Overview' },
  { id: 'data', label: 'Data design' },
  { id: 'goo', label: 'How the goo flows' },
  { id: 'rules', label: 'Placing and scoring' },
  { id: 'testing', label: 'Testing' },
  { id: 'skills', label: 'Skills' }
];

const rules = [
  {
    term: 'Placing',
    text: 'A click places the first pipe in the queue on the clicked tile and removes it from the queue. Clicks do nothing on a tile with goo in it, on the starting pipe, outside the grid, or once the queue is empty. The next three pipes are always shown under the board, so the player can plan ahead.'
  },
  {
    term: 'Scoring',
    text: 'Each pipe the goo fills is worth 50 points, not counting the starting pipe. Placing a pipe over one that hasn’t been filled yet replaces it and costs 50, so the score can drop below zero.'
  }
];

const skills = [
  {
    term: 'Data design',
    text: 'Every rule of the game sits on a small set of structures, starting from a pipe defined as four booleans.'
  },
  {
    term: 'Functional programming',
    text: 'Most functions are recursion over lists or use the higher-order functions filter, ormap and andmap.'
  },
  {
    term: 'Collaboration',
    text: 'Built with my lab partner in one shared file, with a signature and purpose statement on each function.'
  }
];

// ---------- Pipe diagrams ----------
// A Pipe is four booleans: an opening on the top, bottom, left and right.

type Open = { t: boolean; b: boolean; l: boolean; r: boolean };

const PIPES: { name: string; open: Open }[] = [
  { name: 'Top-bottom', open: { t: true, b: true, l: false, r: false } },
  { name: 'Left-right', open: { t: false, b: false, l: true, r: true } },
  { name: 'Top-left', open: { t: true, b: false, l: true, r: false } },
  { name: 'Top-right', open: { t: true, b: false, l: false, r: true } },
  { name: 'Bottom-left', open: { t: false, b: true, l: true, r: false } },
  { name: 'Bottom-right', open: { t: false, b: true, l: false, r: true } },
  { name: 'Cross', open: { t: true, b: true, l: true, r: true } },
];

const S = 60;

type Side = 't' | 'b' | 'l' | 'r';

// One tile: a grey pipe, with green goo along the sides listed in `goo`.
// A cross pipe the goo went straight through only fills one direction.
const PipeTile: React.FC<{ open: Open; goo?: Side[]; x?: number; y?: number; mark?: string }> = ({
  open, goo = [], x = 0, y = 0, mark,
}) => {
  const c = S / 2;
  const end: Record<Side, [number, number]> = { t: [c, 0], b: [c, S], l: [0, c], r: [S, c] };
  const sides = (Object.keys(end) as Side[]).filter(side => open[side]);
  return (
    <g transform={`translate(${x} ${y})`}>
      <rect width={S} height={S} className={`pf-tile${mark ? ` pf-tile--${mark}` : ''}`} />
      {sides.map(side => (
        <line key={side} x1={c} y1={c} x2={end[side][0]} y2={end[side][1]} className="pf-pipe" />
      ))}
      <rect x={c - 10} y={c - 10} width={20} height={20} className="pf-pipe-hub" />
      {goo.map(side => (
        <line key={`g${side}`} x1={c} y1={c} x2={end[side][0]} y2={end[side][1]} className="pf-goo" />
      ))}
      {goo.length > 0 && <rect x={c - 4} y={c - 4} width={8} height={8} className="pf-goo-hub" />}
    </g>
  );
};

// The starting pipe, three pipes the goo has filled (it turns down at the
// bend and goes straight through the cross pipe), a bend it reaches next,
// and a pipe beside that bend with no opening facing it.
const FLOW: { col: number; row: number; open: Open; goo?: Side[]; mark?: string }[] = [
  { col: 0, row: 0, open: { t: false, b: false, l: false, r: true }, goo: ['r'], mark: 'start' },
  { col: 1, row: 0, open: { t: false, b: false, l: true, r: true }, goo: ['l', 'r'] },
  { col: 2, row: 0, open: { t: false, b: true, l: true, r: false }, goo: ['l', 'b'] },
  { col: 2, row: 1, open: { t: true, b: true, l: true, r: true }, goo: ['t', 'b'] },
  { col: 2, row: 2, open: { t: true, b: false, l: false, r: true } },
  { col: 3, row: 2, open: { t: true, b: true, l: false, r: false }, mark: 'blocked' },
];

const FlowDiagram: React.FC = () => (
  <svg className="gm-svg" viewBox={`0 0 ${S * 4} ${S * 3}`} aria-hidden="true">
    {Array.from({ length: 12 }).map((_, i) => (
      <rect key={i} x={(i % 4) * S} y={Math.floor(i / 4) * S} width={S} height={S} className="pf-empty" />
    ))}
    {FLOW.map(p => (
      <PipeTile key={`${p.col}-${p.row}`} open={p.open} goo={p.goo} x={p.col * S} y={p.row * S} mark={p.mark} />
    ))}
  </svg>
);

export default function CodePipeFantasyCasestudy() {
  return (
    <CaseStudy
      className="gm-casestudy pf-casestudy"
      theme={{ accent: '#2b7a3a', hero: '#1c271f', tint: '#b9ecba', deep: '#2b7a3a' }}
      sections={SECTIONS}
      title="Pipe Fantasy"
      subtitle="Implementing a timed puzzle game in Racket"
      heroMedia={<Video src={`${CODE}/pipefantasy-loop.mp4`} label="Pipe Fantasy gameplay: green goo flowing through placed pipes" />}
      meta={[
        { label: 'Timeline', value: 'Fall 2023' },
        { label: 'Course', value: 'Fundamentals of Computer Science I' },
        { label: 'Team', value: 'Me and my lab partner' },
        { label: 'Stack', value: 'Racket (Intermediate Student Language with lambda), 2htdp/image, 2htdp/universe' },
        { label: 'Code', value: <ExternalLink href={REPO}>GitHub repo</ExternalLink> }
      ]}
      outcome="A timed pipe-laying game with a live score, covered by 68 check-expect tests."
      impact="My lab partner and I built the whole game as pure functions over a handful of data definitions, written as recursion over lists and higher-order functions."
      skip={{ id: 'skills', label: 'Skip to the skills' }}
    >
      <Section id="overview">
        <Col>
          <h2>Overview</h2>
          <p>
            The board starts with one starting pipe already full of goo. Below the grid is a queue of
            incoming pipes, and clicking a tile places the next one there. After a short delay the goo
            starts flowing, one tile at a time, through whatever pipes it meets. The goal is to lay a
            path that keeps it flowing as long as possible.
          </p>
          <p>
            The round ends when the goo reaches the edge of the board or a pipe it can&rsquo;t enter.
          </p>
        </Col>
      </Section>

      <Section id="data">
        <Col>
          <h2>Data Design</h2>
          <p>
            Every pipe is a <code>Pipe</code> structure of four booleans, one per side, where{' '}
            <code>#true</code> means there&rsquo;s an opening. That one definition covers the seven
            pipes a player can place and the four starting pipes, which open on a single side.
          </p>
          <p>
            A placed pipe becomes a <code>GPipe</code>: the pipe plus its row and column, whether it
            has goo, the direction the goo entered, and whether a cross pipe can still take goo a
            second time. The <code>Grid</code> holds the list of placed pipes and how many have been
            replaced, a <code>GooFlow</code> holds the path the goo has taken and its current
            direction, and a <code>GameState</code> ties them together with the tick counter and the
            incoming queue.
          </p>
        </Col>
        <Frame>
          <figure className="gm-diagram">
            <svg className="gm-svg" viewBox={`0 0 ${PIPES.length * (S + 16)} ${S + 30}`} aria-hidden="true">
              {PIPES.map((p, i) => (
                <g key={p.name}>
                  <PipeTile open={p.open} x={i * (S + 16) + 8} y={0} />
                  <text x={i * (S + 16) + 8 + S / 2} y={S + 20} textAnchor="middle" className="pf-label">
                    {p.name}
                  </text>
                </g>
              ))}
            </svg>
            <p className="gm-note">The seven pipes a player can place.</p>
          </figure>
        </Frame>
      </Section>

      <Section id="goo">
        <Split
          text={
            <>
              <h2>How the Goo Flows</h2>
              <p>
                The game counts down 140 ticks before the goo moves, then moves it one tile every 28
                ticks. Each move looks at the tile the goo is heading into. The goo enters only if
                there is a pipe there with an opening facing back at it. Once inside, it carries
                straight on if the pipe allows, and otherwise turns the way the pipe bends.
              </p>
              <p>
                A cross pipe always passes goo straight through, and it can be filled a second time
                when the path crosses itself. The game stops when moving the goo forward would leave it
                where it is: there is no pipe ahead, or the pipe ahead doesn&rsquo;t open toward it.
              </p>
            </>
          }
        >
          <figure className="gm-diagram">
            <h4>Goo flowing through placed pipes</h4>
            <FlowDiagram />
            <p className="gm-note">
              Goo leaves the starting pipe (top left), turns down at the bend and goes straight through
              the cross pipe. It can enter the bend below next, but the pipe to that bend&rsquo;s right
              has no opening on its left side, so the flow would stop there.
            </p>
          </figure>
        </Split>
      </Section>

      <Section id="rules">
        <Col>
          <h2>Placing Pipes and Scoring</h2>
          <Terms terms={rules} />
        </Col>
      </Section>

      <Section id="testing">
        <Col>
          <h2>Structure and Testing</h2>
          <p>
            The whole game is one Racket file built around <code>big-bang</code>: one function draws
            the game state, one advances it on each tick, one handles mouse clicks, and one decides when
            to stop. Functions come with signatures and purpose statements, and most are written as
            recursion over lists or with <code>filter</code>, <code>ormap</code> and{' '}
            <code>andmap</code>.
          </p>
          <p>
            The file has 68 <code>check-expect</code> tests, covering placing and replacing pipes, the
            goo moving and turning, the stop condition, the tick handler and the score. Functions that
            depend on randomness or that only draw were left untested, as noted in the code.
          </p>
        </Col>
      </Section>

      <Section id="skills">
        <Col>
          <h2>Skills</h2>
          <Terms terms={skills} />
          <Chips
            items={['Racket', 'Functional programming', 'Data design', 'Recursion', 'Higher-order functions', 'Unit testing', 'Collaboration']}
          />
          <ul className="gm-links">
            <li>
              <ExternalLink href={REPO}>GitHub repo</ExternalLink>
            </li>
          </ul>
        </Col>
      </Section>
    </CaseStudy>
  );
}
