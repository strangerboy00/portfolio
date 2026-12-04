import { useEffect, useRef, useState } from 'react';

const CAT_QUIPS = [
  'bro my GPU is thermal throttling!',
  'R² = 0.9814 — please do NOT touch the weights',
  'still waiting for pip install tensorflow...',
  '200 LeetCode done, still forgot ; in C++',
  'need chai, not another epoch',
  'fine, model converged. happy now?',
  '01:00 AM · pushing straight to main',
];

const BUG_QUIPS = [
  'fixed! (pushed to prod)',
  'it’s a feature now',
  'works on localhost!',
  'git blame: not me',
  'zero errors (ignored warnings)',
];

export function MarginGpuCat() {
  const [pokeCount, setPokeCount] = useState(0);
  const [isAwake, setIsAwake] = useState(false);
  const [isPokedAnim, setIsPokedAnim] = useState(false);
  const sleepTimerRef = useRef<number | null>(null);
  const animTimerRef = useRef<number | null>(null);

  useEffect(() => {
    return () => {
      if (sleepTimerRef.current) window.clearTimeout(sleepTimerRef.current);
      if (animTimerRef.current) window.clearTimeout(animTimerRef.current);
    };
  }, []);

  function handlePoke() {
    setPokeCount((n) => n + 1);
    setIsAwake(true);
    setIsPokedAnim(false);
    window.requestAnimationFrame(() => setIsPokedAnim(true));

    if (animTimerRef.current) window.clearTimeout(animTimerRef.current);
    animTimerRef.current = window.setTimeout(() => setIsPokedAnim(false), 500);

    if (sleepTimerRef.current) window.clearTimeout(sleepTimerRef.current);
    sleepTimerRef.current = window.setTimeout(() => setIsAwake(false), 4200);
  }

  const quip = CAT_QUIPS[(pokeCount - 1) % CAT_QUIPS.length];
  const wearingShades = isAwake && pokeCount >= 5;

  return (
    <div className="gpu-cat-dock no-print">
      {isAwake && (
        <div className="cat-bubble" role="status">
          {quip}
        </div>
      )}

      <button
        type="button"
        className={`gpu-cat-btn ${isAwake ? 'is-awake' : ''} ${isPokedAnim ? 'is-poked' : ''}`}
        onClick={handlePoke}
        aria-label={isAwake ? `GPU cat says: ${quip}` : 'Poke the napping GPU cat'}
      >
        {!isAwake && (
          <span className="cat-zzz" aria-hidden="true">
            <span style={{ left: '0px', top: '4px' }}>epoch...</span>
            <span style={{ left: '12px', top: '-4px' }}>loss:0.02</span>
            <span style={{ left: '6px', top: '0px' }}>z</span>
          </span>
        )}

        <svg className="gpu-cat-svg" viewBox="0 0 72 64" aria-hidden="true">
          {/* Tiny laptop / GPU base */}
          <path
            className="doodle-stroke"
            strokeWidth="2"
            d="M10 53 L54 53 L60 58 L6 58 Z"
          />
          <path
            className="doodle-stroke"
            strokeWidth="1.6"
            d="M18 55.5 L24 55.5 M29 55.5 L34 55.5"
          />

          {/* Wagging tail */}
          <path
            className="doodle-stroke gpu-cat-tail"
            strokeWidth="2.2"
            d="M48 46 C59 44, 65 34, 58 28 C54 25, 51 30, 54 33"
          />

          {/* Cat body curled on laptop */}
          <path
            className="doodle-stroke"
            strokeWidth="2.3"
            d="M16 51 C14 37, 23 30, 35 31 C46 31, 51 39, 49 51"
          />

          {/* Cat head + ears */}
          <path
            className="doodle-stroke"
            strokeWidth="2.3"
            d="M18 33 L16 20 L25 26 C28 24.5, 34 24.5, 37 26 L45 19 L44 33 C45 41, 39 45, 31 45 C22 45, 17 40, 18 33 Z"
          />

          {/* Whiskers */}
          <path
            className="doodle-stroke"
            strokeWidth="1.4"
            d="M14 35 L20 35.5 M13 39 L20 38 M42 35.5 L48 35 M42 38 L49 39"
          />

          {/* Eyes / expression */}
          {!isAwake ? (
            <path
              className="doodle-stroke"
              strokeWidth="1.8"
              d="M24 34 Q26.5 36.5 29 34 M34 34 Q36.5 36.5 39 34"
            />
          ) : wearingShades ? (
            <path
              className="doodle-stroke"
              strokeWidth="2"
              d="M22 32 H29 V36 H22 Z M33 32 H40 V36 H33 Z M29 33.5 H33"
            />
          ) : (
            <>
              <circle cx="26.5" cy="34" r="1.7" fill="currentColor" />
              <circle cx="36.5" cy="34" r="1.7" fill="currentColor" />
            </>
          )}

          {/* Little mouth */}
          {isAwake ? (
            <path className="doodle-stroke" strokeWidth="1.7" d="M29.5 39.5 Q31.5 42 33.5 39.5" />
          ) : (
            <path className="doodle-stroke" strokeWidth="1.5" d="M30.5 39 L32 40 L33.5 39" />
          )}
        </svg>

        <span className="cat-poke-hint" aria-hidden="true">
          {isAwake ? `poked ${pokeCount}×` : 'poke'}
        </span>
      </button>
    </div>
  );
}

export function HairlineCodeBug() {
  const [posPercent, setPosPercent] = useState(74);
  const [squashed, setSquashed] = useState(false);
  const [dodgedOnce, setDodgedOnce] = useState(false);
  const [bugsFixed, setBugsFixed] = useState(0);
  const [quip, setQuip] = useState<string | null>(null);
  const resetTimerRef = useRef<number | null>(null);

  useEffect(() => {
    const id = window.setInterval(() => {
      setPosPercent((prev) => {
        if (squashed) return prev;
        const spots = [14, 38, 62, 82, 26, 71];
        const next = spots.find((s) => Math.abs(s - prev) > 15) ?? 48;
        return next;
      });
    }, 3400);

    return () => {
      window.clearInterval(id);
      if (resetTimerRef.current) window.clearTimeout(resetTimerRef.current);
    };
  }, [squashed]);

  function handleHoverDodge() {
    if (squashed || dodgedOnce) return;
    setDodgedOnce(true);
    setPosPercent((p) => (p > 50 ? 18 : 78));
    setQuip('catch me!');
    if (resetTimerRef.current) window.clearTimeout(resetTimerRef.current);
    resetTimerRef.current = window.setTimeout(() => setQuip(null), 1300);
  }

  function handleSquash() {
    if (squashed) return;
    const nextCount = bugsFixed + 1;
    setBugsFixed(nextCount);
    setSquashed(true);
    const msg = BUG_QUIPS[(nextCount - 1) % BUG_QUIPS.length];
    setQuip(`${msg} (#${nextCount})`);

    if (resetTimerRef.current) window.clearTimeout(resetTimerRef.current);
    resetTimerRef.current = window.setTimeout(() => {
      setSquashed(false);
      setQuip(null);
      setDodgedOnce(false);
      setPosPercent((p) => (p > 50 ? 22 : 76));
    }, 2400);
  }

  return (
    <button
      type="button"
      className={`code-bug-btn no-print ${squashed ? 'is-squashed' : ''}`}
      style={{ left: `${posPercent}%` }}
      onMouseEnter={handleHoverDodge}
      onClick={handleSquash}
      aria-label={
        squashed
          ? `Bug fixed (${bugsFixed} fixed)`
          : 'Catch the wandering bug on the divider line'
      }
      title={squashed ? 'Bug squashed!' : 'Catch the bug!'}
    >
      {quip && (
        <span className="bug-quip" aria-hidden="true">
          {quip}
        </span>
      )}

      {squashed ? (
        <svg width="18" height="18" viewBox="0 0 20 20" aria-hidden="true">
          <path
            d="M4 10.5 L8.2 14.5 L16 6"
            fill="none"
            stroke="currentColor"
            strokeWidth="2.2"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      ) : (
        <svg className="code-bug-svg" width="18" height="18" viewBox="0 0 24 24" aria-hidden="true">
          <ellipse cx="12" cy="14" rx="4.5" ry="5.5" fill="none" stroke="currentColor" strokeWidth="1.9" />
          <circle cx="12" cy="7.5" r="2.3" fill="none" stroke="currentColor" strokeWidth="1.8" />
          <path
            d="M10.5 5.5 L8 3 M13.5 5.5 L16 3 M7.5 11.5 L4 10 M7.2 14.5 L3.5 15 M7.8 17.5 L5 19.5 M16.5 11.5 L20 10 M16.8 14.5 L20.5 15 M16.2 17.5 L19 19.5"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.6"
            strokeLinecap="round"
          />
        </svg>
      )}
    </button>
  );
}

export function InkLoopStroke({ drawn }: { drawn: boolean }) {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 100 44"
      preserveAspectRatio="none"
      className={`doodle-loop-svg doodle-draw ${drawn ? 'is-drawn' : ''}`}
    >
      <path
        className="doodle-stroke"
        pathLength={1}
        strokeWidth="2.1"
        d="M14 9C34 1 78 1 93 13s-4 26-40 28S3 35 5 22 31 4 56 5"
      />
    </svg>
  );
}

export function InkSquiggleStroke({ drawn, delay = '0.45s' }: { drawn: boolean; delay?: string }) {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 100 12"
      preserveAspectRatio="none"
      className={`doodle-squiggle-svg doodle-draw ${drawn ? 'is-drawn' : ''}`}
      style={{ '--draw-delay': delay } as React.CSSProperties}
    >
      <path
        className="doodle-stroke"
        pathLength={1}
        strokeWidth="2.1"
        d="M2 7c16-5 31 2 47-1s33-4 49 0"
      />
    </svg>
  );
}
