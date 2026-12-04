import { useEffect, useRef, useState, type PointerEvent as ReactPointerEvent } from 'react';
import { Github, Linkedin, Mail, X } from 'lucide-react';
import portraitImg from '../../assets/portrait.jpg';
import type { PortfolioData } from '../../data/portfolio';
import { useModalDialog } from '../../hooks/useModalDialog';
import { XIcon } from '../icons/XIcon';

interface DeskSheetProps {
  isOpen: boolean;
  onClose: () => void;
  data: PortfolioData;
}

interface CardOffset {
  x: number;
  y: number;
}

function getIstAngles() {
  const now = new Date();
  const istParts = new Intl.DateTimeFormat('en-GB', {
    timeZone: 'Asia/Kolkata',
    hour: '2-digit',
    minute: '2-digit',
    second: '2-digit',
    hour12: false,
  }).formatToParts(now);

  const hour = Number(istParts.find((p) => p.type === 'hour')?.value ?? '0') % 12;
  const minute = Number(istParts.find((p) => p.type === 'minute')?.value ?? '0');
  const second = Number(istParts.find((p) => p.type === 'second')?.value ?? '0');
  const ms = now.getMilliseconds();

  const secAngle = (second + ms / 1000) * 6;
  const minAngle = (minute + second / 60) * 6;
  const hourAngle = (hour + minute / 60) * 30;
  return { hourAngle, minAngle, secAngle };
}

export function DeskSheet({ isOpen, onClose, data }: DeskSheetProps) {
  const dialogRef = useModalDialog(isOpen, onClose);
  const [angles, setAngles] = useState(getIstAngles);
  const [offsets, setOffsets] = useState<Record<string, CardOffset>>({});
  const [heldId, setHeldId] = useState<string | null>(null);
  const dragRef = useRef<{
    id: string;
    startX: number;
    startY: number;
    originX: number;
    originY: number;
  } | null>(null);

  useEffect(() => {
    if (!isOpen) return;
    let rafId = 0;
    const tick = () => {
      setAngles(getIstAngles());
      rafId = requestAnimationFrame(tick);
    };
    rafId = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(rafId);
  }, [isOpen]);

  function startDrag(id: string, event: ReactPointerEvent<HTMLElement>) {
    if ((event.target as HTMLElement).closest('a, button')) return;
    event.currentTarget.setPointerCapture(event.pointerId);
    const current = offsets[id] ?? { x: 0, y: 0 };
    dragRef.current = {
      id,
      startX: event.clientX,
      startY: event.clientY,
      originX: current.x,
      originY: current.y,
    };
    setHeldId(id);
  }

  function onDrag(event: ReactPointerEvent<HTMLElement>) {
    const active = dragRef.current;
    if (!active) return;
    const dx = active.originX + (event.clientX - active.startX);
    const dy = active.originY + (event.clientY - active.startY);
    setOffsets((prev) => ({ ...prev, [active.id]: { x: dx, y: dy } }));
  }

  function endDrag() {
    dragRef.current = null;
    setHeldId(null);
  }

  const cardStyle = (id: string, x: string, y: string, rot: string) => {
    const offset = offsets[id] ?? { x: 0, y: 0 };
    return {
      '--x': x,
      '--y': y,
      '--rot': rot,
      '--dx': `${offset.x}px`,
      '--dy': `${offset.y}px`,
    } as React.CSSProperties;
  };

  return (
    <dialog
      ref={dialogRef}
      className="sheet-dialog"
      style={{ '--sheet-bg': '#faf9f7' } as React.CSSProperties}
      closedby="any"
      aria-labelledby="desk-sheet-title"
    >
      <div className="sheet-scroll">
        <div className="sheet-inner sheet-inner--wide">
          <h1 id="desk-sheet-title" className="sr-only">
            Rajkumar Bagariya — Desk &amp; Snapshot
          </h1>

          <div className="desk-frame">
            <header className="desk-head">
              <span>Desk · Drag cards to rearrange</span>
              <span className="desk-place">
                {data.profile.location} · {data.profile.campusLocation} (IST)
              </span>
            </header>

            <div className="desk-stage">
              <figure
                className={`desk-card desk-photo ${heldId === 'photo' ? 'is-held' : ''}`}
                style={cardStyle('photo', '3%', '6%', '-4deg')}
                onPointerDown={(e) => startDrag('photo', e)}
                onPointerMove={onDrag}
                onPointerUp={endDrag}
                onPointerCancel={endDrag}
              >
                <img
                  src={portraitImg}
                  alt="Rajkumar Bagariya"
                  width={240}
                  height={240}
                  draggable={false}
                  decoding="async"
                />
                <figcaption>Rajkumar · Rajasthan</figcaption>
              </figure>

              <figure
                className={`desk-card desk-clock ${heldId === 'clock' ? 'is-held' : ''}`}
                style={cardStyle('clock', '41%', '12%', '0deg')}
                onPointerDown={(e) => startDrag('clock', e)}
                onPointerMove={onDrag}
                onPointerUp={endDrag}
                onPointerCancel={endDrag}
              >
                <svg viewBox="0 0 200 200" role="img" aria-label="Live local time in Rajasthan, India">
                  <circle className="clock-face" cx="100" cy="100" r="96" />
                  <g className="clock-ticks">
                    {Array.from({ length: 60 }, (_, idx) => {
                      const isHour = idx % 5 === 0;
                      return (
                        <line
                          key={idx}
                          x1="100"
                          y1="14"
                          x2="100"
                          y2={isHour ? 26 : 20}
                          strokeWidth={isHour ? 2.4 : 1}
                          transform={`rotate(${idx * 6} 100 100)`}
                        />
                      );
                    })}
                  </g>
                  <g className="clock-numerals">
                    {[12, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11].map((num, idx) => {
                      const rad = ((idx * 30 - 90) * Math.PI) / 180;
                      const nx = 100 + Math.cos(rad) * 62;
                      const ny = 100 + Math.sin(rad) * 62;
                      return (
                        <text key={num} x={nx.toFixed(1)} y={ny.toFixed(1)}>
                          {num}
                        </text>
                      );
                    })}
                  </g>
                  <g className="clock-hand" transform={`rotate(${angles.hourAngle} 100 100)`}>
                    <rect x="96.5" y="48" width="7" height="60" rx="1" />
                  </g>
                  <g className="clock-hand" transform={`rotate(${angles.minAngle} 100 100)`}>
                    <rect x="97.5" y="22" width="5" height="86" rx="1" />
                  </g>
                  <g
                    className="clock-hand clock-second"
                    transform={`rotate(${angles.secAngle} 100 100)`}
                  >
                    <rect x="99.2" y="18" width="1.6" height="102" />
                    <circle cx="100" cy="128" r="6" />
                  </g>
                  <circle className="clock-cap" cx="100" cy="100" r="4" />
                </svg>
              </figure>

              <article
                className={`desk-card desk-note ${heldId === 'ocean' ? 'is-held' : ''}`}
                style={cardStyle('ocean', '5%', '58%', '2.5deg')}
                onPointerDown={(e) => startDrag('ocean', e)}
                onPointerMove={onDrag}
                onPointerUp={endDrag}
                onPointerCancel={endDrag}
              >
                <div className="desk-note-kicker">Ocean Subsurface AI</div>
                <div className="desk-note-value">R² = 0.9814 (98.14%)</div>
                <div className="desk-note-desc">
                  2,214 CNN patches · 14 depth levels (5 m – 1,000 m) · RMSE 0.9861 °C
                </div>
              </article>

              <article
                className={`desk-card desk-note ${heldId === 'degree' ? 'is-held' : ''}`}
                style={cardStyle('degree', '67%', '6%', '3.5deg')}
                onPointerDown={(e) => startDrag('degree', e)}
                onPointerMove={onDrag}
                onPointerUp={endDrag}
                onPointerCancel={endDrag}
              >
                <div className="desk-note-kicker">JECRC Foundation</div>
                <div className="desk-note-value">CGPA 8.3 / 10</div>
                <div className="desk-note-desc">
                  B.Tech Artificial Intelligence &amp; Data Science · Expected Aug 2029
                </div>
              </article>

              <article
                className={`desk-card desk-live ${heldId === 'dsa' ? 'is-held' : ''}`}
                style={cardStyle('dsa', '36%', '60%', '-1.5deg')}
                onPointerDown={(e) => startDrag('dsa', e)}
                onPointerMove={onDrag}
                onPointerUp={endDrag}
                onPointerCancel={endDrag}
              >
                <span className="desk-bars" aria-hidden="true">
                  <i />
                  <i />
                  <i />
                </span>
                <div>
                  <div style={{ fontSize: '0.72rem', color: '#15803d', fontFamily: 'var(--font-mono)' }}>
                    Active DSA Streak
                  </div>
                  <div style={{ fontSize: '0.9rem', fontWeight: 600 }}>200 LeetCode Solved</div>
                  <div style={{ fontSize: '0.78rem', color: '#666666' }}>
                    + Regular Codeforces practice
                  </div>
                </div>
              </article>

              <article
                className={`desk-card desk-book ${heldId === 'certs' ? 'is-held' : ''}`}
                style={cardStyle('certs', '69%', '53%', '-3deg')}
                onPointerDown={(e) => startDrag('certs', e)}
                onPointerMove={onDrag}
                onPointerUp={endDrag}
                onPointerCancel={endDrag}
              >
                <div className="desk-note-kicker">Completed Training</div>
                <div style={{ marginBlockStart: '0.35rem', fontSize: '0.88rem', fontWeight: 600 }}>
                  CS50AI · CS50P · Cisco DS
                </div>
                <div className="desk-note-desc">
                  Python, TensorFlow, scikit-learn, xarray, Docker, NetCDF
                </div>
              </article>

              <nav
                aria-label="Desk quick links"
                className={`desk-card desk-social ${heldId === 'social' ? 'is-held' : ''}`}
                style={cardStyle('social', '41%', '83%', '1.5deg')}
                onPointerDown={(e) => startDrag('social', e)}
                onPointerMove={onDrag}
                onPointerUp={endDrag}
                onPointerCancel={endDrag}
              >
                <div className="desk-social-links">
                  {data.profile.socials.linkedin && (
                    <a
                      href={data.profile.socials.linkedin}
                      target="_blank"
                      rel="noreferrer"
                      aria-label="LinkedIn"
                      title="LinkedIn"
                    >
                      <Linkedin size={18} aria-hidden="true" />
                    </a>
                  )}
                  {data.profile.socials.x && (
                    <a
                      href={data.profile.socials.x}
                      target="_blank"
                      rel="noreferrer"
                      aria-label="X"
                      title="X (@Rajkumar9672j)"
                    >
                      <XIcon size={16} />
                    </a>
                  )}
                  <a
                    href={data.profile.socials.github}
                    target="_blank"
                    rel="noreferrer"
                    aria-label="GitHub"
                    title="GitHub (strangerboy00)"
                  >
                    <Github size={18} aria-hidden="true" />
                  </a>
                  <a
                    href={`mailto:${data.profile.email}`}
                    aria-label="Email"
                    title={data.profile.email}
                  >
                    <Mail size={18} aria-hidden="true" />
                  </a>
                </div>
              </nav>
            </div>
          </div>
        </div>
      </div>

      <div className="fog fog-top" aria-hidden="true" />
      <div className="fog fog-bottom" aria-hidden="true" />

      <button
        type="button"
        className="sheet-close-btn"
        onClick={onClose}
        aria-label="Close desk view"
        autoFocus
      >
        <X size={16} aria-hidden="true" />
      </button>
    </dialog>
  );
}
