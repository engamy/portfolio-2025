import React from 'react';
import './code-coopalytics-casestudy.css';
import { CODE, GameLinks, GameLink } from './CodeGameLayout';
import CaseStudy, { Chips, Col, Figure, Frame, HeroImage, Section, Split, Terms, Video } from '../page-components/CaseStudy';

const SHOTS = `${CODE}/coopalytics`;

const LINKS: GameLink[] = [
  { label: 'Video demo and walkthrough', href: 'https://www.youtube.com/watch?v=rf_tmN-ASdk' },
  { label: 'GitHub repo', href: 'https://github.com/kanghosaeyo/Coopalytics' },
];

const SECTIONS = [
  { id: 'overview', label: 'Overview' },
  { id: 'architecture', label: 'Architecture' },
  { id: 'data-model', label: 'Data model' },
  { id: 'analytics', label: 'What I built' },
  { id: 'skills', label: 'Skills and stack' },
];

const roles = [
  { term: 'Students', text: 'Browse and apply to positions, and track their applications.' },
  { term: 'Advisors', text: 'Follow their advisees’ progress and placement trends.' },
  { term: 'Employers', text: 'Post positions and review applicants.' },
  { term: 'Admins', text: 'Moderate postings, manage accounts, and look at diversity and platform metrics.' },
];

// ---------- Diagrams ----------

const TIERS = [
  { name: 'Streamlit app', detail: 'Python pages for each role', port: 'web-app · port 8501' },
  { name: 'Flask REST API', detail: 'Routes grouped by table', port: 'web-api · port 4000' },
  { name: 'MySQL database', detail: '13 tables, seeded with sample data', port: 'coopalytics-db · port 3306' },
];

const Architecture: React.FC = () => (
  <figure className="cp-diagram">
    <div className="cp-tiers">
      {TIERS.map((tier, i) => (
        <React.Fragment key={tier.name}>
          {i > 0 && (
            <div className="cp-link" aria-hidden="true">
              <span>{i === 1 ? 'HTTP requests' : 'SQL queries'}</span>
            </div>
          )}
          <div className="cp-tier">
            <strong>{tier.name}</strong>
            <span>{tier.detail}</span>
            <code>{tier.port}</code>
          </div>
        </React.Fragment>
      ))}
    </div>
    <figcaption>Each tier runs in its own Docker container, started together with Docker Compose.</figcaption>
  </figure>
);

// Relationship tables join the two main entities, users and co-op
// positions, and carry the data about that relationship.
const RELATIONS: { left: string; table: string; carries: string; right: string }[] = [
  { left: 'Student', table: 'workedAtPos', carries: 'dates, company rating', right: 'Co-op position' },
  { left: 'Student', table: 'viewsPos', carries: 'saved preference', right: 'Co-op position' },
  { left: 'Employer', table: 'createsPos', carries: 'who posted it', right: 'Co-op position' },
  { left: 'Student', table: 'appliesToApp', carries: 'links a student to an application', right: 'Application' },
  { left: 'Employer', table: 'reviewsApp', carries: 'review flag', right: 'Application' },
  { left: 'Student', table: 'advisor_advisee', carries: 'advisor flag', right: 'Advisor' },
  { left: 'Student', table: 'skillDetails', carries: 'proficiency level', right: 'Skill' },
];

const DataModel: React.FC = () => (
  <figure className="cp-diagram">
    <h4>How the tables connect</h4>
    <div className="cp-rel-list">
      {RELATIONS.map(r => (
        <div key={r.table} className="cp-rel">
          <span className="cp-entity">{r.left}</span>
          <span className="cp-bridge">
            <code>{r.table}</code>
            <small>{r.carries}</small>
          </span>
          <span className="cp-entity">{r.right}</span>
        </div>
      ))}
    </div>
    <figcaption>
      Students, advisors and employers all live in one <code>users</code> table. Employers link to a{' '}
      <code>companyProfiles</code> row, and each user can have a <code>demographics</code> row.
    </figcaption>
  </figure>
);

// A query drawn as the tables it reads, in join order, then what it returns.
const QueryFlow: React.FC<{ route: string; steps: string[]; result: string }> = ({ route, steps, result }) => (
  <figure className="cp-query-wrap">
    <figcaption>
      The <code>{route}</code> query: the tables it joins, in order, and what it returns
    </figcaption>
    <div className="cp-query">
      {steps.map((s, i) => (
        <React.Fragment key={s}>
          {i > 0 && <span className="cp-join" aria-hidden="true">join</span>}
          <code className="cp-qtable">{s}</code>
        </React.Fragment>
      ))}
      <span className="cp-join" aria-hidden="true">group by</span>
      <span className="cp-qresult">{result}</span>
    </div>
  </figure>
);

export default function CodeCoopalyticsCasestudy() {
  return (
    <CaseStudy
      className="cp-casestudy"
      theme={{ accent: '#1f3a8a', hero: '#121a33', tint: '#d9e1fb', deep: '#1f3a8a' }}
      sections={SECTIONS}
      title="Coopalytics"
      subtitle="Data-driven analytics for a co-op platform"
      heroMedia={
        <HeroImage
          src={`${SHOTS}/coop-student-analytics.jpg`}
          alt="Student Analytics page with summary metrics and the wage data table"
        />
      }
      meta={[
        { label: 'Timeline', value: 'Summer 2025' },
        { label: 'Course', value: 'CS 3200 Database Design, team project' },
        {
          label: 'My part',
          value: 'Analytics pages for students, advisors and admins, and the API routes and SQL behind them',
        },
        { label: 'Stack', value: 'Python, Streamlit, Flask REST API, MySQL, Docker Compose' },
      ]}
      outcome="A co-op platform with tailored portals for students, advisors, employers and admins."
      impact="I owned the analytics: the pages that turn the database into numbers people can act on, and the Flask routes and SQL queries that feed them."
      skip={{ id: 'analytics', label: 'Skip to what I built' }}
    >
      <Section id="overview">
        <Split
          text={
            <>
              <h2>Overview</h2>
              <p>
                Coopalytics is a co-op management platform for Northeastern, built by our team for
                CS 3200 Database Design. It covers the co-op process from posting a position to
                applying, reviewing and placing students.
              </p>
              <p>The app has a portal for each of four roles.</p>
              <Terms terms={roles} />
            </>
          }
        >
          <Video src={`${CODE}/coopalytics.mp4`} label="Demo of the four Coopalytics portals" caption="Demo of the four portals" />
        </Split>
      </Section>

      <Section id="architecture">
        <Split
          text={
            <>
              <h2>Architecture</h2>
              <p>
                The app is split into three tiers. The Streamlit front end is a set of Python pages,
                one group per role. It never touches the database directly: every page calls the
                Flask REST API, which runs the SQL against MySQL and returns JSON.
              </p>
              <p>
                The API has one blueprint per area, such as co-op positions, applications, users,
                company profiles and past co-ops, so each page&rsquo;s data comes from a small set of
                named routes.
              </p>
            </>
          }
        >
          <Architecture />
        </Split>
      </Section>

      <Section id="data-model">
        <Split
          flip
          text={
            <>
              <h2>Data Model</h2>
              <p>
                The schema has 13 tables. A handful hold the main things in the system: users,
                company profiles, co-op positions, applications and skills. The rest are
                relationship tables that join two of those and store facts about the relationship
                itself.
              </p>
              <p>
                Most of the analytics come from those relationship tables. A past co-op, for
                example, is a row in <code>workedAtPos</code> joining a student to a position, and
                it holds the dates and the rating the student gave the company afterwards.
              </p>
            </>
          }
        >
          <DataModel />
        </Split>
      </Section>

      <Section id="analytics">
        <Col>
          <h2>What I Built</h2>
          <p>
            Each analytics page answers a question a specific role has during the co-op search. I
            wrote the SQL and the route for each one, then built the Streamlit page that presents
            the result.
          </p>
        </Col>

        <Split
          text={
            <>
              <h3 className="cs-subhead">Past Co-op Wages, for Students</h3>
              <p>
                Students can compare pay before they apply. The <code>/workedatpos/wagedata</code>{' '}
                route goes from each company to the employers who work there, the positions they
                posted and the students who have held them. For every company and position title it
                returns the lowest, highest and average hourly pay and how many students have worked
                it, sorted by average pay.
              </p>
              <p>
                The page leads with summary numbers (positions, average pay, highest pay, previous
                co-ops), then the full table and bar charts of the top positions and companies by
                average pay.
              </p>
            </>
          }
        >
          <Figure
            src={`${SHOTS}/coop-student-analytics.jpg`}
            alt="Student Analytics page with summary metrics and the wage data table"
            caption="Student Analytics"
          />
          <QueryFlow
            route="/workedatpos/wagedata"
            steps={['companyProfiles', 'users', 'createsPos', 'coopPositions', 'workedAtPos']}
            result="min, max and average pay, number of past co-ops"
          />
        </Split>

        <Split
          flip
          text={
            <>
              <h3 className="cs-subhead">Company Ratings, for Advisors</h3>
              <p>
                Advisors see which companies students rated best. The{' '}
                <code>/workedatpos/company-ratings</code> query takes every past co-op with a
                rating, joins it through its position to company profiles, and returns each
                company&rsquo;s average, lowest and highest rating and how many ratings it has,
                highest first.
              </p>
              <p>
                The page shows the number of rated companies, the overall average and the top-rated
                company, then a ranked table where each average is coloured by band.
              </p>
            </>
          }
        >
          <Figure
            src={`${SHOTS}/coop-company-partnerships.jpg`}
            alt="Company Partnerships page ranking companies by average student rating"
            caption="Company Partnerships"
          />
          <QueryFlow
            route="/workedatpos/company-ratings"
            steps={['workedAtPos', 'coopPositions', 'companyProfiles']}
            result="average, min and max rating, number of ratings"
          />
        </Split>

        <Col>
          <h3 className="cs-subhead">Student Management and Admin Analytics</h3>
          <p>
            Student Management is an advisor&rsquo;s list of advisees, searchable by name or major
            and filterable by graduation year. Each student shows their major, college and
            graduation year next to a count of applications under review, submitted and rejected,
            and a button to flag students who need support.
          </p>
          <p>
            Admin Analytics is a dashboard of platform users by role. I added count routes for
            students, advisors, employers and all users, and the page that shows them with a system
            summary. I also wrote the routes that let an employer create and update their company
            profile.
          </p>
        </Col>
        <Frame cols={2}>
          <Figure
            src={`${SHOTS}/coop-student-management.jpg`}
            alt="Student Management page listing an advisor’s advisees with application counts"
            caption="Student Management"
          />
          <Figure
            src={`${SHOTS}/coop-admin-analytics.jpg`}
            alt="Admin Analytics dashboard with user counts by role"
            caption="Admin Analytics"
          />
        </Frame>
      </Section>

      <Section id="skills">
        <Col>
          <h2>Skills and Stack</h2>
          <p>
            Most of my work on Coopalytics was relational database design and SQL: multi-table
            joins with grouped aggregates, written behind REST routes and turned into pages built
            around the decision each role is trying to make. The app runs as three containers under
            Docker Compose.
          </p>
          <Chips
            items={[
              'Python',
              'SQL',
              'MySQL',
              'Flask REST API',
              'Streamlit',
              'Docker Compose',
              'DataGrip',
              'Relational database design',
              'Normalization',
              'Data visualization',
            ]}
          />
          <div className="cp-links">
            <GameLinks links={LINKS} />
          </div>
        </Col>
      </Section>
    </CaseStudy>
  );
}
