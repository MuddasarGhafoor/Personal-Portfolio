'use client';

import { useEffect, useRef } from 'react';
import type { CSSProperties } from 'react';

/* where each particle starts, in % from the left */
const particles = [
  12, 28, 45, 52, 67, 73, 84, 91, 8, 23,
  38, 49, 56, 71, 82, 94, 17, 34, 63, 77
];

export default function Background() {
  const lightRef = useRef<HTMLDivElement>(null);

  /* moves the element directly: with state, the page would render again on every mouse move */
  useEffect(() => {
    const moveLight = (event: MouseEvent) => {
      if (lightRef.current) lightRef.current.style.translate = `${event.clientX}px ${event.clientY}px`;
    };

    window.addEventListener('mousemove', moveLight, { passive: true });
    return () => window.removeEventListener('mousemove', moveLight);
  }, []);

  return (
    <>
      <div ref={lightRef} className="light-source" />

      <div className="animated-bg"></div>

      <div className="particles">
        {particles.map((left, i) => (
          <div key={left} className="particle" style={{
            '--delay': `${i * 0.5}s`,
            '--duration': `${5 + (i % 5)}s`,
            '--size': `${(2 + (i % 4)) / 10}rem`,
            '--start-x': `${left}%`
          } as CSSProperties}></div>
        ))}
      </div>
    </>
  );
}
