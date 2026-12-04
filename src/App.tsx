import { useEffect, useRef, useState, type MouseEvent } from 'react';
import { Github, Linkedin, Sparkles } from 'lucide-react';
import portraitImg from './assets/portrait.jpg';
import { ContactSheet } from './components/sheets/ContactSheet';
import { DeskSheet } from './components/sheets/DeskSheet';
import { DocumentSheet, type DocumentKind } from './components/sheets/DocumentSheet';
import {
  HairlineCodeBug,
  InkLoopStroke,
  InkSquiggleStroke,
  MarginGpuCat,
} from './components/doodles/PlayfulDoodles';
import { ProjectDiagram } from './components/diagrams/ProjectDiagram';
import { ProjectModal } from './components/sheets/ProjectModal';
import { ResumeModal } from './components/sheets/ResumeModal';
import { XIcon } from './components/icons/XIcon';
import { portfolioData, type ProjectItem } from './data/portfolio';

const TOOLKIT_ROWS = [
  {
    num: '01',
    title: 'Programming Languages',
    brief: 'Python · C++ · SQL · HTML · CSS',
    detail:
      'Writing clean Python for data pipelines and ML workflows, C++ for algorithmic problem solving, SQL for structured queries, and HTML/CSS for web interfaces.',
    pills: ['Python', 'C++', 'SQL', 'HTML', 'CSS'],
  },
  {
    num: '02',
    title: 'ML, Deep Learning & Data',
    brief: 'NumPy · scikit-learn · TensorFlow · xarray · Streamlit',
    detail:
      'Building end-to-end supervised and deep-learning pipelines—from NetCDF geospatial array alignment and CNN patch generation to RandomForest ensembles and interactive Streamlit apps.',
    pills: ['NumPy', 'scikit-learn', 'TensorFlow', 'xarray', 'Streamlit'],
  },
  {
    num: '03',
    title: 'Tools & Scientific Formats',
    brief: 'Docker · Git · GitHub · NetCDF',
    detail:
      'Reproducible project environments with Docker, version control and collaboration via Git/GitHub, and multi-dimensional oceanographic climate data processing in NetCDF.',
    pills: ['Docker', 'Git', 'GitHub', 'NetCDF'],
  },
  {
    num: '04',
    title: 'Problem Solving & DSA',
    brief: '200 LeetCode · Codeforces',
    detail:
      'Solved 200 problems on LeetCode covering arrays, trees, graphs, recursion, and dynamic programming, alongside regular Codeforces practice to sharpen implementation speed.',
    pills: ['200 LeetCode Solved', 'Codeforces', 'Data Structures', 'Algorithms'],
  },
];

function AnimatedWords({
  text,
  startDelay = 0.08,
}: {
  text: string;
  startDelay?: number;
}) {
  const words = text.split(' ');
  return (
    <>
      {words.map((word, index) => (
        <span key={`${word}-${index}`}>
          <span
            className="hero-word"
            style={{ animationDelay: `${(startDelay + index * 0.032).toFixed(2)}s` }}
          >
            {word}
          </span>
          {index < words.length - 1 ? ' ' : ''}
        </span>
      ))}
    </>
  );
}

export function App() {
  const { profile, projects } = portfolioData;

  const [copiedEmail, setCopiedEmail] = useState(false);
  const [activeProject, setActiveProject] = useState<ProjectItem | null>(null);
  const [activeDoc, setActiveDoc] = useState<DocumentKind>(null);
  const [isResumeOpen, setIsResumeOpen] = useState(false);
  const [isDeskOpen, setIsDeskOpen] = useState(false);
  const [isContactOpen, setIsContactOpen] = useState(false);
  const [openRow, setOpenRow] = useState<string | null>('01');
  const [isQuietMode, setIsQuietMode] = useState(false);
  const [doodlesDrawn, setDoodlesDrawn] = useState(false);

  // Floating cursor peek card state
  const [peekProject, setPeekProject] = useState<ProjectItem | null>(null);
  const [peekPos, setPeekPos] = useState({ x: 0, y: 0 });

  // Inverted night-ink footer observer
  const footerRef = useRef<HTMLElement | null>(null);
  const [isFooterSigned, setIsFooterSigned] = useState(false);

  useEffect(() => {
    const timer = window.setTimeout(() => setDoodlesDrawn(true), 220);
    return () => window.clearTimeout(timer);
  }, []);

  useEffect(() => {
    const footer = footerRef.current;
    if (!footer) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const entry = entries[0];
        if (!entry) return;
        const active = entry.isIntersecting;
        document.documentElement.classList.toggle('is-inverted', active);
        if (active) setIsFooterSigned(true);
      },
      { threshold: 0.35 },
    );

    observer.observe(footer);
    return () => {
      observer.disconnect();
      document.documentElement.classList.remove('is-inverted');
    };
  }, []);

  async function handleCopyEmail() {
    try {
      await navigator.clipboard.writeText(profile.email);
      setCopiedEmail(true);
      window.setTimeout(() => setCopiedEmail(false), 2200);
    } catch {
      window.location.href = `mailto:${profile.email}`;
    }
  }

  function handleTilePointerMove(event: MouseEvent<HTMLDivElement>) {
    const rect = event.currentTarget.getBoundingClientRect();
    const x = ((event.clientX - rect.left) / rect.width) * 100;
    const y = ((event.clientY - rect.top) / rect.height) * 100;
    event.currentTarget.style.setProperty('--lx', `${x.toFixed(1)}%`);
    event.currentTarget.style.setProperty('--ly', `${y.toFixed(1)}%`);
    event.currentTarget.style.setProperty('--lo', '1');
  }

  function handleTilePointerLeave(event: MouseEvent<HTMLDivElement>) {
    event.currentTarget.style.setProperty('--lo', '0');
  }

  function clampPeek(clientX: number, clientY: number) {
    return {
      x: Math.max(12, Math.min(clientX + 16, window.innerWidth - 272)),
      y: Math.max(12, Math.min(clientY + 18, window.innerHeight - 190)),
    };
  }

  function showPeek(project: ProjectItem, event: MouseEvent<HTMLElement>) {
    setPeekProject(project);
    setPeekPos(clampPeek(event.clientX, event.clientY));
  }

  function movePeek(event: MouseEvent<HTMLElement>) {
    setPeekPos(clampPeek(event.clientX, event.clientY));
  }

  function hidePeek() {
    setPeekProject(null);
  }

  const oceanProject = projects[0];
  const churnProject = projects[1];

  return (
    <>
      <a href="#main-content" className="skip-link no-print">
        Skip to content
      </a>

      <main id="main-content" className="no-print">
        {/* Hero & Identity */}
        <section id="about" className="site-section">
          <div className="content-width">
            <header className="hero-identity">
              <div className="identity-block identity-group">
                <button
                  type="button"
                  className="avatar-btn"
                  onClick={() => setIsDeskOpen(true)}
                  aria-label="Open interactive desk"
                >
                  {!isQuietMode && (
                    <span className="avatar-doodle-note" aria-hidden="true">
                      not a GAN ;)
                    </span>
                  )}
                  <img
                    src={portraitImg}
                    alt="Rajkumar Bagariya"
                    className="identity-avatar"
                    width={42}
                    height={42}
                    fetchPriority="high"
                    decoding="async"
                  />
                </button>
                <div>
                  <h1 className="name">
                    <button
                      type="button"
                      className="name-open"
                      onClick={() => setIsDeskOpen(true)}
                      aria-expanded={isDeskOpen}
                    >
                      <span className="name-row">
                        <span>{profile.name}</span>
                        <span className="name-badge-hint">
                          <Sparkles size={10} aria-hidden="true" />
                          Desk
                        </span>
                      </span>
                    </button>
                  </h1>
                  <span className="title">B.Tech AI &amp; Data Science · Class of 2029</span>
                </div>
              </div>

              <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', flexWrap: 'wrap' }}>
                <button
                  type="button"
                  role="switch"
                  aria-checked={isQuietMode}
                  className="quiet-toggle"
                  onClick={() => setIsQuietMode((q) => !q)}
                  title={isQuietMode ? 'Turn playful doodles back on' : 'Hide playful doodles'}
                >
                  <span>Quiet</span>
                  <span className="quiet-toggle-track" aria-hidden="true">
                    <span className="quiet-toggle-knob" />
                  </span>
                </button>

                <button type="button" className="now-pill" onClick={handleCopyEmail}>
                  <span className="now-pill-dot" aria-hidden="true" />
                  <span>{copiedEmail ? 'Email copied' : 'Available'}</span>
                </button>
              </div>
            </header>

            <div className="hero-statement">
              <p>
                <AnimatedWords text="I’m a B.Tech student in Artificial Intelligence & Data Science at" />{' '}
                <span className={`doodle-wrap ${doodlesDrawn ? 'is-drawn' : ''}`}>
                  <button
                    type="button"
                    className="hand-link"
                    onClick={() => setActiveDoc('education')}
                  >
                    JECRC Foundation
                  </button>
                  {!isQuietMode && <InkLoopStroke drawn={doodlesDrawn} />}
                </span>
                <AnimatedWords text=", building Python ML pipelines and practical AI apps—from" startDelay={0.42} />{' '}
                <button
                  type="button"
                  className="hand-link"
                  onMouseEnter={(e) => showPeek(oceanProject, e)}
                  onMouseMove={movePeek}
                  onMouseLeave={hidePeek}
                  onClick={() => {
                    hidePeek();
                    setActiveProject(oceanProject);
                  }}
                >
                  ocean temperature forecasting
                </button>{' '}
                <AnimatedWords text="to" startDelay={0.68} />{' '}
                <button
                  type="button"
                  className="hand-link"
                  onMouseEnter={(e) => showPeek(churnProject, e)}
                  onMouseMove={movePeek}
                  onMouseLeave={hidePeek}
                  onClick={() => {
                    hidePeek();
                    setActiveProject(churnProject);
                  }}
                >
                  customer churn prediction
                </button>
                .
              </p>

              <p className={doodlesDrawn ? 'is-drawn' : ''} style={{ position: 'relative' }}>
                Working across Python, TensorFlow, scikit-learn, and xarray—paired with{' '}
                <span className="doodle-wrap">
                  <span>200 LeetCode problems solved</span>
                  {!isQuietMode && <InkSquiggleStroke drawn={doodlesDrawn} delay="0.65s" />}
                </span>{' '}
                and regular Codeforces practice.
                {!isQuietMode && (
                  <span className="hero-doodle-note" aria-hidden="true">
                    ← survived 8am labs!
                  </span>
                )}
              </p>
            </div>

            <div className="hero-quick-links">
              <button type="button" className="hand-link" onClick={() => setIsResumeOpen(true)}>
                Printable Resume
              </button>
              <a
                href={profile.socials.github}
                target="_blank"
                rel="noreferrer"
                className="hand-link"
              >
                GitHub (strangerboy00)
              </a>
              <button type="button" className="hand-link" onClick={() => setIsDeskOpen(true)}>
                Open interactive desk
              </button>
              <button type="button" className="hand-link" onClick={() => setIsContactOpen(true)}>
                Get in touch
              </button>
            </div>

            <div className="hero-meta-strip hairline-stage">
              {!isQuietMode && <HairlineCodeBug />}
              <div>
                <span className="meta-label">Institution</span>
                <span className="meta-value">{profile.university}</span>
              </div>
              <div>
                <span className="meta-label">CGPA</span>
                <span className="meta-value">{profile.cgpa}</span>
              </div>
              <div>
                <span className="meta-label">LeetCode</span>
                <span className="meta-value">200 Solved</span>
              </div>
              <div>
                <span className="meta-label">Graduation</span>
                <span className="meta-value">{profile.graduationYear}</span>
              </div>
            </div>
          </div>
        </section>

        {/* Projects as Spatial Tactile Tiles */}
        <section id="projects" className="site-section content-width">
          <header className="section-header">
            <h2 className="section-title">Selected Projects</h2>
            <span className="section-meta">02</span>
          </header>

          <div className="project-tiles-grid">
            {projects.map((project) => (
              <button
                key={project.id}
                type="button"
                className="project-tile"
                onClick={() => setActiveProject(project)}
              >
                <div
                  className="tile-frame"
                  onMouseMove={handleTilePointerMove}
                  onMouseLeave={handleTilePointerLeave}
                >
                  {!isQuietMode && (
                    <span className="tile-doodle-badge" aria-hidden="true">
                      {project.diagramType === 'ocean'
                        ? 'zero overfitting (trust)'
                        : '100 trees, 0 deforestation'}
                    </span>
                  )}
                  <div className="tile-visual">
                    <ProjectDiagram type={project.diagramType} title={project.title} />
                  </div>
                </div>
                <div className="tile-meta-row">
                  <span className="tile-title">{project.title}</span>
                  <span className="tile-year">{project.year}</span>
                </div>
                <span className="tile-subtitle">{project.impactMetric}</span>
              </button>
            ))}
          </div>

          <div className="hero-statement products-statement">
            <p>
              Alongside projects, I completed{' '}
              <button
                type="button"
                className="hand-link"
                onClick={() => setActiveDoc('certifications')}
              >
                CS50AI, CS50P &amp; Cisco Data Science
              </button>{' '}
              and keep my{' '}
              <button type="button" className="hand-link" onClick={() => setIsResumeOpen(true)}>
                one-page resume
              </button>{' '}
              ready to print.
            </p>
          </div>
        </section>

        {/* Quiet Numbered Technical Focus Grid */}
        <section id="toolkit" className="site-section content-width">
          <header className="section-header">
            <h2 className="section-title">Technical Toolkit &amp; Focus</h2>
            <span className="section-meta">04</span>
          </header>

          <div className="work-grid">
            {TOOLKIT_ROWS.map((row) => {
              const isOpen = openRow === row.num;
              return (
                <button
                  key={row.num}
                  type="button"
                  className="work-card"
                  aria-expanded={isOpen}
                  onClick={() => setOpenRow(isOpen ? null : row.num)}
                >
                  <span className="work-num">{row.num}</span>
                  <span className="work-head">
                    <h3>{row.title}</h3>
                    <span className="work-brief-tags">{row.brief}</span>
                  </span>
                  <span className="work-indicator" aria-hidden="true">
                    <svg viewBox="0 0 12 12" fill="none">
                      <path
                        d="M3.25 4.5L6 7.25L8.75 4.5"
                        stroke="currentColor"
                        strokeWidth="1.2"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      />
                    </svg>
                  </span>
                  <div className="work-body">
                    <p>{row.detail}</p>
                    <div className="work-pills">
                      {row.pills.map((pill) => (
                        <span key={pill} className="work-pill">
                          {pill}
                        </span>
                      ))}
                    </div>
                  </div>
                </button>
              );
            })}
          </div>
        </section>

        {/* Zoomed-out Document Sheet Rail */}
        <section id="credentials" className="site-section content-width">
          <header className="section-header">
            <h2 className="section-title">Documents &amp; Credentials</h2>
            <span className="section-meta">03</span>
          </header>

          <div className="doc-rail">
            <button
              type="button"
              className="doc-card-btn"
              onClick={() => setIsResumeOpen(true)}
            >
              <span
                className="card-doc"
                style={{ '--doc-bg': '#faf9f5' } as React.CSSProperties}
                aria-hidden="true"
              >
                <span className="card-doc-page">
                  <span className="doc-title">Rajkumar Bagariya</span>
                  <span className="doc-meta">B.Tech AI &amp; DS · CGPA 8.3/10</span>
                  <span className="doc-body">
                    <p>
                      Ocean subsurface temperature prediction across 14 depth levels achieving{' '}
                      <span className="doc-highlight">R² = 98.14%</span> from 2,214 CNN patches.
                    </p>
                    <p>
                      Telecom Customer Churn Platform using 100-tree RandomForest on Streamlit.
                    </p>
                  </span>
                </span>
              </span>
              <span className="doc-foot">
                <span className="doc-foot-title">Curriculum Vitae</span>
                <span className="doc-foot-meta">Print PDF</span>
              </span>
            </button>

            <button
              type="button"
              className="doc-card-btn"
              onClick={() => setActiveDoc('certifications')}
            >
              <span
                className="card-doc"
                style={{ '--doc-bg': '#dbe3d6' } as React.CSSProperties}
                aria-hidden="true"
              >
                <span className="card-doc-page">
                  <span className="doc-title">Certifications &amp; DSA</span>
                  <span className="doc-meta">Harvard CS50 · Cisco · LeetCode</span>
                  <span className="doc-body">
                    <p>
                      Completed CS50AI and CS50P alongside Cisco Data Science Essentials with
                      Python.
                    </p>
                    <p>
                      Solved <span className="doc-highlight">200 LeetCode</span> problems and
                      practice regularly on Codeforces.
                    </p>
                  </span>
                </span>
              </span>
              <span className="doc-foot">
                <span className="doc-foot-title">Training &amp; DSA</span>
                <span className="doc-foot-meta">03 Certs</span>
              </span>
            </button>

            <button
              type="button"
              className="doc-card-btn"
              onClick={() => setActiveDoc('education')}
            >
              <span
                className="card-doc"
                style={{ '--doc-bg': '#e6e1d3' } as React.CSSProperties}
                aria-hidden="true"
              >
                <span className="card-doc-page">
                  <span className="doc-title">JECRC Foundation</span>
                  <span className="doc-meta">Jaipur · August 2029</span>
                  <span className="doc-body">
                    <p>
                      Bachelor of Technology in Artificial Intelligence &amp; Data Science with{' '}
                      <span className="doc-highlight">CGPA 8.3/10</span>.
                    </p>
                    <p>
                      Focus: applied ML, deep learning, NetCDF geospatial workflows, and Python
                      data analysis.
                    </p>
                  </span>
                </span>
              </span>
              <span className="doc-foot">
                <span className="doc-foot-title">Education &amp; Focus</span>
                <span className="doc-foot-meta">2029</span>
              </span>
            </button>
          </div>
        </section>

        {/* Full-Viewport Inverted Night-Ink Footer */}
        <footer
          ref={footerRef}
          className={`site-footer content-width ${isFooterSigned ? 'is-signed' : ''}`}
        >
          <img
            className="footer-portrait"
            src={portraitImg}
            alt="Rajkumar Bagariya"
            width={160}
            height={200}
            loading="lazy"
            decoding="async"
          />

          <svg
            className="signature-svg"
            viewBox="0 0 220 68"
            role="img"
            aria-label="Rajkumar signature"
          >
            <path
              pathLength={1}
              d="M18 52 C20 28, 25 14, 29 12 C34 10, 44 12, 41 24 C38 33, 25 36, 23 36 C31 39, 39 48, 46 50 C52 51, 57 42, 62 39 C67 36, 70 43, 66 49 C63 52, 58 50, 61 43 C65 36, 72 47, 78 48 C83 49, 86 38, 88 33 C87 43, 86 58, 79 62 C75 64, 73 58, 79 52 C87 44, 98 20, 102 14 C100 28, 97 44, 96 50 C100 43, 107 36, 113 36 C108 42, 103 44, 101 44 C107 46, 113 50, 119 49 C125 48, 129 39, 131 39 C130 45, 131 50, 136 49 C140 48, 144 40, 145 39 C144 46, 146 50, 151 49 C155 48, 159 41, 162 39 C165 37, 167 44, 165 48 C163 50, 160 47, 163 42 C166 37, 173 40, 176 46 C179 49, 185 43, 189 40 C193 38, 198 44, 206 42"
            />
          </svg>

          <p className="footer-headline">Let’s build something meaningful with data and code.</p>

          <button type="button" className="hand-link" onClick={handleCopyEmail}>
            {copiedEmail ? 'Copied bagariyarajkumar@gmail.com' : profile.email}
          </button>

          <div className="footer-links">
            <button type="button" onClick={() => setIsResumeOpen(true)}>
              Resume
            </button>
            <button type="button" onClick={() => setIsDeskOpen(true)}>
              Desk
            </button>
            <button type="button" onClick={() => setIsContactOpen(true)}>
              Contact
            </button>
          </div>

          <div className="footer-social" aria-label="Social links">
            {profile.socials.linkedin && (
              <a
                href={profile.socials.linkedin}
                target="_blank"
                rel="noreferrer"
                aria-label="LinkedIn"
                title="LinkedIn"
              >
                <Linkedin size={18} aria-hidden="true" />
              </a>
            )}
            {profile.socials.x && (
              <a
                href={profile.socials.x}
                target="_blank"
                rel="noreferrer"
                aria-label="X"
                title="X (@Rajkumar9672j)"
              >
                <XIcon size={16} />
              </a>
            )}
            <a
              href={profile.socials.github}
              target="_blank"
              rel="noreferrer"
              aria-label="GitHub"
              title="GitHub"
            >
              <Github size={18} aria-hidden="true" />
            </a>
          </div>
        </footer>
      </main>

      {/* Ambient Edge Fog */}
      <div className="fog fog-top no-print" aria-hidden="true" />
      <div className="fog fog-bottom no-print" aria-hidden="true" />

      {/* Napping GPU Cat Companion */}
      {!isQuietMode && <MarginGpuCat />}

      {/* Floating Hero Hover Peek */}
      <div
        className={`hero-peek no-print ${peekProject ? 'is-visible' : ''}`}
        style={{
          transform: `translate3d(${peekPos.x}px, ${peekPos.y}px, 0) scale(${peekProject ? 1 : 0.94})`,
        }}
        aria-hidden="true"
      >
        {peekProject ? (
          <>
            <ProjectDiagram type={peekProject.diagramType} title={peekProject.title} />
            <div className="hero-peek-label">
              <span>{peekProject.title}</span>
              <span>{peekProject.year}</span>
            </div>
          </>
        ) : null}
      </div>

      {/* Modal Sheets */}
      <ProjectModal project={activeProject} onClose={() => setActiveProject(null)} />
      <DocumentSheet kind={activeDoc} onClose={() => setActiveDoc(null)} data={portfolioData} />
      <DeskSheet isOpen={isDeskOpen} onClose={() => setIsDeskOpen(false)} data={portfolioData} />
      <ContactSheet
        isOpen={isContactOpen}
        onClose={() => setIsContactOpen(false)}
        data={portfolioData}
      />
      <ResumeModal
        isOpen={isResumeOpen}
        onClose={() => setIsResumeOpen(false)}
        data={portfolioData}
      />
    </>
  );
}

export default App;
