import { Printer, X } from 'lucide-react';
import type { PortfolioData } from '../../data/portfolio';
import { useModalDialog } from '../../hooks/useModalDialog';

interface ResumeModalProps {
  isOpen: boolean;
  onClose: () => void;
  data: PortfolioData;
}

export function ResumeModal({ isOpen, onClose, data }: ResumeModalProps) {
  const dialogRef = useModalDialog(isOpen, onClose);
  const { profile, education, projects, skills, certifications, problemSolving } = data;

  return (
    <dialog
      ref={dialogRef}
      className="sheet-dialog"
      style={{ '--sheet-bg': '#f4f4f1' } as React.CSSProperties}
      closedby="any"
      aria-labelledby="resume-modal-title"
    >
      <div className="sheet-scroll">
        <div className="sheet-inner sheet-inner--wide">
          <div className="no-print" style={{ marginBottom: '1.25rem' }}>
            <div className="sheet-kicker">CURRICULUM VITAE · 1-PAGE PRINTABLE</div>
            <h1 id="resume-modal-title" className="sheet-title">
              {profile.name} — Resume
            </h1>
          </div>

          <article className="resume-sheet">
            <header className="resume-sheet-header">
              <div>
                <h2 className="resume-sheet-name">{profile.name}</h2>
                <div>{profile.degreeLine}</div>
              </div>
              <div className="resume-sheet-meta">
                <div>{profile.email}</div>
                <div>{profile.website}</div>
                <div>
                  {profile.location} · {profile.socials.githubHandle}
                </div>
              </div>
            </header>

            <section className="resume-block">
              <h3 className="resume-block-title">Education</h3>
              {education.map((edu) => (
                <div key={edu.degree} style={{ marginBlockEnd: '0.45rem' }}>
                  <div className="resume-row">
                    <span>{edu.degree}</span>
                    <span>{edu.period}</span>
                  </div>
                  <div className="resume-subrow">
                    <span>
                      {edu.institution}, {edu.location}
                    </span>
                    <span>{edu.grade}</span>
                  </div>
                </div>
              ))}
            </section>

            <section className="resume-block">
              <h3 className="resume-block-title">Project Experience</h3>
              {projects.map((proj) => (
                <div key={proj.id} style={{ marginBlockEnd: '0.65rem' }}>
                  <div className="resume-row">
                    <span>
                      {proj.title} ({proj.stack.join(', ')})
                    </span>
                    <span>{proj.year}</span>
                  </div>
                  <div>
                    {proj.summary} <strong>Metrics / Deployment:</strong> {proj.impactMetric}.
                  </div>
                </div>
              ))}
            </section>

            <section className="resume-block">
              <h3 className="resume-block-title">Technical Skills</h3>
              {skills.map((group) => (
                <div key={group.category} style={{ marginBlockEnd: '0.25rem' }}>
                  <strong>{group.category}:</strong>{' '}
                  {group.items.map((item) => item.name).join(', ')}
                </div>
              ))}
            </section>

            <section className="resume-block">
              <h3 className="resume-block-title">Certifications &amp; Training</h3>
              <ul style={{ margin: '0.25rem 0 0', paddingInlineStart: '1.1rem' }}>
                {certifications.map((cert) => (
                  <li key={cert.title}>
                    <strong>{cert.title}</strong> — {cert.issuer}
                  </li>
                ))}
              </ul>
            </section>

            <section className="resume-block">
              <h3 className="resume-block-title">Achievements &amp; Problem Solving</h3>
              <ul style={{ margin: '0.25rem 0 0', paddingInlineStart: '1.1rem' }}>
                {problemSolving.map((item) => (
                  <li key={item.platform}>
                    <strong>{item.platform}:</strong> {item.summary}
                  </li>
                ))}
              </ul>
            </section>
          </article>
        </div>
      </div>

      <div className="fog fog-top" aria-hidden="true" />
      <div className="fog fog-bottom" aria-hidden="true" />

      <button
        type="button"
        className="sheet-action-pill"
        onClick={() => window.print()}
      >
        <Printer size={14} aria-hidden="true" />
        Print / Save PDF
      </button>

      <button
        type="button"
        className="sheet-close-btn"
        onClick={onClose}
        aria-label="Close resume preview"
        autoFocus
      >
        <X size={16} aria-hidden="true" />
      </button>
    </dialog>
  );
}
