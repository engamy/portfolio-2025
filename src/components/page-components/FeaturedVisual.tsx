import React, { useEffect, useState } from 'react';
import './FeaturedVisual.css';
import { getAssetPath } from '../../utils/assetUtils';
import { LIFECYCLE, LifecycleStepper } from '../design-collections/via-graphics';
import { LandingProject } from '../../data/landingProjects';
import { Thumb } from './ProjectThumb';

const DESIGN = '/pictures/portfolio-content_spring2026/02_DESIGN';
const MSH = `${DESIGN}/01_MARSHALLS`;
const MS = `${MSH}/02_ECOMM/trending_shop_casestudy`;
const SL = `${DESIGN}/04_SIGHTLINE`;
const VIA = `${DESIGN}/02_NEXT`;

/*
 * The visual beside each featured case study on the landing page: a small
 * layered composition built from the project's own assets. Every layer has a
 * --depth, and moves by that much as the pointer crosses the row (the row
 * writes --mx and --my). Hovering the row also sets off one interaction per
 * project. The whole thing is decorative; the row's text names the project.
 */

const Layer: React.FC<{
  className: string;
  depth: number;
  children: React.ReactNode;
}> = ({ className, depth, children }) => (
  <div className={`fv-layer ${className}`} style={{ '--depth': depth } as React.CSSProperties}>
    {children}
  </div>
);

/** Steps the reservation bar through its states while the row is active. */
const useCycle = (active: boolean, length: number, ms: number) => {
  const [step, setStep] = useState(1);
  useEffect(() => {
    if (!active) return;
    const reduced =
      typeof window.matchMedia === 'function' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reduced) return;
    const timer = window.setInterval(() => setStep(s => (s + 1) % length), ms);
    return () => window.clearInterval(timer);
  }, [active, length, ms]);
  return step;
};

const ViaVisual: React.FC<{ active: boolean }> = ({ active }) => {
  const step = useCycle(active, LIFECYCLE.length, 1100);
  return (
    <div className="fv fv-via">
      <Layer className="fv-via-photo" depth={0.35}>
        <img src={getAssetPath(`${VIA}/via_hero-w1600.jpg`)} alt="" loading="lazy" />
      </Layer>
      <Layer className="fv-via-bar" depth={1.1}>
        <LifecycleStepper step={step} />
      </Layer>
      <Layer className="fv-via-logo" depth={1.7}>
        <img src={getAssetPath(`${VIA}/via_logo.png`)} alt="" loading="lazy" />
      </Layer>
    </div>
  );
};

const SightlineVisual: React.FC = () => {
  const phone = (file: string) => (
    <div className="fv-phone">
      <img src={getAssetPath(`${SL}/${file}`)} alt="" loading="lazy" width={393} height={852} />
    </div>
  );
  return (
    <div className="fv fv-sl">
      <Layer className="fv-sl-map" depth={0.5}>{phone('hero-map.jpg')}</Layer>
      <Layer className="fv-sl-feed" depth={0.75}>{phone('hero-feed.jpg')}</Layer>
      <Layer className="fv-sl-report" depth={1.2}>{phone('hero-report-v2.jpg')}</Layer>
      <Layer className="fv-sl-logo" depth={1.8}>
        <img src={getAssetPath(`${SL}/sightline-logo.png`)} alt="" loading="lazy" />
      </Layer>
    </div>
  );
};

const MarshallsVisual: React.FC = () => (
  <div className="fv fv-ms">
    <Layer className="fv-ms-store" depth={0.3}>
      <img src={getAssetPath(`${MSH}/01_RETAIL/springGO/wereopen-w600.jpg`)} alt="" loading="lazy" />
    </Layer>
    <Layer className="fv-ms-poster" depth={0.55}>
      <img src={getAssetPath(`${MSH}/01_RETAIL/springGO/3-w600.jpg`)} alt="" loading="lazy" />
    </Layer>
    <Layer className="fv-ms-page" depth={0.85}>
      <img src={getAssetPath(`${MS}/landing-largeimg-still.jpg`)} alt="" loading="lazy" />
    </Layer>
    <Layer className="fv-ms-email" depth={1.25}>
      <img
        src={getAssetPath(
          `${MSH}/02_ECOMM/email_assets/EM/NA_EMM_KentuckyDerby_2189878/APPROVED.gif`
        )}
        alt=""
        loading="lazy"
      />
    </Layer>
    <Layer className="fv-ms-wordmark" depth={1.7}>
      <img src={getAssetPath(`${MS}/wordmark-logobox.png`)} alt="" loading="lazy" />
    </Layer>
  </div>
);

/** The composition for a featured project, or its thumbnail if it has none. */
const FeaturedVisual: React.FC<{ project: LandingProject; active: boolean }> = ({
  project,
  active
}) => {
  switch (project.slug) {
    case 'via-separations':
      return <ViaVisual active={active} />;
    case 'sightline':
      return <SightlineVisual />;
    case 'marshalls-trend-shop':
      return <MarshallsVisual />;
    default:
      return (
        <div className="fv fv-thumb">
          <Thumb item={project} />
        </div>
      );
  }
};

export default FeaturedVisual;
