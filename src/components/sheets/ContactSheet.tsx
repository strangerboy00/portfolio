import { useState, type FormEvent } from 'react';
import { Check, Copy, Send, X } from 'lucide-react';
import type { PortfolioData } from '../../data/portfolio';
import { useModalDialog } from '../../hooks/useModalDialog';

interface ContactSheetProps {
  isOpen: boolean;
  onClose: () => void;
  data: PortfolioData;
}

export function ContactSheet({ isOpen, onClose, data }: ContactSheetProps) {
  const dialogRef = useModalDialog(isOpen, onClose);
  const { profile } = data;
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [message, setMessage] = useState('');
  const [copied, setCopied] = useState(false);
  const [feedback, setFeedback] = useState<string | null>(null);

  async function handleCopy() {
    try {
      await navigator.clipboard.writeText(profile.email);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2200);
    } catch {
      window.location.href = `mailto:${profile.email}`;
    }
  }

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const subject = encodeURIComponent(`Portfolio inquiry from ${name.trim()}`);
    const body = encodeURIComponent(
      `Hi ${profile.firstName},\n\n${message.trim()}\n\n— ${name.trim()} (${email.trim()})`,
    );
    window.location.href = `mailto:${profile.email}?subject=${subject}&body=${body}`;
    setFeedback(`Opened your mail app addressed to ${profile.email}.`);
  }

  return (
    <dialog
      ref={dialogRef}
      className="sheet-dialog"
      style={{ '--sheet-bg': '#faf9f7' } as React.CSSProperties}
      closedby="any"
      aria-labelledby="contact-sheet-title"
    >
      <div className="sheet-scroll">
        <div className="sheet-inner">
          <div className="sheet-kicker">GET IN TOUCH</div>
          <h1 id="contact-sheet-title" className="sheet-title">
            Say hello
          </h1>

          <dl className="case-facts">
            <div>
              <dt>Email</dt>
              <dd style={{ display: 'flex', alignItems: 'center', gap: '0.65rem', flexWrap: 'wrap' }}>
                <button type="button" className="hand-link" onClick={handleCopy}>
                  {profile.email}
                </button>
                <span style={{ fontSize: '0.78rem', color: 'var(--color-paper-muted)' }}>
                  {copied ? (
                    <span style={{ display: 'inline-flex', alignItems: 'center', gap: '0.25rem' }}>
                      <Check size={13} aria-hidden="true" /> Copied
                    </span>
                  ) : (
                    <span style={{ display: 'inline-flex', alignItems: 'center', gap: '0.25rem' }}>
                      <Copy size={13} aria-hidden="true" /> click to copy
                    </span>
                  )}
                </span>
              </dd>
            </div>
            <div>
              <dt>GitHub</dt>
              <dd>
                <a
                  href={profile.socials.github}
                  target="_blank"
                  rel="noreferrer"
                  className="hand-link"
                >
                  {profile.socials.githubHandle} ↗
                </a>
              </dd>
            </div>
            {profile.socials.linkedin && (
              <div>
                <dt>LinkedIn</dt>
                <dd>
                  <a
                    href={profile.socials.linkedin}
                    target="_blank"
                    rel="noreferrer"
                    className="hand-link"
                  >
                    rajkumar-bagariya ↗
                  </a>
                </dd>
              </div>
            )}
            {profile.socials.x && (
              <div>
                <dt>X</dt>
                <dd>
                  <a
                    href={profile.socials.x}
                    target="_blank"
                    rel="noreferrer"
                    className="hand-link"
                  >
                    @Rajkumar9672j ↗
                  </a>
                </dd>
              </div>
            )}
            <div>
              <dt>Location</dt>
              <dd>
                {profile.location} · {profile.campusLocation}
              </dd>
            </div>
          </dl>

          <form className="contact-form" onSubmit={handleSubmit}>
            <div className="form-field">
              <label htmlFor="sheet-name" className="form-label">
                Your Name
              </label>
              <input
                id="sheet-name"
                type="text"
                className="form-input"
                required
                minLength={2}
                placeholder="Your name"
                value={name}
                onChange={(e) => setName(e.target.value)}
              />
            </div>

            <div className="form-field">
              <label htmlFor="sheet-email" className="form-label">
                Email Address
              </label>
              <input
                id="sheet-email"
                type="email"
                className="form-input"
                required
                placeholder="you@company.com"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
              />
            </div>

            <div className="form-field">
              <label htmlFor="sheet-msg" className="form-label">
                Message
              </label>
              <textarea
                id="sheet-msg"
                className="form-textarea"
                required
                minLength={10}
                placeholder="Hi Rajkumar, I'd like to discuss an AI/ML project or internship..."
                value={message}
                onChange={(e) => setMessage(e.target.value)}
              />
            </div>

            <button type="submit" className="pill-btn">
              <Send size={14} aria-hidden="true" />
              Draft Email Message
            </button>

            {feedback && (
              <p style={{ fontSize: '0.84rem', color: '#15803d' }} role="status">
                {feedback}
              </p>
            )}
          </form>
        </div>
      </div>

      <div className="fog fog-top" aria-hidden="true" />
      <div className="fog fog-bottom" aria-hidden="true" />

      <button
        type="button"
        className="sheet-close-btn"
        onClick={onClose}
        aria-label="Close contact sheet"
        autoFocus
      >
        <X size={16} aria-hidden="true" />
      </button>
    </dialog>
  );
}
