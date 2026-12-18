import React from 'react';
import './code-games-cs.css';
import CaseStudy, { Chips, Col, Frame, Section, Split, Terms, Video } from '../page-components/CaseStudy';
import ExternalLink from '../page-components/ExternalLink';
import { CODE } from './CodeGameLayout';

const REPO = 'https://github.com/engamy/minesweeper';

const SECTIONS = [
  { id: 'overview', label: 'Overview' },
  { id: 'neighbours', label: 'Neighbours and mine counts' },
  { id: 'flood-fill', label: 'The flood fill' },
  { id: 'testing', label: 'Testing' },
  { id: 'skills', label: 'Skills' }
];

const controls = [
  {
    term: 'Left-click',
    text: 'Uncovers a cell. A safe cell shows how many of the eight cells around it are mines, and a cell with no mines nearby opens the area around it.'
  },
  {
    term: 'Right-click',
    text: 'Places or removes a flag, drawn as an orange triangle, on a cell you think is a mine.'
  },
  {
    term: 'Ending',
    text: 'Uncovering a mine shows “YOU LOST”. Uncovering every safe cell shows “YOU WON”. There is no time limit.'
  }
];

const skills = [
  {
    term: 'Recursion',
    text: 'The flood fill is a recursive method on Cell that stops on its own at numbered and already uncovered cells.'
  },
  {
    term: 'Data modelling',
    text: 'Each cell keeps direct links to its neighbours, so after setup a cell never needs the grid again.'
  },
  {
    term: 'Testing randomness',
    text: 'A seeded Random makes mine placement predictable in tests while the real game stays random.'
  }
];

// ---------- Diagrams ----------
// A 5x5 example board. M is a mine; numbers are adjacent-mine counts.
// `open` marks the cells one click on the top-left corner uncovers.

const BOARD: (number | 'M')[][] = [
  [0, 0, 0, 1, 'M'],
  [0, 0, 1, 2, 2],
  [0, 0, 1, 'M', 1],
  [1, 1, 2, 1, 1],
  [1, 'M', 1, 0, 0],
];

const OPEN = new Set([
  '0-0', '0-1', '0-2', '0-3',
  '1-0', '1-1', '1-2', '1-3',
  '2-0', '2-1', '2-2',
  '3-0', '3-1', '3-2',
]);

// The game's own number colours (Cell.tileNum).
const NUM_CLASS: Record<number, string> = { 1: 'ms-n1', 2: 'ms-n2', 3: 'ms-n3' };

const FloodBoard: React.FC<{ after: boolean }> = ({ after }) => (
  <div className="gm-board ms-board" style={{ gridTemplateColumns: 'repeat(5, 1fr)' }}>
    {BOARD.flatMap((row, r) =>
      row.map((cell, c) => {
        const open = after && OPEN.has(`${r}-${c}`);
        const clicked = r === 0 && c === 0;
        return (
          <div
            key={`${r}-${c}`}
            className={`gm-tile ms-tile${open ? ' is-open' : ''}${clicked ? ' is-clicked' : ''}`}
          >
            {open && cell !== 0 && cell !== 'M' ? <span className={NUM_CLASS[cell] ?? 'ms-n4'}>{cell}</span> : ''}
          </div>
        );
      })
    )}
  </div>
);

const NeighbourBoard: React.FC = () => (
  <div className="gm-board ms-board" style={{ gridTemplateColumns: 'repeat(5, 1fr)' }}>
    {Array.from({ length: 25 }).map((_, i) => {
      const r = Math.floor(i / 5);
      const c = i % 5;
      const centre = r === 2 && c === 2;
      const near = !centre && Math.abs(r - 2) <= 1 && Math.abs(c - 2) <= 1;
      return (
        <div key={i} className={`gm-tile ms-tile${near ? ' is-near' : ''}${centre ? ' is-centre' : ''}`} />
      );
    })}
  </div>
);

export default function CodeMinesweeperCasestudy() {
  return (
    <CaseStudy
      className="gm-casestudy ms-casestudy"
      theme={{ accent: '#2a4fa8', hero: '#24242a', tint: '#f5c58c', deep: '#2a4fa8' }}
      sections={SECTIONS}
      title="Minesweeper"
      subtitle="Rebuilding a classic with a recursive flood fill"
      heroMedia={<Video src={`${CODE}/minesweeper.mp4`} label="Minesweeper gameplay: cells uncovering and flags being placed" />}
      meta={[
        { label: 'Timeline', value: 'Fall 2024' },
        { label: 'Course', value: 'Fundamentals of Computer Science II' },
        { label: 'Stack', value: 'Java SE 11, javalib world library, Tester library, Eclipse' },
        { label: 'Code', value: <ExternalLink href={REPO}>GitHub repo</ExternalLink> }
      ]}
      outcome="A playable Minesweeper in Java, with flagging, a recursive flood fill, and win and loss screens."
      impact="The board is a grid of cells that each hold links to their neighbours. That turns counting nearby mines and opening empty areas into short methods on a single cell."
      skip={{ id: 'skills', label: 'Skip to the skills' }}
    >
      <Section id="overview">
        <Col>
          <h2>Overview</h2>
          <p>
            A version of the classic Minesweeper, built in Java. The board starts fully covered, and
            every cell is either safe or a mine. It plays like the original.
          </p>
          <Terms terms={controls} />
        </Col>
      </Section>

      <Section id="neighbours">
        <Split
          text={
            <>
              <h2>Neighbours and Mine Counts</h2>
              <p>
                Each <code>Cell</code> decides whether it is a mine when it&rsquo;s created, with a 20%
                chance, so the number of mines varies from game to game.
              </p>
              <p>
                Once the grid exists, the game walks it once and gives every cell a list of its
                neighbours: up to eight, fewer along the edges and in the corners. From then on a cell
                never needs the grid again. Its number is a count of the mines in its own neighbour
                list.
              </p>
              <p>
                Numbers use the colours from the code: 1 is blue, 2 is green, 3 is red and anything
                higher is magenta.
              </p>
            </>
          }
        >
          <figure className="gm-diagram gm-diagram--fit">
            <h4>A cell and its eight neighbours</h4>
            <NeighbourBoard />
            <p className="gm-note">Every cell stores direct links to the cells around it.</p>
          </figure>
        </Split>
      </Section>

      <Section id="flood-fill">
        <Col>
          <h2>The Flood Fill</h2>
          <p>
            Clicking a cell calls <code>floodFill()</code> on it. A covered, unflagged cell uncovers
            itself, and if none of its neighbours are mines it calls <code>floodFill()</code> on each
            of them in turn.
          </p>
          <p>
            The recursion spreads through the connected empty area and stops at the numbered cells on
            its border. Cells that are already uncovered stop it too, so no cell is visited twice, and
            flagged cells are left alone. For the player, one click on an empty patch clears the whole
            patch instead of a dozen separate clicks.
          </p>
        </Col>
        <Frame>
          <figure className="gm-diagram">
            <div className="gm-flow">
              <h4 className="gm-flow-before-h">Before: one click on the top-left corner</h4>
              <div className="gm-flow-before">
                <FloodBoard after={false} />
              </div>
              <svg className="gm-flow-arrow" viewBox="0 0 48 24" aria-hidden="true">
                <path d="M2 12h40M32 4l10 8-10 8" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
              <h4 className="gm-flow-after-h">After: the empty area opens to its numbered edge</h4>
              <div className="gm-flow-after">
                <FloodBoard after />
              </div>
            </div>
            <p className="gm-note">
              Example 5 &times; 5 board with three mines. The empty cells in the bottom-right corner
              stay covered because the fill can&rsquo;t reach them through a numbered cell.
            </p>
          </figure>
        </Frame>
      </Section>

      <Section id="testing">
        <Col>
          <h2>Structure and Testing</h2>
          <p>
            <code>MinesweeperWorld</code> builds the grid, links the neighbours, handles clicks and
            checks for a win or a loss after each one. <code>Cell</code> holds a cell&rsquo;s state
            (mine, flagged, covered), draws its tile and runs the flood fill.
          </p>
          <p>
            The tests in <code>ExamplesMinesweeper</code> cover building the grid and the neighbour
            lists, counting nearby mines, drawing tiles and numbers, and the scene. Random mines are
            tested through a duplicate method that takes a seeded <code>Random</code>, so the result is
            predictable.
          </p>
        </Col>
      </Section>

      <Section id="skills">
        <Col>
          <h2>Skills</h2>
          <Terms terms={skills} />
          <Chips items={['Java', 'Object-oriented design', 'Recursion', 'Flood fill', 'Unit testing', 'javalib', 'Eclipse']} />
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
