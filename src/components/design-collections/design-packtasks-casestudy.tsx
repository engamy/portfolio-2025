import React from 'react';
import './design-packtasks-casestudy.css';
import CaseStudy, { Col, Figure, Frame, HeroImage, Pull, Section, Term, Terms } from '../page-components/CaseStudy';

const PACKTASKS = '/pictures/portfolio-content_spring2026/02_DESIGN/09_PACKTASKS';
const img = (file: string) => `${PACKTASKS}/${file}`;

const PROTOTYPE_URL =
  'https://www.figma.com/proto/F8LUiI853qvPGmPM4LsjgL/portfolio-wireframes?node-id=94-15019&p=f&scaling=scale-down&content-scaling=fixed&starting-point-node-id=94%3A15019&page-id=90%3A160';

const SECTIONS = [
  { id: 'overview', label: 'Overview' },
  { id: 'research', label: 'Research' },
  { id: 'synthesis', label: 'Synthesis' },
  { id: 'storyboards', label: 'Storyboards' },
  { id: 'paper', label: 'Paper prototype' },
  { id: 'iteration', label: 'Testing in Figma' },
  { id: 'final', label: 'Final prototype' },
  { id: 'next', label: 'What I would do next' },
  { id: 'takeaways', label: 'Takeaways' }
];

// What the team assumed at the start, and what research turned up.
const assumptions = [
  {
    assumed: 'Students stay in because they are afraid of strangers.',
    found:
      'Every student we interviewed talked about the effort of going out. A fourth-year CS student only comes to campus when someone is waiting to study with her, and homework or bad weather cancels anything spontaneous.'
  },
  {
    assumed: 'Co-op rotations break friendships apart.',
    found:
      'Friendships survived co-op through calls and Instagram Reels, though students said keeping them took deliberate work. The strain fell on low-effort friendships.'
  },
  {
    assumed: 'Any isolated student would widen their circle if given an incentive.',
    found:
      'Some students were happy with the friends they had. Others would only branch out around a shared goal or a small, low-pressure group.'
  }
];

const themes = [
  'Clubs and activities',
  'Relationship issues',
  'Reasons to be on campus',
  "Northeastern's culture of independence: co-op and study abroad"
];

const barriers: Term[] = [
  {
    term: 'Time',
    text: 'Heavy course loads, co-op and career-focused clubs leave little room for anything unplanned.'
  },
  {
    term: 'Closed groups',
    text: 'Clubs, lounges and study spaces protect the groups people already have, so newcomers stop showing up.'
  },
  {
    term: 'Planning friction',
    text: 'Going out needs a concrete plan or someone waiting, and making that plan is work.'
  }
];

const personas: Term[] = [
  {
    term: 'Lindsey, primary',
    text: 'A new or newly returned student, overwhelmed by classes and uncomfortable going to events alone. She wants real friendships without networking pressure.'
  },
  {
    term: 'Gina, secondary (mine)',
    text: 'A well-connected fourth-year who would rather host a low-effort hangout at home than go to an unknown campus event. She keeps friendships going across co-op on purpose.'
  },
  {
    term: 'Siya, secondary',
    text: 'An international student and RA who has close friends but feels isolated over breaks, when campus empties and her family is far away.'
  }
];

// My hierarchical task analysis, redrawn from the T2 diagram as a tree.
const hta = [
  {
    step: 'Decide the plan and the guest list',
    subs: ["Figure out who's available and in town", 'Decide what to do with them']
  },
  {
    step: 'Coordinate logistics and invites',
    subs: ['Message friends one by one or in a group chat', 'Collect RSVPs and agree on a time', 'Pick the place (hosting at home)']
  },
  {
    step: 'Prepare the space',
    subs: ['Clean up the apartment', 'Buy food, snacks and supplies']
  }
];

const requirements: Term[] = [
  {
    term: 'Keep every event open',
    text: 'No invite-only events. Groups that close up are why newcomers give up on clubs and lounges.'
  },
  {
    term: 'Show the plan before anyone commits',
    text: 'Time, place, host and who is going, so a student can decide whether to leave home.'
  },
  {
    term: 'Northeastern students only',
    text: 'Verification with a Northeastern email, so students feel safe meeting peers.'
  },
  {
    term: 'Make posting quick, and let people talk',
    text: 'A host can post a plan in seconds, and anyone can ask questions in the comments.'
  }
];

const paperFindings: Term[] = [
  {
    term: 'Two kinds of events shared one feed',
    text: 'One tester spent a long time trying to separate the events he had saved from public listings, and another opened Calendar expecting the day’s public events. We split Home, Explore and My Events into separate tabs.'
  },
  {
    term: 'The create button was hard to find',
    text: 'It sat in the top-right corner. One tester looked for it in Profile settings and another scrolled to the bottom of the feed first. Our accessibility task analysis had already flagged the top corners as hard to reach with a thumb, so it moved to a centered “+” in the bottom bar, later with a text label.'
  },
  {
    term: 'Key details were missing',
    text: 'Create Event had no location field, a notification didn’t say whose event it was about, and testers wanted to know who was hosting. We added the field, rewrote notifications to link to their thread, and added the host’s major, year and past events.'
  }
];

const nextSteps: Term[] = [
  {
    term: 'Polish the experience and the interface',
    text: 'Spend more time on the UX so the app is easier to use, make the UI look better, and add more animation to the Figma prototype.'
  },
  {
    term: 'Give PackTasks a brand',
    text: 'The app has a name and a palette. I would build a real identity for it.'
  },
  {
    term: 'Make posting even faster',
    text: 'The app is for busy students. I would test a voice shortcut: tap a button, say “I’m doing laundry in 20 minutes,” and the app drafts the event, possibly with AI filling in the details.'
  },
  {
    term: 'Interview a wider group',
    text: 'Most of the students we talked to were people we knew. I would recruit first-years, commuters and students on co-op for a larger and more varied sample.'
  },
  {
    term: 'Run a real pilot',
    text: 'Build a working mobile prototype with real typing and live comments, then run a week-long campus pilot to see whether RSVPs turn into students showing up.'
  }
];

/** A numbered list for skimming, matching the other case studies. */
const NumberedTerms: React.FC<{ terms: Term[] }> = ({ terms }) => (
  <ol className="pt-numbered">
    {terms.map((t, i) => (
      <li key={String(t.term)}>
        <span className="pt-numbered-num" aria-hidden="true">{i + 1}</span>
        <div>
          <p className="pt-numbered-term">{t.term}</p>
          <p className="pt-numbered-text">{t.text}</p>
        </div>
      </li>
    ))}
  </ol>
);

interface Screen {
  file: string;
  alt: string;
  caption?: string;
}

/** A row of phone screens at one width, top-aligned. */
const Screens: React.FC<{ screens: Screen[]; className?: string }> = ({ screens, className }) => (
  <Frame className={`pt-screens${className ? ` ${className}` : ''}`}>
    {screens.map(s => (
      <Figure key={s.file} src={img(s.file)} alt={s.alt} caption={s.caption} className="pt-screen" />
    ))}
  </Frame>
);

export default function DesignPacktasksCasestudy() {
  return (
    <CaseStudy
      className="pt-casestudy"
      theme={{ accent: '#C2362F', hero: '#B9322C', tint: '#FFD6D2', deep: '#8F2B26' }}
      sections={SECTIONS}
      title="PackTasks"
      heroMedia={
        <HeroImage
          src={img('hero-screens-v2.png')}
          alt="Three PackTasks screens: the welcome screen reading 'Do everyday things with other Huskies', the home feed with a Trader Joe's run and a sunset walk, and the Trader Joe's Run event page with a Join button"
        />
      }
      meta={[
        { label: 'Timeline', value: '12 weeks, Fall 2026' },
        {
          label: 'Role',
          value: 'Team of three. I did research, personas and task analysis, storyboards, hi-fi screens and prototyping, and observed every test.'
        },
        { label: 'Course', value: 'CS 2484 Human-Computer Interaction, Northeastern University' },
        { label: 'Tools', value: 'Figma, Claude, Wispr Flow' },
        { label: 'Deliverable', value: 'Interactive Figma Prototype' }
      ]}
      outcome="Designing for real Northeastern students to solve loneliness on campus"
      impact="Our research showed that Northeastern students stay home because going out takes time and a plan. PackTasks lets them bring other students along on errands they already have to do."
      skip={{ id: 'final', label: 'Skip to the final prototype' }}
    >
      <Section id="overview">
        <Col>
          <h2>Overview</h2>
          <p>
            Loneliness is common in college, and Northeastern’s co-op cycles and career-focused
            culture leave students little time to meet new people. For CS 2484, Human-Computer
            Interaction, my team spent the semester finding out what specifically keeps students
            apart, and designed an app to help.
          </p>
          <p>
            PackTasks is that app. Students post the plans and errands they already have, like a
            Trader Joe’s run, a load of laundry or a study session, and anyone at Northeastern can
            come along. I researched co-op and observed in Snell Library, wrote personas and a task
            analysis, drew the onboarding storyboards, designed hi-fi screens, did much of the final
            prototyping, and observed and timed every test session.
          </p>
        </Col>
      </Section>

      <Section id="research">
        <Col>
          <h2>Research</h2>
          <p>
            We started with three guesses about why students were lonely, then checked them against
            campus observations and interviews with students. Each of us took one angle. Mine was
            co-op rotations, and my teammates looked at clubs and student centers and at
            international and new students.
          </p>
          <div className="pt-assume">
            {assumptions.map((a, i) => (
              <React.Fragment key={a.assumed}>
                <div>
                  <p className="pt-assume-head">Assumption {i + 1}</p>
                  <p className="pt-assume-was">{a.assumed}</p>
                </div>
                <div>
                  <p className="pt-assume-head">Finding {i + 1}</p>
                  <p className="pt-assume-found">{a.found}</p>
                </div>
              </React.Fragment>
            ))}
          </div>

          <h3 className="cs-subhead">Watching Snell Library</h3>
          <div className="pt-stat">
            <div>
              <p className="pt-stat-num">10</p>
              <p className="pt-stat-label">people arrived alone</p>
            </div>
            <div>
              <p className="pt-stat-num">1</p>
              <p className="pt-stat-label">pair arrived together</p>
            </div>
          </div>
          <p>
            That was one four-minute window I watched on Snell’s third floor. People arriving alone
            paused at the top of the stairs, checked their phones and walked to groups they already
            knew. Strangers said nothing beyond “thanks” or “excuse me.” The one real conversation
            started between two students who recognized each other and found a shared major and a
            mutual friend: it needed something in common to get going.
          </p>
          <p>
            The interviews showed where closeness comes from. One student made a real friend at a
            co-op through weekly intern lunches, D&amp;D and trips to Chili’s, and another stays in
            his clubs because of the people there.
          </p>
        </Col>
        <Pull>Observing students in real time gave us the evidence to make design decisions.</Pull>
      </Section>

      <Section id="synthesis">
        <Col>
          <h2>Synthesis</h2>
          <p>
            We wrote our findings on sticky notes and grouped them into four themes, then narrowed
            those into the three barriers the app had to work around.
          </p>
        </Col>
        <Frame className="pt-affinity">
          <Figure
            src={img('affinity-map.jpg')}
            alt="Yellow sticky notes on a wooden door, grouped under the headings Relationship issues, Clubs and activities, Reasons to be on campus, and Northeastern culture"
            caption="Our affinity map"
          />
        </Frame>
        <Col>
          <div className="pt-box">
            <p className="pt-box-head">Affinity themes</p>
            <ul>
              {themes.map(t => (
                <li key={t}>{t}</li>
              ))}
            </ul>
          </div>

          <h3 className="cs-subhead">Three barriers</h3>
          <NumberedTerms terms={barriers} />

          <h3 className="cs-subhead">Personas</h3>
          <p>
            Each of us wrote two personas. We designed for Lindsey, the student most exposed to
            loneliness while she settles in, and left out staff, alumni and system admins because we
            had no research on them. Not every student wants more friends, so the app could never
            depend on pushing people together.
          </p>
          <Terms terms={personas} />

          <h3 className="cs-subhead">Planning a hangout, step by step</h3>
          <p>
            I broke down how a student like Gina plans a casual hangout at home. Each step happens in
            a different chat or app, and none of them tells you whether your friends have the time.
          </p>
          <div className="pt-tree" role="group" aria-label="Task analysis: hosting a casual hangout at home">
            <p className="pt-tree-root">
              <span>0</span>Host a casual hangout at home
            </p>
            <ol className="pt-tree-steps">
              {hta.map((h, i) => (
                <li key={h.step}>
                  <p className="pt-tree-node">
                    <span>{i + 1}</span>
                    {h.step}
                  </p>
                  <ol className="pt-tree-subs">
                    {h.subs.map((sub, j) => (
                      <li key={sub}>
                        <span>
                          {i + 1}.{j + 1}
                        </span>
                        {sub}
                      </li>
                    ))}
                  </ol>
                </li>
              ))}
            </ol>
            <p className="pt-tree-plan">Plan 0: do 1, 2 and 3 in order. Each sub-step runs top to bottom.</p>
          </div>

          <h3 className="cs-subhead">What the app had to do</h3>
          <NumberedTerms terms={requirements} />
        </Col>
      </Section>

      <Section id="storyboards">
        <Col>
          <h2>Storyboards</h2>
          <p>
            We each storyboarded a different part of the experience. Mine covered onboarding, picking
            interests and finding things nearby: a bored student finds a concert too far away, picks
            what she likes doing, and sees that someone is doing laundry in her dorm in two hours.
          </p>
        </Col>
        <Frame className="pt-story">
          {[1, 2, 3, 4, 5].map(n => (
            <Figure
              key={n}
              src={img(`storyboard-${n}.jpg`)}
              alt={
                [
                  "Panel 1: a student slumped on her couch thinking 'I'm so bored... nothing to do... no one's free'",
                  "Panel 2: she thinks 'music, art, grocery shopping, movies, laundry, yeah I like doing these things with other people' and taps her interests on her phone",
                  "Panel 3: she sees a concert 3 miles away and thinks 'I'd love to go to this pop-up concert but it's so far', then notices 'Local events'",
                  "Panel 4: her phone shows 'Laundry, 2 hrs' with an RSVP button; she thinks 'Wait this is perfect, I already had to do laundry today, and it's in my dorm!'",
                  "Panel 5: she taps RSVP, heads to the laundry room with her basket, and meets another student who asks 'Hi, are you Molly?'"
                ][n - 1]
              }
              className="pt-multiply"
            />
          ))}
        </Frame>
      </Section>

      <Section id="paper">
        <Col>
          <h2>Paper Prototype</h2>
          <p>
            We built the first version from sticky notes and tested it with five students on five
            tasks: searching, posting an event, RSVPing, managing their events and getting
            directions. One teammate facilitated and one played the computer, swapping screens by
            hand. I observed, noting every hesitation, comment and wrong turn without stepping in.
          </p>
        </Col>
        <Frame className="pt-paper">
          <Figure
            src={img('paper-prototype-v2.jpg')}
            alt="The tested paper prototype on sticky notes: a For You feed, Calendar, Map and Inbox, and a Create a new activity screen, above a hand-drawn tab bar of Home, Calendar, Map and Inbox"
            caption="The paper prototype"
          />
        </Frame>
        <Col>
          <p>The biggest problems were about structure:</p>
          <NumberedTerms terms={paperFindings} />
        </Col>
      </Section>

      <Section id="iteration">
        <Col>
          <h2>Testing in Figma</h2>
          <p>
            For the high-fidelity version I had Claude generate flat frames for the screens, which
            got us to testable designs quickly, and we wired them into a prototype by hand in Figma.
            A teammate did most of the early wiring, and I did much of it for the final prototypes.
            We ran four rounds with classmates and with students outside the class, and fixed what
            each round turned up before the next.
          </p>

          <h3 className="cs-subhead">View before Join</h3>
          <p>
            Home cards had a Join button to save a tap. Three testers tapped it expecting to open the
            event, were RSVPed without seeing the details, and were confused when the event page
            already listed them as going. Someone deciding whether to walk to Whole Foods with people
            they don’t know needs the time, the meeting spot and the host first. Cards now say View, and the Join button
            is on the event page, along with a “Can’t make it?” option and an Undo.
          </p>
        </Col>
        <Screens
          className="pt-compare"
          screens={[
            { file: 'before-home.png', alt: 'Earlier Home feed with a pink Join button on every event card', caption: 'Before: Join on the card' },
            { file: 'final-home.png', alt: 'Final Home feed with a View button on every event card', caption: 'After: View on the card' },
            { file: 'final-details.png', alt: "Trader Joe's Run event page showing date, place, description and host, with a Join button", caption: 'Join on the event page' }
          ]}
        />
        <Pull>Removing a step from joining an event did not make joining any smoother. Students need to see the plan before they commit to it.</Pull>

        <Col>
          <h3 className="cs-subhead">Canceling belongs on the event page</h3>
          <p>
            Canceling is an action on one specific event, so testers looked for it inside that event.
            Hosting cards had Cancel and Edit buttons, but testers opened the event or its Edit
            screen to cancel and never looked at the card. Cancel now sits on the hosted event’s page
            in red, with a confirmation that warns attendees they’ll be notified. The cards show who
            is going and new replies instead.
          </p>
        </Col>
        <Screens
          className="pt-compare"
          screens={[
            { file: 'before-hosting.png', alt: 'Earlier Hosting tab with Cancel event and Edit buttons on each card', caption: 'Before: Cancel on the card' },
            { file: 'final-hosted.png', alt: 'Pickleball Rally hosted event page with Cancel and Edit buttons under the details', caption: 'After: Cancel on the event' },
            { file: 'final-cancel-open.png', alt: "Confirmation drawer over the event: 'Cancel Pickleball Rally? The 5 people going will get a notification', with an optional note" }
          ]}
        />

        <Col>
          <h3 className="cs-subhead">Fewer choices when posting</h3>
          <p>
            Hosts could type their own activity categories and upload a photo. Testers wanted a tag
            just for “Whole Foods Run” and weren’t sure what the photo slot was for, and a host
            posting tomorrow’s grocery run rarely has a photo ready. We replaced both with a
            searchable list of activity types, each with a default photo, so every card in the feed
            looks consistent and the filters stay useful.
          </p>
        </Col>
        <Screens
          className="pt-compare"
          screens={[
            { file: 'before-create-photo.png', alt: 'Earlier Create Event form with a photo slot at the top', caption: 'Before: a photo slot' },
            { file: 'final-create.png', alt: 'Final Create Event form with title, date and time, location, activity type and description', caption: 'After: no photo' },
            { file: 'final-activity-open.png', alt: "Activity type drawer with a search field, a suggested 'Grocery run' for 'Whole Foods Run', and a list of types" }
          ]}
        />
      </Section>

      <Section id="final">
        <Col>
          <h2>Final Prototype</h2>
          <p>
            Students sign up with their Northeastern email, choose what they’re up for, and land on
            a feed of plans near them. They can browse by map or list, join with a tap once they’ve
            seen the details, and post their own errand in a few steps.
          </p>
          <p className="pt-cta">
            <a className="btn btn--primary" href={PROTOTYPE_URL} target="_blank" rel="noopener noreferrer">
              Try the prototype in Figma
            </a>
          </p>
          <h3 className="cs-subhead pt-final-head">Signing up</h3>
        </Col>
        <Screens
          screens={[
            { file: 'final-welcome.png', alt: "Welcome screen: 'Do everyday things with other Huskies', Northeastern students only, Get started" },
            { file: 'final-husky.png', alt: "Verification screen: 'Hey, Husky! You're verified', with a Set up my profile button" },
            { file: 'final-profile.png', alt: 'Profile setup with photo, name, year and major' }
          ]}
        />
        <Col>
          <h3 className="cs-subhead pt-final-head">Finding something to do</h3>
        </Col>
        <Screens
          screens={[
            { file: 'final-explore.png', alt: "Explore list of upcoming errands by day, filtered to grocery runs under an hour", caption: 'Explore as a list' },
            { file: 'final-map-v2.png', alt: 'Explore map of campus with numbered pins for nearby events', caption: 'Explore as a map' },
            { file: 'final-filters-open.png', alt: 'Filters drawer: day, time commitment, activity type and repeating events' }
          ]}
        />
        <Col>
          <h3 className="cs-subhead pt-final-head">Going</h3>
        </Col>
        <Screens
          screens={[
            { file: 'final-attending.png', alt: 'My Events, Attending tab, with event cards by date and new replies' },
            { file: 'final-cant-make-open.png', alt: "Cancel RSVP drawer over the event page, with an optional note to the host and a Keep my spot button" },
            { file: 'final-inbox.png', alt: 'Inbox of comments, location changes and RSVPs on your events' }
          ]}
        />
        <Col>
          <h3 className="cs-subhead pt-final-head">Hosting</h3>
        </Col>
        <Screens
          screens={[
            { file: 'final-create.png', alt: 'Create Event form' },
            { file: 'final-live.png', alt: "Confirmation: 'Your event is live', with a Whole Foods Run card and a Share invite link button" },
            { file: 'final-hosting.png', alt: 'My Events, Hosting tab, with attendee counts and new replies on each card' }
          ]}
        />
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
            Our research overturned the assumptions we started with. We expected students to be too
            shy to go out, and they told us they didn’t have the time or energy. The decisions that
            held up in testing traced back to something a student said or did, and our weakest one,
            the one-tap Join, came from reasoning about efficiency before anyone had used it.
          </p>
          <p>
            I also learned how to use Claude to make many iterations quickly for testing. Having it
            generate flat frames let us spend our time wiring flows and watching people use them, and
            we could bring a new version to every round.
          </p>
        </Col>
      </Section>
    </CaseStudy>
  );
}
