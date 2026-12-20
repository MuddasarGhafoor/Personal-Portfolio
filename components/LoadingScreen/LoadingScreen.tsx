'use client';

import { useEffect, useRef, useState, type CSSProperties } from 'react';
import './LoadingScreen.css';

interface LoadingScreenProps {
  onLoadingComplete?: () => void;
  name?: string;
  role?: string;
}

/* the whole intro lasts 3 s: name, line and role come in, hold, then the screen fades out */
const INTRO_MS = 3000;
const FADE_MS = 500;
/* skipping fades out faster */
const SKIP_MS = 300;

export default function LoadingScreen({
  onLoadingComplete,
  name = 'MUDDASAR',
  role = 'SOFTWARE ENGINEER',
}: LoadingScreenProps) {
  const [phase, setPhase] = useState<'show' | 'leaving' | 'skipping'>('show');
  const skipped = phase === 'skipping';

  /* kept in a ref, so a new callback from the parent never restarts the timers */
  const done = useRef(onLoadingComplete);
  useEffect(() => {
    done.current = onLoadingComplete;
  }, [onLoadingComplete]);

  useEffect(() => {
    /* see app/layout.tsx, the stylesheet hides the intro then */
    if (document.body.classList.contains('no-intro')) {
      const end = setTimeout(() => done.current?.());
      return () => clearTimeout(end);
    }
    if (skipped) {
      const end = setTimeout(() => done.current?.(), SKIP_MS);
      return () => clearTimeout(end);
    }
    /* the intro is in the server HTML, so it's been on screen since the first paint:
       count the 3 s from there, not from when the scripts finished loading */
    const paint = performance.getEntriesByName('first-contentful-paint')[0]?.startTime;
    const shown = paint === undefined ? 0 : Math.max(0, performance.now() - paint);
    const fadeIn = Math.max(0, INTRO_MS - FADE_MS - shown);
    const fade = setTimeout(() => setPhase('leaving'), fadeIn);
    const end = setTimeout(() => done.current?.(), fadeIn + FADE_MS);
    return () => {
      clearTimeout(fade);
      clearTimeout(end);
    };
  }, [skipped]);

  /* Esc skips too */
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setPhase('skipping');
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, []);

  return (
    <div
      className={`intro${phase === 'show' ? '' : ` is-${phase}`}`}
      role="dialog"
      aria-modal="true"
      aria-label={`${name}, ${role}`}
    >
      <button
        type="button"
        className="intro-close"
        onClick={() => setPhase('skipping')}
        aria-label="Skip intro"
        title="Skip intro (Esc)"
      >
        <svg viewBox="0 0 24 24" aria-hidden="true">
          <path d="M6 6l12 12M18 6L6 18" />
        </svg>
      </button>

      <div className="intro-content" aria-hidden="true">
        <p className="intro-name">
          {[...name].map((char, i) => (
            <span key={i} style={{ '--i': i } as CSSProperties}>
              {char === ' ' ? '\u00A0' : char}
            </span>
          ))}
        </p>
        <span className="intro-line" />
        <p className="intro-role">{role}</p>
      </div>
    </div>
  );
}
