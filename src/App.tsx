import React, { useEffect, useLayoutEffect } from 'react';
import { Routes, Route, Navigate, useLocation, useNavigate } from 'react-router-dom';
import './App.css';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import Landing from './components/mainpages/landing';
import Design from './components/mainpages/design';
import Code from './components/mainpages/code';
import Art from './components/mainpages/art';
import About from './components/mainpages/about';
import Projects from './components/mainpages/projects';
import CreativeLab from './components/mainpages/creative-lab';
import ArtMakeIt from './components/art-collections/art-makeit';
import DesignWikiBook from './components/design-collections/design-layouts';
import DesignMarshalls from './components/design-collections/design-marshalls';
import DesignMarshallsCasestudy from './components/design-collections/design-marshalls-casestudy';
import DesignNextCasestudy from './components/design-collections/design-next-casestudy';
import DesignKahsayCasestudy from './components/design-collections/design-kahsay-casestudy';
import DesignSinsearCasestudy from './components/design-collections/design-sinsear-casestudy';
import DesignMooniCasestudy from './components/design-collections/design-mooni-casestudy';
import DesignCupnewsCasestudy from './components/design-collections/design-cupnews-casestudy';
import DesignPacktasksCasestudy from './components/design-collections/design-packtasks-casestudy';
import DesignSightlineCasestudy from './components/design-collections/design-sightline-casestudy';
import DesignMentorMatcherCasestudy from './components/design-collections/design-mentormatcher-casestudy';
import CodeThreeTriosCasestudy from './components/code-collections/code-threetrios-casestudy';
import CodeLightEmAllCasestudy from './components/code-collections/code-lightemall-casestudy';
import CodeMinesweeperCasestudy from './components/code-collections/code-minesweeper-casestudy';
import CodePipeFantasyCasestudy from './components/code-collections/code-pipefantasy-casestudy';
import CodeCoopalyticsCasestudy from './components/code-collections/code-coopalytics-casestudy';
import CodeDjodaCasestudy from './components/code-collections/code-djoda-casestudy';
import DesignReadingRedesign from './components/design-collections/design-readingredesign';
import DesignDishwasher from './components/design-collections/design-dishwasher';
import { DarkModeProvider } from './contexts/DarkModeContext';
import { useAboutNavbarMode } from './hooks/useAboutNavbarMode';
import { IconSprite } from './components/page-components/IconSprite';
import { MOVED_SECTIONS, isSectionId, scrollToSection } from './utils/sectionScroll';
import ProjectPlaceholder from './components/mainpages/project-placeholder';
import CodeProject from './components/mainpages/code-project';
import SeeAllProjects from './components/page-components/SeeAllProjects';
import { PLACEHOLDER_PROJECTS, PROJECTS, placeholderPath, projectPath } from './data/landingProjects';
import { projects } from './data/projects';

// Engineering projects whose case study replaces the generic project page.
const CASE_STUDY_SLUGS = ['three-trios', 'lightemall', 'minesweeper', 'pipe-fantasy', 'coopalytics', 'scout-djoda'];

// Every project page, which ends with a "See all projects" button: each
// listed project's route (real page or placeholder), the engineering project
// pages, and the older Marshalls page.
const PROJECT_PATHS = new Set([
  ...PROJECTS.map(projectPath),
  ...projects.filter(p => p.slug).map(p => `/${p.slug}`),
  '/design-marshalls'
]);

const AppContent: React.FC = () => {
  const location = useLocation();
  const navigate = useNavigate();
  const aboutNavbarMode = useAboutNavbarMode();
  
  // The nav bar samples the colour beneath it. The About backdrop is an
  // image, so that page says instead whether the part under the bar is dark.
  const navImageDark = location.pathname === '/about' ? aboutNavbarMode : undefined;

  // Reset scroll position to the top before the new route paints so the
  // page never appears at the previous route's scroll position first. A hash
  // is handled below instead, so the two do not fight over the scroll.
  useLayoutEffect(() => {
    if (location.hash) return;
    window.scrollTo(0, 0);
  }, [location.pathname, location.hash]);

  // /#work and /#creative-lab were landing sections before they became pages.
  // Send old links and bookmarks to the page that replaced them.
  useEffect(() => {
    const moved = MOVED_SECTIONS[location.hash.slice(1)];
    if (location.pathname === '/' && moved) navigate(moved, { replace: true });
  }, [location.pathname, location.hash, navigate]);

  // Arriving at /#featured from another route: wait for the landing sections
  // to mount, then scroll. Harmless on routes where the section is absent.
  useEffect(() => {
    const id = location.hash.slice(1);
    if (location.pathname !== '/' || !isSectionId(id)) return;
    const frame = window.requestAnimationFrame(() => scrollToSection(id, false));
    return () => window.cancelAnimationFrame(frame);
  }, [location.pathname, location.hash]);


  return (
    <div className="App">
      <IconSprite />
      <Navbar imageDark={navImageDark} />
      <Routes>
        <Route path="/" element={<Landing />} />
        <Route path="/design" element={<Design />} />
        <Route path="/code" element={<Code />} />
        <Route path="/art" element={<Art />} />
        {/* These three collections are sections of the Creative Lab page now. */}
        <Route path="/art-2022-portfolio" element={<Navigate to="/creative-lab#extraordinary-portfolio" replace />} />
        <Route path="/art-motion-media" element={<Navigate to="/creative-lab#motion-animation" replace />} />
        <Route path="/art-makeit" element={<ArtMakeIt />} />
        <Route path="/art-visual-explorations" element={<Navigate to="/creative-lab#visual-explorations" replace />} />
        <Route path="/design-layouts" element={<DesignWikiBook />} />
        <Route path="/design-marshalls" element={<DesignMarshalls />} />
        <Route path="/design-marshalls-casestudy" element={<DesignMarshallsCasestudy />} />
        <Route path="/design-next-casestudy" element={<DesignNextCasestudy />} />
        <Route path="/kahsay" element={<DesignKahsayCasestudy />} />
        <Route path="/sinsear" element={<DesignSinsearCasestudy />} />
        <Route path="/mooni" element={<DesignMooniCasestudy />} />
        <Route path="/cup-news" element={<DesignCupnewsCasestudy />} />
        <Route path="/pack-tasks" element={<DesignPacktasksCasestudy />} />
        <Route path="/sightline" element={<DesignSightlineCasestudy />} />
        <Route path="/mentor-matcher" element={<DesignMentorMatcherCasestudy />} />
        <Route path="/three-trios" element={<CodeThreeTriosCasestudy />} />
        <Route path="/lightemall" element={<CodeLightEmAllCasestudy />} />
        <Route path="/minesweeper" element={<CodeMinesweeperCasestudy />} />
        <Route path="/pipe-fantasy" element={<CodePipeFantasyCasestudy />} />
        <Route path="/coopalytics" element={<CodeCoopalyticsCasestudy />} />
        <Route path="/scout-djoda" element={<CodeDjodaCasestudy />} />
        <Route path="/design-reading-redesign" element={<DesignReadingRedesign />} />
        <Route path="/design-dishwasher" element={<DesignDishwasher />} />
        <Route path="/about" element={<About />} />
        <Route path="/projects" element={<Projects />} />
        <Route path="/creative-lab" element={<CreativeLab />} />

        {/* Engineering projects that have a page of their own. */}
        {/* These have full case studies, routed above. */}
        {projects
          .filter(project => project.slug && !CASE_STUDY_SLUGS.includes(project.slug))
          .map(project => (
            <Route
              key={project.slug}
              path={`/${project.slug}`}
              element={<CodeProject project={project} />}
            />
          ))}

        {/* One route per project that has no page of its own yet. */}
        {PLACEHOLDER_PROJECTS.map(project => (
          <Route
            key={project.slug}
            path={placeholderPath(project.slug)}
            element={<ProjectPlaceholder project={project} />}
          />
        ))}
      </Routes>
      {PROJECT_PATHS.has(location.pathname) && <SeeAllProjects />}
      <Footer />
    </div>
  );
};

const App: React.FC = () => {
  return (
    <DarkModeProvider>
      <AppContent />
    </DarkModeProvider>
  );
};

export default App;
