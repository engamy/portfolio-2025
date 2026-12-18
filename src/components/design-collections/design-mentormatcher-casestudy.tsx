import React from 'react';
import './design-mentormatcher-casestudy.css';
import CaseStudy, { Chips, Col, Figure, Frame, HeroImage, Section, Split, Terms } from '../page-components/CaseStudy';

const MM = '/pictures/portfolio-content_spring2026/02_DESIGN/05_MENTORMATCHER';

const SECTIONS = [
  { id: 'overview', label: 'Overview' },
  { id: 'match-screen', label: 'The match screen' },
  { id: 'mentor-view', label: 'Mentors with several mentees' },
  { id: 'admin', label: 'The admin portal' },
  { id: 'build', label: 'The build' },
  { id: 'takeaways', label: 'Takeaways' }
];

const goals = [
  {
    term: 'Mentor capacity',
    text: 'A mentor can take more than one mentee, up to a maximum they set themselves.'
  },
  {
    term: 'Configuration',
    text: 'Admins get more control over how a matching round runs before anything is released.'
  },
  {
    term: 'Transparency',
    text: 'Mentors and mentees can see why they were paired, using the same scores the algorithm used.'
  }
];

// ---------- Matching algorithm diagram ----------
// Three mentors and four mentees with made-up scores, drawn once per stage:
// which pairs are pruned, how similar the rest are, and which pairs the
// assignment picks. The middle mentor takes two mentees to show capacity.

const MENTORS = [34, 84, 134];
const MENTEES = [22, 62, 106, 146];
const NODE_X = { mentor: 44, mentee: 296 };

const SCORES: Record<string, number> = {
  '0-0': 0.52, '0-1': 0.89, '0-2': 0.41,
  '1-0': 0.82, '1-1': 0.35, '1-3': 0.74,
  '2-1': 0.48, '2-2': 0.77, '2-3': 0.3,
};
const PRUNED = ['0-3', '1-2', '2-0'];
// Where along each pruned line its mark sits, so the three marks don't stack
// up where the lines cross in the middle.
const CUT_AT: Record<string, number> = { '0-3': 0.25, '1-2': 0.75, '2-0': 0.5 };
const MATCHED = ['0-1', '1-0', '1-3', '2-2'];

type Stage = 'prune' | 'score' | 'match';

const stages: { id: Stage; title: string; text: string }[] = [
  { id: 'prune', title: '1. Prune', text: 'Pairs that can’t work are removed first.' },
  {
    id: 'score',
    title: '2. Score',
    text: 'Every remaining pair is scored from survey answers. Thicker lines mean more similar answers.',
  },
  {
    id: 'match',
    title: '3. Assign',
    text: 'The Hungarian algorithm picks the best set of pairs, repeating until mentors reach capacity.',
  },
];

const edgePath = (key: string) => {
  const [m, e] = key.split('-').map(Number);
  return { x1: NODE_X.mentor + 12, y1: MENTORS[m], x2: NODE_X.mentee - 12, y2: MENTEES[e] };
};

const StageGraph: React.FC<{ stage: Stage }> = ({ stage }) => {
  const live = Object.keys(SCORES);
  return (
    <svg className="mm-algo-graph" viewBox="0 0 340 168" aria-hidden="true">
      {stage === 'prune' &&
        [...live, ...PRUNED].map(key => {
          const p = edgePath(key);
          const cut = PRUNED.includes(key);
          const t = CUT_AT[key] ?? 0.5;
          const mx = p.x1 + (p.x2 - p.x1) * t;
          const my = p.y1 + (p.y2 - p.y1) * t;
          return (
            <g key={key}>
              <line {...p} className={cut ? 'mm-edge mm-edge--cut' : 'mm-edge'} />
              {cut && (
                <path
                  className="mm-edge-x"
                  d={`M${mx - 6} ${my - 6} L${mx + 6} ${my + 6} M${mx + 6} ${my - 6} L${mx - 6} ${my + 6}`}
                />
              )}
            </g>
          );
        })}
      {stage === 'score' &&
        live.map(key => (
          <line
            key={key}
            {...edgePath(key)}
            className="mm-edge mm-edge--score"
            style={{ strokeWidth: 1 + SCORES[key] * 5, opacity: 0.25 + SCORES[key] * 0.75 }}
          />
        ))}
      {stage === 'match' &&
        live.map(key => (
          <line
            key={key}
            {...edgePath(key)}
            className={MATCHED.includes(key) ? 'mm-edge mm-edge--match' : 'mm-edge mm-edge--faint'}
          />
        ))}
      {MENTORS.map((y, i) => (
        <g key={`m${i}`}>
          <circle cx={NODE_X.mentor} cy={y} r={11} className="mm-node mm-node--mentor" />
          {stage === 'match' && (
            <text x={NODE_X.mentor - 20} y={y + 4} className="mm-node-cap" textAnchor="end">
              {i === 1 ? '2/2' : '1/1'}
            </text>
          )}
        </g>
      ))}
      {MENTEES.map((y, i) => (
        <circle key={`e${i}`} cx={NODE_X.mentee} cy={y} r={11} className="mm-node mm-node--mentee" />
      ))}
    </svg>
  );
};

const AlgorithmDiagram: React.FC = () => (
  <figure className="mm-algo">
    <div className="mm-algo-legend" aria-hidden="true">
      <span><i className="mm-dot mm-dot--mentor" />Mentors</span>
      <span><i className="mm-dot mm-dot--mentee" />Mentees</span>
    </div>
    {stages.map(stage => (
      <div key={stage.id} className="mm-algo-stage">
        <StageGraph stage={stage.id} />
        <div className="mm-algo-copy">
          <h4>{stage.title}</h4>
          <p>{stage.text}</p>
        </div>
      </div>
    ))}
    <figcaption>Illustrative example with made-up scores</figcaption>
  </figure>
);

export default function DesignMentorMatcherCasestudy() {
  return (
    <CaseStudy
      className="mm-casestudy"
      theme={{ accent: '#0b2266', hero: '#031c45', tint: '#cfe8d4', deep: '#0b2266' }}
      sections={SECTIONS}
      title="Mentor Matcher"
      subtitle="Designing and building transparent, capacity-aware matching"
      heroMedia={
        <HeroImage
          src={`${MM}/mm-mentee-round2.jpg`}
          alt="Mentee match screen showing the overall score and the three closest survey answers"
        />
      }
      meta={[
        { label: 'Timeline', value: 'About two weeks, January 2026' },
        { label: 'Role', value: 'UX Designer and Frontend Engineer on a five-person NExT Consulting team' },
        { label: 'Client', value: 'Khoury Staff Council, Northeastern University' },
        { label: 'Tools', value: 'Figma, TypeScript, React, Material UI' }
      ]}
      outcome="Mentor Matcher v2.0, with mentor capacity and match reasoning shown to mentors, mentees and admins."
      impact="I designed the match screens for all three roles in Figma, then built them in React. The second round of wireframes shipped nearly unchanged."
      skip={{ id: 'build', label: 'Skip to the build' }}
    >
      <Section id="overview">
        <Col>
          <h2>Overview</h2>
          <p>
            Mentor Matcher is a platform NExT Consulting built for the Khoury Staff Council. It runs
            the council's mentorship program, which pairs mentors with early-career Khoury staff for
            a semester to a year. The program used to run on Qooper.
          </p>
          <p>
            An earlier NExT team built v1.0, which generated matches with the Hungarian algorithm
            and let admins adjust them. Our five-person team picked it up for v2.0, with three goals
            from our kickoff with the client.
          </p>
          <Terms terms={goals} />
        </Col>
      </Section>

      <Section id="match-screen">
        <Col>
          <h2>The Match Screen</h2>
          <p>
            This is the screen a mentee or mentor sees once they have a match. In the first round, I
            grouped compatibility into categories (skills, personality and communication style),
            each with a score and tags, plus a button to request a new match.
          </p>
          <p>
            Between the two rounds we realized a mentee or mentor doesn't need that much detail
            about their match. They need a couple of things in common to start the conversation. So
            the second round cuts the screen down to the overall compatibility score and the three
            survey questions where the pair's answers were most similar, each with its own score.
            The matching algorithm scores every survey question, so these come straight from the
            data behind the match.
          </p>
        </Col>
        <Frame cols={2}>
          <Figure src={`${MM}/mm-mentee-round1.jpg`} alt="Mentee match screen, wireframe round 1" caption="Round 1: mentee view" />
          <Figure src={`${MM}/mm-mentee-round2.jpg`} alt="Mentee match screen, wireframe round 2" caption="Round 2: mentee view" />
        </Frame>
      </Section>

      <Section id="mentor-view">
        <Split
          text={
            <>
              <h3 className="cs-subhead">Mentors with More Than One Mentee</h3>
              <p>
                Version 2.0 lets a mentor take on several mentees across matching rounds, and lets
                one person be a mentor in one pairing and a mentee in another. The mentor view stacks
                one match per row, each with its own score and top questions, and labels which side
                of the pairing the viewer is on.
              </p>
              <p>
                I built the match reasoning on this screen: the circular score, the question cards
                with their progress bars, and the layout for multiple matches and dual roles.
              </p>
            </>
          }
        >
          <Figure
            src={`${MM}/mm-mentor-round2.jpg`}
            alt="Mentor match screen with three stacked matches, each labeled mentor or mentee"
            caption="Round 2: mentor view with several matches"
          />
        </Split>
      </Section>

      <Section id="admin">
        <Col>
          <h2>The Admin Matching Portal</h2>
          <p>
            Admins run the algorithm, then approve or reject each proposed pair before matches are
            released. The second round adds a capacity indicator beside every mentor, showing how
            many mentees they have against their maximum, and shows an approved pair as a single
            joined row.
          </p>
          <p>
            In the build, I added the capacity indicators, switched the mentor and mentee columns,
            fixed a bug when mentors changed their own maximum, and added a warning that tells admins
            when some people couldn't be matched and how many.
          </p>
        </Col>
        <Frame cols={2}>
          <Figure src={`${MM}/mm-admin-round1.jpg`} alt="Admin matching portal, wireframe round 1" caption="Round 1: admin matching portal" />
          <Figure src={`${MM}/mm-admin-round2.jpg`} alt="Admin matching portal, wireframe round 2" caption="Round 2: admin matching portal" />
        </Frame>
      </Section>

      <Section id="build">
        <Split
          text={
            <>
              <h2>The Build</h2>
              <p>
                Matching runs in three stages: it removes pairs that can't work, scores every
                remaining mentor and mentee from their survey answers, then assigns pairs with the
                Hungarian algorithm. In v2.0 the last step repeats until no more matches can be made,
                which is how a mentor ends up with more than one mentee.
              </p>
              <p>
                My part was the frontend for the match screens and the admin portal, wired to the
                Django REST API that serves the scores.
              </p>
              <Chips
                items={['React', 'TypeScript', 'Material UI', 'TanStack Query', 'Zustand', 'Django REST Framework', 'PostgreSQL', 'AWS']}
              />
            </>
          }
        >
          <AlgorithmDiagram />
        </Split>
      </Section>

      <Section id="takeaways">
        <Col>
          <h2>Takeaways</h2>
          <p>
            Designing the screens and then building them myself meant the wireframes had to hold up
            against real data. The top three questions on the match screen work because the
            algorithm already scores every question, so the design shows people the same numbers
            that produced their match.
          </p>
          <p>
            The match screen also taught me restraint. My first round showed everything we knew about
            a pair, and the second round shipped with far less. A screen needs only enough to get a
            mentoring relationship started, and every component I added had to earn that.
          </p>
        </Col>
      </Section>
    </CaseStudy>
  );
}
