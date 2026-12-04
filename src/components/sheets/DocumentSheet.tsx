import { X } from 'lucide-react';
import type { PortfolioData } from '../../data/portfolio';
import { useModalDialog } from '../../hooks/useModalDialog';

export type DocumentKind = 'certifications' | 'education' | null;

interface DocumentSheetProps {
  kind: DocumentKind;
  onClose: () => void;
  data: PortfolioData;
}

export function DocumentSheet({ kind, onClose, data }: DocumentSheetProps) {
  const dialogRef = useModalDialog(Boolean(kind), onClose);
  const sheetBg = kind === 'certifications' ? '#e8ebe3' : '#ebe7dc';

  return (
    <dialog
      ref={dialogRef}
      className="sheet-dialog"
      style={{ '--sheet-bg': sheetBg } as React.CSSProperties}
      closedby="any"
      aria-labelledby="document-sheet-title"
    >
      {kind === 'certifications' ? (
        <div className="sheet-scroll">
          <div className="sheet-inner">
            <div className="sheet-kicker">CREDENTIALS &amp; TRAINING</div>
            <h1 id="document-sheet-title" className="sheet-title">
              Certifications &amp; Algorithmic Practice
            </h1>

            <div className="sheet-story" style={{ marginTop: '1.75rem' }}>
              <p>
                Structured coursework in Python programming, artificial intelligence, and data
                science paired with consistent competitive programming practice.
              </p>

              <h2>Completed Certifications</h2>
              <ul>
                {data.certifications.map((cert) => (
                  <li key={cert.title}>
                    <strong>{cert.title}</strong> — {cert.issuer}
                  </li>
                ))}
              </ul>

              <h2>Problem Solving &amp; DSA</h2>
              <ul>
                {data.problemSolving.map((item) => (
                  <li key={item.platform}>
                    <strong>{item.platform}:</strong> {item.summary}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      ) : kind === 'education' ? (
        <div className="sheet-scroll">
          <div className="sheet-inner">
            <div className="sheet-kicker">ACADEMIC PROFILE</div>
            <h1 id="document-sheet-title" className="sheet-title">
              Education &amp; Focus Areas
            </h1>

            <dl className="case-facts" style={{ marginTop: '1.75rem' }}>
              {data.education.map((edu) => (
                <div key={edu.degree} style={{ display: 'contents' }}>
                  <div>
                    <dt>Degree</dt>
                    <dd>{edu.degree}</dd>
                  </div>
                  <div>
                    <dt>Institution</dt>
                    <dd>
                      {edu.institution}, {edu.location}
                    </dd>
                  </div>
                  <div>
                    <dt>CGPA</dt>
                    <dd>{edu.grade}</dd>
                  </div>
                  <div>
                    <dt>Graduation</dt>
                    <dd>{edu.period}</dd>
                  </div>
                </div>
              ))}
            </dl>

            <div className="sheet-story">
              <h2>Areas of Interest</h2>
              <p>
                Applied machine learning, deep learning, AI-based prediction systems, data science,
                and Python-based analysis of real-world datasets—connecting programming fundamentals
                with practical data-driven problems.
              </p>

              <h2>Technical Focus</h2>
              <ul>
                {data.about.focusAreas.map((area) => (
                  <li key={area}>{area}</li>
                ))}
              </ul>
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
        aria-label="Close document"
        autoFocus
      >
        <X size={16} aria-hidden="true" />
      </button>
    </dialog>
  );
}
