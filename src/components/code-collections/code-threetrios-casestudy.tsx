import React from 'react';
import './code-threetrios-casestudy.css';
import { getAssetPath } from '../../utils/assetUtils';
import CaseStudy, { Chips, Col, Figure, Frame, Section, Split, Terms, Video } from '../page-components/CaseStudy';
import ExternalLink from '../page-components/ExternalLink';

const CODE = '/pictures/portfolio-content_spring2026/03_CODE';
const TT = `${CODE}/three-trios`;

const SECTIONS = [
  { id: 'overview', label: 'Overview' },
  { id: 'battle', label: 'How a battle works' },
  { id: 'architecture', label: 'Architecture' },
  { id: 'strategies', label: 'AI strategies' },
  { id: 'window', label: 'The game window' },
  { id: 'adapter', label: 'The adapter pattern' },
  { id: 'testing', label: 'Testing' },
  { id: 'skills', label: 'Skills and stack' }
];

const LINKS = [
  { label: 'Video code walkthrough', href: 'https://www.youtube.com/watch?v=vz4FiUyOoak' },
  { label: 'GitHub repo', href: 'https://github.com/engamy/three-trios' },
  { label: 'GitHub repo (adapter pattern)', href: 'https://github.com/engamy/three-trios-adapter' }
];

// ---------- Card and battle diagrams ----------

type Side = 'n' | 'e' | 's' | 'w';
type CardSpec = { n: string; e: string; s: string; w: string; owner: 'red' | 'blue'; hot?: Side[] };

const MiniCard: React.FC<{ card: CardSpec; label?: string }> = ({ card, label }) => (
  <div className={`tt-card tt-card--${card.owner}`} aria-label={label}>
    {(['n', 'w', 'e', 's'] as Side[]).map(side => (
      <span key={side} className={`tt-card-v tt-card-v--${side}${card.hot?.includes(side) ? ' is-hot' : ''}`}>
        {card[side]}
      </span>
    ))}
  </div>
);

// One row of three cells: the card Red plays, then two Blue cards to its east.
const battleSteps: { title: string; text: string; cells: CardSpec[] }[] = [
  {
    title: '1. Place',
    text: 'Red plays a card next to Blue. Its east value (7) faces Blue’s west value (4).',
    cells: [
      { n: '3', e: '7', s: '2', w: '5', owner: 'red', hot: ['e'] },
      { n: '2', e: '8', s: '6', w: '4', owner: 'blue', hot: ['w'] },
      { n: '5', e: '2', s: '4', w: '3', owner: 'blue' }
    ]
  },
  {
    title: '2. Flip',
    text: '7 beats 4, so the Blue card turns Red.',
    cells: [
      { n: '3', e: '7', s: '2', w: '5', owner: 'red' },
      { n: '2', e: '8', s: '6', w: '4', owner: 'red', hot: ['e'] },
      { n: '5', e: '2', s: '4', w: '3', owner: 'blue', hot: ['w'] }
    ]
  },
  {
    title: '3. Combo',
    text: 'The flipped card battles its own neighbours. 8 beats 3, so the chain keeps going.',
    cells: [
      { n: '3', e: '7', s: '2', w: '5', owner: 'red' },
      { n: '2', e: '8', s: '6', w: '4', owner: 'red' },
      { n: '5', e: '2', s: '4', w: '3', owner: 'red' }
    ]
  }
];

// ---------- Strategy diagrams ----------

// Flip strategy on a 3x3 board: how many cards one hand card would flip in
// each empty cell. X is a hole, R and B are cards already on the board.
const flipBoard: (string | number)[][] = [
  [1, 'B', 0],
  ['X', 2, 'B'],
  [0, 'R', 2]
];

const adapters = [
  {
    term: 'ModelAdapter',
    text: (
      <>
        Wraps our model and answers the provider&rsquo;s questions: whose turn it is, the game
        state, each hand, each cell and the scores. Their view expected the model to load its own
        board, so it takes the board and deck file paths and starts the game through our{' '}
        <code>ConfigureGame</code>.
      </>
    )
  },
  {
    term: 'ControllerAdapter',
    text: 'Receives clicks from the provider’s view and passes them to our controller, including the check that a player is clicking in their own window.'
  },
  {
    term: 'Card, cell, grid and player adapters',
    text: (
      <>
        Present our cards, cells and grid in the provider&rsquo;s shapes. <code>CardAdapter</code>{' '}
        extends our <code>PlayingCard</code> and implements their <code>GameCard</code>, so one
        object works on both sides.
      </>
    )
  },
  {
    term: 'Value and color enums',
    text: (
      <>
        <code>CardNumberAdapter</code> maps our <code>CardValue</code> to their{' '}
        <code>AttackValue</code>, and <code>CardColorAdapter</code> maps our R and B to their Red
        and Blue.
      </>
    )
  }
];

const ArchitectureDiagram: React.FC = () => (
  <figure className="tt-arch" aria-label="Diagram of the model, two controllers and two views">
    <div className="tt-arch-row tt-arch-row--views">
      <div className="tt-node tt-node--red">
        <strong>Red&rsquo;s window</strong>
        <span>TTSwingView</span>
      </div>
      <div className="tt-node tt-node--blue">
        <strong>Blue&rsquo;s window</strong>
        <span>TTSwingView</span>
      </div>
    </div>
    {/* Each view calls down to its own controller. */}
    <div className="tt-arch-conn" aria-hidden="true">
      <span className="tt-arr-pair"><i className="tt-arr tt-arr--down" /></span>
      <span className="tt-arch-label">ViewFeatures</span>
      <span className="tt-arr-pair"><i className="tt-arr tt-arr--down" /></span>
    </div>
    <div className="tt-arch-row">
      <div className="tt-node">
        <strong>TTController</strong>
        <span>Red: human or AI</span>
      </div>
      <div className="tt-node">
        <strong>TTController</strong>
        <span>Blue: human or AI</span>
      </div>
    </div>
    {/* Moves go down to the model; ModelFeatures callbacks come back up. */}
    <div className="tt-arch-conn" aria-hidden="true">
      <span className="tt-arr-pair">
        <i className="tt-arr tt-arr--down" />
        <i className="tt-arr tt-arr--up" />
      </span>
      <span className="tt-arch-label">
        Moves down,
        <br />
        ModelFeatures up
      </span>
      <span className="tt-arr-pair">
        <i className="tt-arr tt-arr--down" />
        <i className="tt-arr tt-arr--up" />
      </span>
    </div>
    <div className="tt-arch-row tt-arch-row--one">
      <div className="tt-node tt-node--model">
        <strong>ThreeTriosModel</strong>
        <span>Grid, hands, turns, battles, scoring</span>
      </div>
    </div>
    <div className="tt-arch-side">
      <div className="tt-node tt-node--small">
        <strong>Player</strong>
        <span>HumanPlayer or AIPlayer</span>
      </div>
      <div className="tt-node tt-node--small">
        <strong>ConfigureGame</strong>
        <span>Reads board and deck files</span>
      </div>
    </div>
  </figure>
);

const AdapterDiagram: React.FC = () => (
  <figure className="tt-adapter" aria-label="Diagram of how the adapters connect our code to the provider's view">
    <div className="tt-adapter-col">
      <h4>Our code</h4>
      <div className="tt-node tt-node--model">
        <strong>ThreeTriosModel</strong>
        <span>Our rules and state</span>
      </div>
      <div className="tt-node">
        <strong>TTController</strong>
        <span>Our turn handling and AI</span>
      </div>
    </div>
    <div className="tt-adapter-arrow" aria-hidden="true" />
    <div className="tt-adapter-col">
      <h4>Adapters</h4>
      <div className="tt-node tt-node--adapter">
        <strong>ModelAdapter</strong>
        <span>Implements their Model</span>
      </div>
      <div className="tt-node tt-node--adapter">
        <strong>ControllerAdapter</strong>
        <span>Implements their ThreeTriosController</span>
      </div>
      <div className="tt-adapter-small">
        <span>CardAdapter</span>
        <span>CellAdapter</span>
        <span>GridAdapter</span>
        <span>PlayerAdapter</span>
        <span>CardNumberAdapter</span>
        <span>CardColorAdapter</span>
      </div>
    </div>
    <div className="tt-adapter-arrow" aria-hidden="true" />
    <div className="tt-adapter-col">
      <h4>Provider&rsquo;s code</h4>
      <div className="tt-node tt-node--blue">
        <strong>TripleTriadView</strong>
        <span>Their Swing view, Blue&rsquo;s window</span>
      </div>
    </div>
  </figure>
);

export default function CodeThreeTriosCasestudy() {
  return (
    <CaseStudy
      className="tt-casestudy"
      theme={{ accent: '#2f6fb8', hero: '#1b1b2b', tint: '#faa0a0', deep: '#1b1b2b' }}
      sections={SECTIONS}
      title="Three Trios"
      subtitle="Architecting a two-player card game with AI opponents"
      heroMedia={<Video src={`${CODE}/threetrios-loop.mp4`} label="Three Trios game board mid-play" />}
      meta={[
        { label: 'Timeline', value: 'Fall 2024, Object-Oriented Design' },
        { label: 'Team', value: 'Built with a partner' },
        { label: 'Stack', value: 'Java 11, Java Swing, JUnit 4' },
        {
          label: 'Code',
          value: (
            <ul className="tt-meta-links">
              {LINKS.map(link => (
                <li key={link.href}>
                  <ExternalLink href={link.href}>{link.label}</ExternalLink>
                </li>
              ))}
            </ul>
          )
        }
      ]}
      outcome="A playable Red vs. Blue card game for human or AI players on configurable boards, covered by 98 JUnit tests."
      impact="The game is split into a model, views and controllers, with two AI strategies behind one interface. In the last assignment, another team's view ran on top of our model through a set of adapters."
      skip={{ id: 'architecture', label: 'Skip to the architecture' }}
    >
      <Section id="overview">
        <Split
          text={
            <>
              <h2>Overview</h2>
              <p>
                My partner and I built Three Trios in Java for our Object-Oriented Design course. It
                is a two-player game, Red vs. Blue, based on an older card game, Triple Triad. Every
                card has a value from 1 to A (10) on each of its four sides.
              </p>
              <p>
                On your turn you place a card on the grid, and it battles every adjacent opposing
                card. If your value is higher on the sides that face each other, the opposing card
                flips to your color. Whoever owns the most cards once the grid is full wins.
              </p>
              <p>
                Boards and decks are read from configuration files, so the same game runs on boards
                with holes, boards split into disconnected groups, or plain rectangles. Each player
                gets their own window, and either seat can be a human or one of two AI strategies.
              </p>
            </>
          }
        >
          <figure className="cs-figure cs-figure--still">
            <video
              src={getAssetPath(`${CODE}/threetrios.mp4`)}
              aria-label="Three Trios gameplay demo"
              controls
              muted
              playsInline
              preload="metadata"
            />
            <figcaption>Gameplay demo</figcaption>
          </figure>
        </Split>
      </Section>

      <Section id="battle">
        <Col>
          <h2>How a Battle Works</h2>
          <p>
            A card only ever compares the two values that face each other: its east side against a
            neighbour&rsquo;s west side, its north side against a neighbour&rsquo;s south side, and
            so on. When a card flips, it immediately battles its own neighbours too, so one move can
            set off a chain. In the model this is a recursive call: after each flip, the battle runs
            again from the flipped card&rsquo;s position.
          </p>
        </Col>
        <Frame cols={3} className="tt-battle">
          {battleSteps.map(step => (
            <div key={step.title} className="tt-battle-step">
              <div className="tt-battle-row">
                {step.cells.map((card, i) => (
                  <MiniCard key={i} card={card} />
                ))}
              </div>
              <h4>{step.title}</h4>
              <p>{step.text}</p>
            </div>
          ))}
        </Frame>
        <Col>
          <p className="cs-note">Highlighted values are the two sides being compared.</p>
        </Col>
      </Section>

      <Section id="architecture">
        <Split
          text={
            <>
              <h2>Architecture: Model, View, Controller</h2>
              <p>
                The model (<code>ThreeTriosModel</code>) owns the rules: the grid, both hands, whose
                turn it is, battles and scoring. Views only see it through{' '}
                <code>ReadonlyThreeTriosModel</code>, an interface with the observer methods and none
                of the ones that change state.
              </p>
              <p>
                Each player gets their own Swing view and controller. The controller holds a{' '}
                <code>Player</code>, either a <code>HumanPlayer</code> or an <code>AIPlayer</code>{' '}
                carrying a strategy, so the same controller code runs both. Command-line arguments
                pick what sits in each seat.
              </p>
              <p>
                Events travel through two small listener interfaces. The view calls the controller
                through <code>ViewFeatures</code> when a player selects or plays a card. The model
                calls back through <code>ModelFeatures</code> when a turn ends or the game is over,
                which is also what lets two AI players run a whole game against each other.
              </p>
              <p>
                Reading board and deck files moved out of the model into a{' '}
                <code>ConfigureGame</code> class. The model never needed file paths, and keeping
                setup there meant tests could build models without opening a Swing window for every
                one.
              </p>
            </>
          }
        >
          <ArchitectureDiagram />
        </Split>
      </Section>

      <Section id="strategies">
        <Col>
          <h2>AI Strategies</h2>
          <p>
            Both AI players use the Strategy pattern: one <code>Strategies</code> interface with a
            single method, <code>strategize()</code>, which returns a card from the hand and a row
            and column. The controller doesn&rsquo;t know which strategy it holds, so adding a third
            means writing one class.
          </p>
        </Col>
        <Frame cols={2} className="tt-strats">
          <div className="tt-strat">
            <h3 className="cs-subhead">Strategy 1: Flip the Most Cards</h3>
            <p>
              An exhaustive search: it tries every card in the hand in every empty cell and asks the
              model how many cards that move would flip. It keeps the highest count, then breaks ties
              by taking the cell closest to the top-left corner, then the upper row, then the lowest
              card in the hand.
            </p>
            <div className="tt-board" aria-label="Three by three board with flip counts in each empty cell">
              {flipBoard.flat().map((cell, i) => {
                const kind = cell === 'X' ? 'hole' : cell === 'R' ? 'red' : cell === 'B' ? 'blue' : 'empty';
                const best = i === 4;
                return (
                  <div key={i} className={`tt-bcell tt-bcell--${kind}${best ? ' is-best' : ''}`}>
                    {kind === 'empty' ? cell : ''}
                  </div>
                );
              })}
            </div>
            <p className="tt-diagram-note">
              Numbers are flips for one card. Two cells tie at 2; the middle one is closer to the
              top-left, so it wins.
            </p>
          </div>

          <div className="tt-strat">
            <h3 className="cs-subhead">Strategy 2: Take the Corners</h3>
            <p>
              A card in a corner exposes only two sides, so it&rsquo;s harder to flip. This strategy
              tries each card in each free corner and scores it by adding the two values that would
              face the board. It plays the highest total, and falls back to Strategy 1 once every
              corner is taken.
            </p>
            <div className="tt-corner" aria-label="A card in the top-left corner with its east and south values highlighted">
              <div className="tt-board tt-board--corner">
                <div className="tt-bcell tt-bcell--card">
                  <MiniCard card={{ n: '2', e: '9', s: 'A', w: '3', owner: 'red', hot: ['e', 's'] }} />
                </div>
                {Array.from({ length: 8 }).map((_, i) => (
                  <div key={i} className="tt-bcell tt-bcell--empty" />
                ))}
              </div>
              <p className="tt-corner-sum">
                East 9 + South A (10) = <strong>19</strong>
              </p>
            </div>
            <p className="tt-diagram-note">In the top-left corner only the east and south sides can be attacked.</p>
          </div>
        </Frame>
      </Section>

      <Section id="window">
        <Col>
          <h2>The Game Window</h2>
          <p>
            The Swing view paints each hand down the side and the grid in the middle: yellow cells
            are open, grey cells are holes, and played cards take their owner&rsquo;s color. The
            selected card gets a heavy outline. The controller shows a message if a player clicks in
            the other player&rsquo;s window or clicks the grid before choosing a card, and a dialog
            announces the winner and both scores at the end.
          </p>
        </Col>
        <Frame cols={2}>
          <Figure
            src={`${TT}/tt-midgame.jpg`}
            alt="Three Trios mid-game, Red with a card selected"
            caption="Mid-game, with a Red card selected"
          />
          <Figure
            src={`${TT}/tt-endgame.jpg`}
            alt="Both player windows at the end of a game with the winner dialog"
            caption="End of a game, Red wins 12 to 7"
          />
        </Frame>
      </Section>

      <Section id="adapter">
        <Col>
          <h2>The Adapter Pattern: Running Another Team&rsquo;s View</h2>
          <p>
            For the last part of the project, teams traded code. We sent our view to another team
            and received a provider team&rsquo;s view to run on top of our own model and controller.
            Their view expected their own interfaces: a <code>Model</code>, a{' '}
            <code>ThreeTriosController</code>, <code>GameCard</code>s with <code>AttackValue</code>s
            and <code>PlayerColor</code>s. None of our classes matched.
          </p>
          <p>
            We left both codebases as they were and wrote adapters: classes that implement the
            provider&rsquo;s interfaces and translate each call into ours. In the finished build, Red
            plays in our window and Blue plays in the provider&rsquo;s, both driven by the same game.
          </p>
        </Col>
        <Frame>
          <AdapterDiagram />
        </Frame>
        <Col>
          <Terms terms={adapters} />
          <p className="tt-after">
            Not everything lined up. The provider&rsquo;s view only asked for new data when someone
            clicked, so it fell behind after the AI moved. Our README documents the fix: a loop in
            the main method that refreshes both views until the game ends.
          </p>
        </Col>
      </Section>

      <Section id="testing">
        <Col>
          <h2>Testing</h2>
          <p>
            The project has 98 JUnit 4 tests across five test classes, covering the model&rsquo;s
            rules and input checks, the text view, the controller and the AI strategies.
          </p>
          <p>
            To prove the strategies look at every cell they should, we tested them against a mock
            model that writes down each hand index, row and column it is asked about. The test reads
            that transcript back and checks it.
          </p>
          <p>
            Some board and deck files exist only for tests, such as a board that is one move from the
            end, a board with an invalid number of holes, and a deck of very weak and very strong
            cards for checking the strategies.
          </p>
        </Col>
      </Section>

      <Section id="skills">
        <Col>
          <h2>Skills and Stack</h2>
          <p>
            I built Three Trios with a partner, and the last assignment brought in a second team.
            Writing adapters for the provider&rsquo;s view meant reading their interfaces closely
            enough to run their code on ours without changing either side.
          </p>
          <Chips
            items={[
              'Java 11',
              'Java Swing',
              'JUnit 4',
              'Model-View-Controller',
              'Strategy pattern',
              'Adapter pattern',
              'Listener interfaces',
              'Recursion',
              'Mock objects'
            ]}
          />
          <ul className="tt-links">
            {LINKS.map(link => (
              <li key={link.href}>
                <ExternalLink href={link.href} className="btn">
                  {link.label}
                </ExternalLink>
              </li>
            ))}
          </ul>
        </Col>
      </Section>
    </CaseStudy>
  );
}
