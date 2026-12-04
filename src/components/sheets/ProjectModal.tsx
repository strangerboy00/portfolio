import { ArrowUpRight, Github, X } from 'lucide-react';
import type { ProjectItem } from '../../data/portfolio';
import { useModalDialog } from '../../hooks/useModalDialog';
import { ProjectDiagram } from '../diagrams/ProjectDiagram';

interface ProjectModalProps {
  project: ProjectItem | null;
  onClose: () => void;
}

const SHEET_TINTS: Record<ProjectItem['diagramType'], string> = {
  ocean: '#eef2eb',
  churn: '#f2efe8',
};

export function ProjectModal({ project, onClose }: ProjectModalProps) {
  const dialogRef = useModalDialog(Boolean(project), onClose);
  const sheetBg = project ? SHEET_TINTS[project.diagramType] : '#ffffff';

  return (
    <dialog
      ref={dialogRef}
      className="sheet-dialog"
      style={{ '--sheet-bg': sheetBg } as React.CSSProperties}
      closedby="any"
      aria-labelledby="case-study-title"
    >
      {project ? (
        <div className="sheet-scroll">
          <div className="sheet-inner">
            <div className="sheet-kicker">
              {project.index} / {project.category}
            </div>
            <h1 id="case-study-title" className="sheet-title">
              {project.title}
            </h1>
            <p style={{ marginTop: '0.45rem', color: 'var(--color-paper-muted)' }}>
              {project.subtitle}
            </p>

            <div className="sheet-wide">
              <div className="sheet-wide-card" style={{ background: '#ffffff' }}>
                <ProjectDiagram type={project.diagramType} title={project.title} />
              </div>
            </div>

            <div className="sheet-story">
              <p>{project.summary}</p>
            </div>

            <dl className="case-facts">
              <div>
                <dt>Focus</dt>
                <dd>{project.role}</dd>
              </div>
              <div>
                <dt>Result</dt>
                <dd>{project.impactMetric}</dd>
              </div>
              <div>
                <dt>Stack</dt>
                <dd>{project.stack.join(' · ')}</dd>
              </div>
              <div>
                <dt>GitHub</dt>
                <dd>
                  <a href={project.repoUrl} target="_blank" rel="noreferrer" className="hand-link">
                    View on GitHub ↗
                  </a>
                </dd>
              </div>
              {project.liveUrl && (
                <div>
                  <dt>Live Demo</dt>
                  <dd>
                    <a
                      href={project.liveUrl}
                      target="_blank"
                      rel="noreferrer"
                      className="hand-link"
                    >
                      Open application ↗
                    </a>
                  </dd>
                </div>
              )}
            </dl>

            <div className="sheet-story">
              <h2>Problem Context</h2>
              <p>{project.caseStudy.problem}</p>

              <h2>Pipeline &amp; Architecture</h2>
              <p>{project.caseStudy.architecture}</p>

              <h2>Key Engineering Decisions</h2>
              <ul>
                {project.caseStudy.decisions.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>

              <h2>Evaluation &amp; Outcome</h2>
              <p>{project.caseStudy.outcome}</p>
            </div>

            <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.75rem', marginTop: '2rem' }}>
              <a href={project.repoUrl} target="_blank" rel="noreferrer" className="pill-btn">
                <Github size={15} aria-hidden="true" />
                Source on GitHub
              </a>
              {project.liveUrl && (
                <a
                  href={project.liveUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="pill-btn"
                  style={{ background: '#ffffff', color: '#181818', border: '1px solid #d7d6d0' }}
                >
                  Live Demo
                  <ArrowUpRight size={15} aria-hidden="true" />
                </a>
              )}
            </div>
          </div>
        </div>
      ) : null}

      <div className="fog fog-top" aria-hidden="true" />
      <div className="fog fog-bottom" aria-hidden="true" />

      <button
        type="button"
        className="sheet-close-btn"
        onClick={onClose}
        aria-label="Close case study"
        autoFocus
      >
        <X size={16} aria-hidden="true" />
      </button>
    </dialog>
  );
}
