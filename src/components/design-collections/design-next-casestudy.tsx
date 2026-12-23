import React, { useEffect, useRef, useState } from 'react';
import HeroTags from '../page-components/HeroTags';
import '../mainpages/design-style.css';
import './design-next-casestudy.css';
import { useDarkMode } from '../../contexts/DarkModeContext';
import { getAssetPath } from '../../utils/assetUtils';
import { inlineVariant } from '../../data/imageVariants';
import ImageLightbox from '../page-components/ImageLightbox';
import { usePageMode } from '../../hooks/usePageMode';
import { useSingleImageLightbox } from '../../hooks/useLightbox';
import SectionTicks, { scrollToId } from '../page-components/SectionTicks';
import {
  BomVsMbom,
  LIFECYCLE,
  LifecycleStepper,
  MaterialPlanner,
  ReservationDetails,
  ReservationLifecycle
} from './via-graphics';

const ASSET_BASE = '/pictures/portfolio-content_spring2026/02_DESIGN/02_NEXT';

/* Drives the section ticks on the left edge. The ids match the <section>s. */
const SECTIONS = [
  { id: 'context', label: 'Context' },
  { id: 'constraints', label: 'Constraints and architecture' },
  { id: 'reservations', label: 'Rethinking reservations' },
  { id: 'design-engineering', label: 'Design and engineering' },
  { id: 'reflection', label: 'Reflection' },
  { id: 'next', label: 'What I’d do next' }
];

/** The step whose text block crosses the middle of the viewport. */
const useActiveStep = (count: number) => {
  const refs = useRef<(HTMLDivElement | null)[]>([]);
  const [step, setStep] = useState(0);
  useEffect(() => {
    const observer = new IntersectionObserver(
      entries => {
        entries.forEach(entry => {
          if (entry.isIntersecting) {
            setStep(Number((entry.target as HTMLElement).dataset.step));
          }
        });
      },
      { rootMargin: '-45% 0px -45% 0px' }
    );
    refs.current.slice(0, count).forEach(el => el && observer.observe(el));
    return () => observer.disconnect();
  }, [count]);
  return { refs, step };
};

export default function DesignNextCasestudy() {
  usePageMode({ initial: true });
  const { darkMode, setDarkMode } = useDarkMode();
  const progressRef = useRef<HTMLDivElement>(null);

  // One scroll listener for the navbar mode and the reading-progress line.
  // The line is written straight to the DOM so scrolling never re-renders.
  useEffect(() => {
    const handleScroll = () => {
      const content = document.querySelector('.next-content');
      if (content) setDarkMode(content.getBoundingClientRect().top > 0);

      const doc = document.documentElement;
      const max = doc.scrollHeight - window.innerHeight;
      const ratio = max > 0 ? Math.min(window.scrollY / max, 1) : 0;
      if (progressRef.current) {
        progressRef.current.style.transform = `scaleX(${ratio})`;
      }
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    window.addEventListener('resize', handleScroll);
    handleScroll();
    return () => {
      window.removeEventListener('scroll', handleScroll);
      window.removeEventListener('resize', handleScroll);
    };
  }, [setDarkMode]);

  const { refs: stepRefs, step } = useActiveStep(LIFECYCLE.length);

  const lightbox = useSingleImageLightbox();
  const heroSrc = getAssetPath(inlineVariant(`${ASSET_BASE}/via_hero.jpg`));
  const teamSrc = getAssetPath(`${ASSET_BASE}/via-teamphoto-w2400.jpg`);


  return (
    <main className="design-container next-casestudy">
      <div className="vx-progress" aria-hidden="true">
        <div ref={progressRef} className="vx-progress-fill" />
      </div>

      <SectionTicks sections={SECTIONS} light={darkMode} />

      {/* ---------- Hero ---------- */}
      <header className="vx-hero">
        <div className="vx-hero-head">
          <h1 className="vx-hero-title">Harbor v2.0</h1>
          <HeroTags slug="via-separations" />
        </div>

        <figure className="vx-hero-media">
          <img
            src={heroSrc}
            alt="Rows of separation modules and piping inside Via Separations’ facility"
            decoding="async"
          />
        </figure>

        <div className="vx-hero-band">
          <dl className="vx-meta">
            <div>
              <dt>Timeline</dt>
              <dd>Spring 2026 (January to April 2026)</dd>
            </div>
            <div>
              <dt>Role</dt>
              <dd>Product Designer, Software Engineer, and Systems Consultant</dd>
            </div>
            <div>
              <dt>Tools</dt>
              <dd>TypeScript, React, Material UI (MUI), MUI X Pro, Relational Databases</dd>
            </div>
            <div>
              <dt>Team</dt>
              <dd>Five-person engineering team</dd>
            </div>
          </dl>

          <div className="vx-hero-outcome">
            <p className="vx-outcome">
              Moved Via’s material planning off spreadsheets and into one
              warehouse system.
            </p>
            <ul className="hero-stats">
              <li>
                <span className="hero-stat-num">67.7%</span>
                <span className="hero-stat-label">less time on planning tasks</span>
              </li>
              <li>
                <span className="hero-stat-num">12</span>
                <span className="hero-stat-label">production releases in 4 months</span>
              </li>
              <li>
                <span className="hero-stat-num">250+</span>
                <span className="hero-stat-label">managers, engineers and scientists supported</span>
              </li>
            </ul>
            <a href="#reflection" className="vx-skip" onClick={scrollToId('reflection')}>
              Skip to reflection <span aria-hidden="true">↓</span>
            </a>
          </div>
        </div>

        <p className="vx-hero-note">
          Via's product is a specialized industrial component under NDA, so the
          screenshots in this case study use a three-layer cake and its
          ingredients as a stand-in. The structure on screen is real, with
          different names on the data.
        </p>
      </header>

      <div className="next-content">

        {/* ---------- Context ---------- */}
        <section id="context" className="vx-section">
          <div className="vx-col">
            <h2>Context &amp; Problem Framing</h2>
            <p>
              Via Separations is an MIT spinout in Watertown, Massachusetts, that
              builds industrial filters, with about 50 people and one software
              engineer. In an earlier engagement, NExT built Harbor for Via after
              ruling out off-the-shelf options: inventory systems tracked stock
              but not what each item was made from, and a manufacturing execution
              system on top would have cost too much.
            </p>
            <p>
              Working at the intersection of <strong>design, code, and systems
              consulting</strong>, my primary responsibility was translating Via
              Separations’ <strong>complex enterprise supply chain workflows</strong>{' '}
              into an intuitive platform built on top of the existing{' '}
              <strong>Harbor v1.0</strong> warehouse system.
            </p>
            <p>
              While v1.0 tracked inventory, surrounding workflows remained
              scattered: material planning lived in <strong>manual
              spreadsheets</strong>, demand was estimated informally, and contract
              manufacturer data was disconnected. As Via scaled from small
              qualification batches of <strong>dozens of modules</strong> to
              commercial orders of <strong>thousands of modules</strong>, this
              reliance on human memory and spreadsheets became a{' '}
              <strong>bottleneck</strong>. My job was to ensure every UI pattern was
              technically feasible, architecturally sound, and aligned with
              operational realities.
            </p>
            <p>
              As part of a <strong>five-person engineering team</strong>, I owned{' '}
              <strong>end-to-end UX research, wireframing, and interactive
              prototyping</strong> while directly contributing to{' '}
              <strong>frontend implementation in TypeScript and React</strong>.
            </p>
          </div>

          <p className="vx-pull" aria-hidden="true">
            Going from dozens of modules to thousands, spreadsheets and memory
            stopped keeping up.
          </p>
        </section>

        {/* ---------- Constraints ---------- */}
        <section id="constraints" className="vx-section">
          <div className="vx-col">
            <h2>Technical &amp; Design Constraints + System Architecture</h2>
            <p>
              When building upon an existing codebase, maintaining architectural
              consistency is vital. We leaned on the Material UI (MUI) library to
              maintain design consistency with v1.0.
            </p>
            <p>
              For example, designing the Manufacturing Bill of Materials (mBOM) tree
              view required collapsible data grids to indicate hierarchical nesting
              levels (from finished modules down to raw chemicals). This is the
              recognized industry-standard approach for visualizing complex
              multi-level product hierarchies, making it essential for user
              comprehension. Recognizing that custom-building a duplicate tree
              structure would introduce tech debt, we successfully advocated for Via
              to adopt the MUI X Pro license to natively support hierarchical data
              grids and row-grouping.
            </p>
          </div>

          <div className="vx-frame vx-frame--wide">
            <BomVsMbom bare />
          </div>

          <div className="vx-col">
            <p>
              Learning relational database structures and state management in the
              context of the existing build was deeply helpful in understanding what
              was technically feasible. For instance, knowing how the database
              handled schema flexibility allowed us to cleanly migrate tables to
              support multi-level mBOM relationships without breaking existing
              inventory records.
            </p>
          </div>
        </section>

        {/* ---------- Reservations ---------- */}
        <section id="reservations" className="vx-section">
          <div className="vx-col">
            <h2>System Evolution: Rethinking Demand and Reservations</h2>
            <p>
              Through continuous weekly syncs and active listening sessions with
              primary stakeholders, it became clear that tracking needed, reserved,
              and fulfilled quantities separately across disparate sheets created
              cognitive friction.
            </p>
            <p>
              To solve this, I proposed transitioning the reservation system into a
              holistic, quantitative framework tracking Needed, Reserved, and
              Fulfilled.
            </p>
          </div>

          {/* Pinned sequence on desktop: the text steps scroll past while the
              graphic holds still and moves to the matching state. */}
          <div className="vx-scrolly">
            <div className="vx-scrolly-text">
              {LIFECYCLE.map((s, i) => (
                <div
                  key={s.title}
                  ref={el => { stepRefs.current[i] = el; }}
                  data-step={i}
                  className={`vx-step${i === step ? ' is-active' : ''}`}
                >
                  <p className="vx-step-title">{s.title}</p>
                  <p>{s.sub}.</p>
                </div>
              ))}
            </div>
            <div className="vx-scrolly-media">
              <div className="vx-scrolly-pin">
                <LifecycleStepper step={step} />
              </div>
            </div>
          </div>

          {/* Phones get the full lifecycle in one static figure instead. */}
          <div className="vx-frame vx-scrolly-fallback">
            <ReservationLifecycle />
          </div>

          <div className="vx-split">
            <div className="vx-split-text">
              <p>
                Rather than displaying dense, text-heavy numbers in data grid rows, I
                researched industry-standard enterprise tools and introduced a
                segmented progress bar component. This replaced numerical clutter with
                an intuitive, color-coded proportional view that allowed supply chain
                managers to immediately gauge fulfillment health at a glance. After
                mocking up the concept, I aligned the engineering team and presented
                the streamlined workflow to the client, where it was adopted to anchor
                the new reservation experience.
              </p>
            </div>
            <ReservationDetails bare />
          </div>

          <div className="vx-split">
            <div className="vx-split-text">
              <p>
                To handle complex multi-level requirements across manufacturing
                stages, we paired this demand visibility with an automated material
                planning interface that walked the mBOM hierarchy in real time.
              </p>
            </div>
            <MaterialPlanner bare />
          </div>
        </section>

        {/* ---------- Design and engineering ---------- */}
        <section id="design-engineering" className="vx-section">
          <div className="vx-col">
            <h2>How Design Sharpens Engineering (and Vice Versa)</h2>
            <h3>How Code Sharpens UX</h3>
            <p>
              Having a deep working knowledge of state management, API response
              payloads, and component lifecycles—mastered directly within the
              context of the live codebase—prevented the design of "impossible"
              UI states. When designing batch uploads or dynamic data grids,
              understanding data parsing constraints allowed us to design robust
              inline error-handling states (such as flagged preview rows and
              clear validation messaging) that gracefully handled messy data
              imports from contract manufacturers.
            </p>
            <h3>How UX Sharpens Engineering</h3>
            <p>
              Conversely, my grounding in workflow consulting and user empathy
              ensured that technical architectures prioritized low-friction
              inputs, scannability, and high-visibility status indicators over
              unnecessary engineering complexity. By leading visual polish and
              interface coherence across wireframes, client presentations, and
              documentation, I ensured the technical output remained tightly
              coupled with user needs.
            </p>
          </div>
        </section>

        {/* ---------- Reflection ---------- */}
        <section id="reflection" className="vx-section">
          <p className="vx-pull" aria-hidden="true">
            Build so a wrong assumption can be replaced later.
          </p>

          <div className="vx-col">
            <h2>Reflection</h2>
            <h3>What we learned</h3>
            <p>
              We started from the assumption that a reservation would only ever
              claim inventory already in the warehouse. That matched everything we
              knew at the time, and the system we built on it worked.
            </p>
            <p>
              The material planner turned up a case we had not accounted for. Once
              it started producing requirements for parts that did not yet exist,
              reservations had to track demand for inventory still on its way in,
              which meant separating Needed from Reserved from Fulfilled.
            </p>
            <h3>Knowing when to rebuild</h3>
            <p>
              Rebuilding it was a hard call, and I think it was the correct one.
              The redesign moved each line to the three quantities, the same model
              that later made the segmented progress bar readable at a glance.
              That progress bar only works because of the rework the planner
              forced on us.
            </p>
            <p>
              Under time pressure and incomplete information, some of your
              assumptions are going to be wrong. What I took from this is to build
              so a wrong assumption can be replaced later, and to watch for the
              point where working around a mistake starts costing more than fixing
              it.
            </p>
          </div>
        </section>

        {/* ---------- Next ---------- */}
        <section id="next" className="vx-section">
          <div className="vx-col">
            <h2>What I'd Do Next: Harbor v3.0</h2>
            <p>
              We would continue to build around the workflow Via already has. Two
              features could extend Harbor to better support Via's processes:
            </p>

            <div className="vx-next-grid">
              <div>
                <h3>Automatic allocation</h3>
                <p>
                  Assigning newly arrived stock to the reservations waiting on it is
                  still manual, and automating it would close the last loop between
                  planning and fulfillment.
                </p>
              </div>
              <div>
                <h3>Timeline view</h3>
                <p>
                  The order-by dates laid out across parts and suppliers at once, so a
                  whole production run reads at a glance instead of one part at a
                  time.
                </p>
              </div>
            </div>

            <p>
              If I kept working on Harbor, I'd work the same way we did this time:
              keep asking Via how they actually operate, and build from what they tell
              us.
            </p>
            <p>
              Via now runs Harbor in-house. NExT Consulting wrote its own{' '}
              <a
                href="https://aiil.sites.northeastern.edu/via-separations/"
                target="_blank"
                rel="noopener noreferrer"
              >
                case study of both Harbor engagements
                <span className="visually-hidden"> (opens in a new tab)</span>
              </a>
              , with interviews from Via’s team.
            </p>
          </div>

          <figure
            className="vx-frame vx-team"
            {...lightbox.trigger(
              teamSrc,
              'The NExT Consulting team at Via Separations headquarters',
              'Team photo at Via Separations headquarters'
            )}
          >
            <img
              src={teamSrc}
              alt="The NExT Consulting team at Via Separations headquarters"
              width={2400}
              height={1637}
              loading="lazy"
              decoding="async"
            />
            <figcaption>Team photo at Via Separations headquarters</figcaption>
          </figure>
        </section>
      </div>

      <ImageLightbox
        isOpen={lightbox.isOpen}
        currentImage={lightbox.currentImage}
        onClose={lightbox.close}
      />
    </main>
  );
}
