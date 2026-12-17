import React, { useEffect } from 'react';
import { createFileRoute } from '@tanstack/react-router';

interface MapProject {
  id: string;
  title: string;
  imageSrc: string;
  imageAlt: string;
  description: string;
  isAnimated?: boolean;
}

const ROW_ONE_SERAMPORE: MapProject[] = [
  {
    id: 'urban-area-gif',
    title: 'Animated Urban Area Expansion — Serampore Municipality (1990–2022)',
    imageSrc: '/temporalmapping/urbanarea.gif',
    imageAlt: 'Animated time-series GIF showing urban area expansion in Serampore Municipality',
    description:
      'Explains progressive built-up urban growth across Serampore Municipality over time through an animated multi-temporal satellite sequence.',
    isAnimated: true,
  },
  {
    id: 'lulc-mixing',
    title: 'Land Use & Land Cover Mixing — Serampore Municipality (1990–2022)',
    imageSrc: '/temporalmapping/MIX.jpg',
    imageAlt:
      'Land Use Land Cover Mixing of Serampore Municipality, Hooghly District (1990, 2001, 2010, and 2022)',
    description:
      'Explains temporal land use and land cover mixing intensity across Serampore Municipality, Hooghly District for 1990, 2001, 2010, and 2022.',
  },
];

const ROW_TWO_FOREST_CHANGE: MapProject = {
  id: 'forest-change-bankura',
  title: 'Forest Cover Change Detection — Bankura District (1990–2000)',
  imageSrc: '/temporalmapping/FOREST_CHANGE.gif',
  imageAlt: 'Animated Forest Cover Change Detection Map of Bankura District from 1990 to 2000',
  description:
    'Explains decadal vegetation dynamics across Bankura District (1990–2000), delineating zones of forest regeneration, degeneration, stability, waterbodies, and non-vegetated areas.',
  isAnimated: true,
};

const ROW_THREE_BISHNUPUR: MapProject = {
  id: 'bishnupur-forest',
  title: 'Forest Area Distribution — Bishnupur Block, Bankura District',
  imageSrc: '/temporalmapping/bishnupur.gif',
  imageAlt: 'Animated Forest Area Mapping of Bishnupur Block surrounded by Sonamukhi, Patrasayer, Joypur, Taldangra, and Onda',
  description:
    'Explains the spatial distribution and temporal changes in forest cover across Bishnupur Block in Bankura District.',
  isAnimated: true,
};

const SatelliteIcon: React.FC<{ size?: number }> = ({ size = 18 }) => (
  <svg
    width={size}
    height={size}
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="1.8"
    strokeLinecap="round"
    strokeLinejoin="round"
    aria-hidden="true"
  >
    <path d="M13 7 9 3 5 7l4 4" />
    <path d="m17 11 4 4-4 4-4-4" />
    <path d="m8 12 4 4 6-6-4-4Z" />
    <path d="m16 8 3-3" />
    <path d="M9 21a6 6 0 0 0-6-6" />
  </svg>
);

const ExternalLinkIcon: React.FC = () => (
  <svg
    width="14"
    height="14"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    aria-hidden="true"
  >
    <path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6" />
    <polyline points="15 3 21 3 21 9" />
    <line x1="10" y1="14" x2="21" y2="3" />
  </svg>
);

interface MapCardProps {
  project: MapProject;
  isFullWidth?: boolean;
}

const MapCard: React.FC<MapCardProps> = ({ project, isFullWidth = false }) => (
  <article className={`ra-map-card ${isFullWidth ? 'ra-map-card-horizontal' : ''}`}>
    <div className="ra-image-frame">
      {project.isAnimated && <span className="ra-gif-badge">ANIMATED GIF</span>}
      <img
        src={project.imageSrc}
        alt={project.imageAlt}
        className={isFullWidth ? 'ra-img-full' : 'ra-img-natural'}
        loading={project.isAnimated ? 'eager' : 'lazy'}
      />
    </div>
    <div className="ra-card-content">
      <h2 className="ra-card-title">{project.title}</h2>
      <a
        className="ra-open-link"
        href={project.imageSrc}
        target="_blank"
        rel="noopener noreferrer"
      >
        <ExternalLinkIcon />
        <span>Open in new window</span>
      </a>
      <hr className="ra-card-divider" />
      <p className="ra-card-desc">{project.description}</p>
    </div>
  </article>
);

const TemporalMapping: React.FC = () => {
  useEffect(() => {
    const fontId = 'ra-google-fonts';
    if (!document.getElementById(fontId)) {
      const link = document.createElement('link');
      link.id = fontId;
      link.rel = 'stylesheet';
      link.href =
        'https://fonts.googleapis.com/css2?family=Barlow+Condensed:wght@700;800&family=Inter:wght@400;500;600&family=JetBrains+Mono:wght@500;600&family=Merriweather:ital,wght@0,700;0,900;1,400&display=swap';
      document.head.appendChild(link);
    }
  }, []);

  return (
    <div className="ra-page">
      <style>{`
        .ra-page {
          --bg-page: #061019;
          --bg-nav: #07121b;
          --bg-card: #0a1926;
          --border-card: rgba(77, 184, 255, 0.24);
          --border-divider: rgba(77, 184, 255, 0.16);
          --accent-blue: #4db8ff;
          --nav-cyan: #00d8f6;
          --text-primary: #f1f5f9;
          --text-secondary: #cbd5e1;

          font-family: 'Inter', -apple-system, BlinkMacSystemFont, sans-serif;
          background-color: var(--bg-page);
          background-image:
            linear-gradient(rgba(77, 184, 255, 0.04) 1px, transparent 1px),
            linear-gradient(90deg, rgba(77, 184, 255, 0.04) 1px, transparent 1px),
            radial-gradient(circle at 82% 8%, #0e2e44 0%, #071522 38%, #061019 100%);
          background-size: 48px 48px, 48px 48px, 100% 100%;
          color: var(--text-primary);
          line-height: 1.55;
          min-height: 100vh;
          position: relative;
          overflow-x: hidden;
        }

        .ra-page *,
        .ra-page *::before,
        .ra-page *::after {
          box-sizing: border-box;
        }

        /* Top Navigation */
        .ra-navbar-wrapper {
          background-color: var(--bg-nav);
          border-bottom: 1px solid rgba(0, 216, 246, 0.15);
          width: 100%;
          position: relative;
          z-index: 2;
        }

        .ra-navbar {
          max-width: 1200px;
          margin: 0 auto;
          padding: 16px 24px;
          display: flex;
          align-items: center;
          justify-content: space-between;
          flex-wrap: wrap;
          gap: 16px;
        }

        .ra-brand {
          display: flex;
          align-items: center;
          gap: 14px;
          text-decoration: none;
        }

        .ra-brand-box {
          width: 38px;
          height: 38px;
          border: 1.5px solid var(--nav-cyan);
          display: grid;
          place-items: center;
          color: var(--nav-cyan);
          flex-shrink: 0;
        }

        .ra-brand-name {
          font-family: 'Merriweather', Georgia, serif;
          font-size: 1.05rem;
          font-weight: 900;
          letter-spacing: 0.04em;
          text-transform: uppercase;
          color: #ffffff;
          line-height: 1.15;
        }

        .ra-brand-role {
          font-family: 'JetBrains Mono', monospace;
          font-size: 0.68rem;
          font-weight: 500;
          letter-spacing: 0.08em;
          text-transform: uppercase;
          color: var(--nav-cyan);
          margin-top: 2px;
        }

        .ra-nav-links {
          display: flex;
          align-items: center;
          gap: 28px;
          list-style: none;
          margin: 0;
          padding: 0;
        }

        .ra-nav-links a {
          font-family: 'Inter', sans-serif;
          color: #9fb3c8;
          text-decoration: none;
          font-size: 0.9rem;
          font-weight: 500;
          transition: color 0.2s ease;
        }

        .ra-nav-links a:hover {
          color: #ffffff;
        }

        .ra-nav-links a.active {
          color: #ffffff;
          border-bottom: 2px solid var(--accent-blue);
          padding-bottom: 4px;
        }

        .ra-nav-cta {
          background-color: var(--nav-cyan);
          color: #04131c;
          font-family: 'JetBrains Mono', monospace;
          font-size: 0.82rem;
          font-weight: 600;
          padding: 10px 20px;
          border-radius: 2px;
          text-decoration: none;
          transition: opacity 0.2s ease, transform 0.15s ease;
        }

        .ra-nav-cta:hover {
          opacity: 0.9;
          transform: translateY(-1px);
        }

        /* Full-Bleed Blended West Bengal Hero Background */
        .ra-hero-bg {
          position: absolute;
          top: 68px;
          right: 2%;
          width: 48%;
          max-width: 620px;
          height: 270px;
          background-image: url('/ra/wb-hero.png');
          background-position: right center;
          background-size: contain;
          background-repeat: no-repeat;
          mix-blend-mode: lighten;
          opacity: 0.92;
          pointer-events: none;
          z-index: 0;
          -webkit-mask-image:
            linear-gradient(to right, transparent 0%, black 30%, black 100%),
            linear-gradient(to bottom, black 72%, transparent 100%);
          -webkit-mask-composite: source-in;
          mask-image:
            linear-gradient(to right, transparent 0%, black 30%, black 100%),
            linear-gradient(to bottom, black 72%, transparent 100%);
          mask-composite: intersect;
        }

        /* Main Container */
        .ra-container {
          max-width: 1140px;
          margin: 0 auto;
          padding: 0 24px;
          position: relative;
          z-index: 1;
        }

        .ra-hero {
          position: relative;
          padding: 56px 0 44px;
        }

        .ra-hero-title-row {
          display: flex;
          align-items: center;
          gap: 22px;
          margin-bottom: 12px;
        }

        .ra-h1 {
          margin: 0;
          font-family: 'Barlow Condensed', sans-serif;
          font-size: clamp(2.6rem, 5.5vw, 3.8rem);
          font-weight: 700;
          letter-spacing: 0.03em;
          text-transform: uppercase;
          color: #66a9dc;
          line-height: 1;
          white-space: nowrap;
        }

        .ra-hero-line {
          height: 2px;
          width: 240px;
          max-width: 35%;
          background: linear-gradient(90deg, var(--accent-blue), rgba(77, 184, 255, 0.1));
        }

        .ra-hero-subtitle {
          margin: 0;
          font-family: 'Inter', sans-serif;
          font-size: 1.05rem;
          color: var(--text-secondary);
          max-width: 580px;
        }

        /* Portfolio Grid */
        .ra-portfolio-rows {
          display: flex;
          flex-direction: column;
          gap: 24px;
          padding-bottom: 48px;
        }

        .ra-row-two-col {
          display: grid;
          grid-template-columns: repeat(2, minmax(0, 1fr));
          gap: 24px;
          align-items: stretch;
        }

        .ra-row-two-col .ra-image-frame {
          aspect-ratio: 3 / 4;
        }

        .ra-row-two-col .ra-img-natural {
          height: 100%;
          object-fit: contain;
        }

        .ra-row-single-col {
          display: grid;
          grid-template-columns: minmax(0, 1fr);
        }

        .ra-map-card {
          background-color: var(--bg-card);
          border: 1px solid var(--border-card);
          border-radius: 14px;
          padding: 16px 16px 20px;
          display: flex;
          flex-direction: column;
          transition: transform 0.2s ease, border-color 0.2s ease, box-shadow 0.2s ease;
        }

        .ra-map-card:hover {
          transform: translateY(-2px);
          border-color: var(--accent-blue);
          box-shadow: 0 12px 28px rgba(0, 0, 0, 0.35);
        }

        .ra-image-frame {
          position: relative;
          background: #ffffff;
          border-radius: 8px;
          overflow: hidden;
          margin-bottom: 16px;
          display: flex;
          align-items: center;
          justify-content: center;
        }

        .ra-gif-badge {
          position: absolute;
          top: 10px;
          left: 10px;
          z-index: 2;
          background-color: rgba(6, 16, 25, 0.88);
          border: 1px solid var(--nav-cyan);
          color: var(--nav-cyan);
          font-family: 'JetBrains Mono', monospace;
          font-size: 0.7rem;
          font-weight: 600;
          letter-spacing: 0.08em;
          padding: 4px 10px;
          border-radius: 4px;
        }

        .ra-img-natural {
          width: 100%;
          height: auto;
          object-fit: contain;
          display: block;
        }

        .ra-img-full {
          width: 100%;
          height: auto;
          max-height: 760px;
          object-fit: contain;
          display: block;
        }

        .ra-card-title {
          margin: 0 0 6px;
          font-family: 'Merriweather', Georgia, serif;
          font-size: 1.06rem;
          font-weight: 700;
          color: #ffffff;
          line-height: 1.35;
        }

        .ra-open-link {
          display: inline-flex;
          align-items: center;
          gap: 6px;
          font-family: 'Inter', sans-serif;
          font-size: 0.86rem;
          font-weight: 500;
          color: var(--accent-blue);
          text-decoration: none;
          width: fit-content;
        }

        .ra-open-link:hover {
          text-decoration: underline;
        }

        .ra-card-divider {
          width: 100%;
          border: none;
          border-top: 1px solid var(--border-divider);
          margin: 10px 0 12px;
        }

        .ra-card-desc {
          margin: 0;
          font-family: 'Inter', sans-serif;
          font-size: 0.9rem;
          color: var(--text-secondary);
          line-height: 1.5;
        }

        /* Side-by-Side Single Cards */
        .ra-map-card-horizontal {
          display: grid;
          grid-template-columns: 1.1fr 0.9fr;
          gap: 28px;
          align-items: center;
          padding: 20px;
        }

        .ra-map-card-horizontal .ra-image-frame {
          margin-bottom: 0;
        }

        .ra-map-card-horizontal .ra-card-content {
          display: flex;
          flex-direction: column;
          justify-content: center;
          padding: 0 12px;
        }

        /* Footer */
        .ra-footer {
          border-top: 1px solid rgba(77, 184, 255, 0.3);
          padding: 24px 0 40px;
          display: flex;
          align-items: center;
          justify-content: space-between;
          flex-wrap: wrap;
          gap: 16px;
        }

        .ra-footer-tagline {
          display: flex;
          align-items: center;
          gap: 12px;
          font-family: 'Merriweather', Georgia, serif;
          font-style: italic;
          font-size: 0.95rem;
          color: var(--text-secondary);
        }

        @media (max-width: 768px) {
          .ra-row-two-col,
          .ra-map-card-horizontal {
            grid-template-columns: 1fr;
          }

          .ra-hero-bg {
            width: 100%;
            opacity: 0.45;
          }
        }
      `}</style>

      {/* Portfolio Homepage Navigation */}
      <div className="ra-navbar-wrapper">
        <nav className="ra-navbar">
          <a href="/" className="ra-brand">
            <span className="ra-brand-box">
              <SatelliteIcon size={18} />
            </span>
            <div>
              <div className="ra-brand-name">ANKITA BOSE</div>
              <div className="ra-brand-role">GIS ANALYST &middot; RS SPECIALIST</div>
            </div>
          </a>

          <ul className="ra-nav-links">
            <li><a href="/#about">About</a></li>
            <li><a href="/#skills">Skills</a></li>
            <li><a href="/#projects" className="active">Projects</a></li>
            <li><a href="/#dissertation">Dissertation</a></li>
            <li><a href="/#contact">Contact</a></li>
          </ul>

          <a href="/#contact" className="ra-nav-cta">Get in Touch</a>
        </nav>
      </div>

      {/* Blended West Bengal Satellite Hero Background */}
      <div className="ra-hero-bg" aria-hidden="true" />

      <div className="ra-container">
        {/* Hero Header */}
        <header className="ra-hero">
          <div className="ra-hero-title-row">
            <h1 className="ra-h1">TEMPORAL MAPPING</h1>
            <span className="ra-hero-line" />
          </div>
          <p className="ra-hero-subtitle">
            Multi-temporal change detection and time-series mapping of land use, forest regeneration, and urban growth from satellite archives.
          </p>
        </header>

        {/* 3-Row Map Gallery */}
        <main id="projects" className="ra-portfolio-rows">
          {/* Row 1: Serampore Animated GIF & LULC Mixing */}
          <section className="ra-row-two-col" aria-label="Row 1 Serampore Temporal Urban and LULC Analysis">
            {ROW_ONE_SERAMPORE.map((project) => (
              <MapCard key={project.id} project={project} />
            ))}
          </section>

          {/* Row 2: Bankura Forest Change Detection (Landscape Side-by-Side) */}
          <section className="ra-row-single-col" aria-label="Row 2 Bankura Forest Change Detection">
            <MapCard project={ROW_TWO_FOREST_CHANGE} isFullWidth />
          </section>

          {/* Row 3: Bishnupur Forest Area (Portrait Side-by-Side) */}
          <section className="ra-row-single-col" aria-label="Row 3 Bishnupur Forest Area">
            <MapCard project={ROW_THREE_BISHNUPUR} isFullWidth />
          </section>
        </main>

        {/* Footer */}
        <footer className="ra-footer">
          <div className="ra-footer-tagline">
            <span className="ra-brand-box">
              <SatelliteIcon size={16} />
            </span>
            <span>Spatial Insights. Sustainable Tomorrow.</span>
          </div>
        </footer>
      </div>
    </div>
  );
};

export const Route = createFileRoute('/temporal_mapping')({
  component: TemporalMapping,
});