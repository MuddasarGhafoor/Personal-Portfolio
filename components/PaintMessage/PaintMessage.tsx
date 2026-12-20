import type { CSSProperties, ReactNode } from 'react';
import Background from '@/components/Background/Background';
import './paint-message.css';

/* where the paint runs down, under the letters of each word: [x, start, end, width] */
const words = {
  '404': {
    size: 400,
    drips: [[232, 270, 435, 30], [330, 345, 389, 22], [430, 272, 473, 34], [560, 343, 427, 26], [640, 347, 488, 34], [712, 310, 380, 20], [790, 268, 362, 26], [925, 317, 488, 34], [975, 340, 410, 20]],
    drops: [[430, 545, 13], [925, 562, 15]],
  },
  Oops: {
    size: 330,
    drips: [[250, 322, 448, 30], [325, 343, 398, 24], [392, 325, 378, 20], [520, 342, 474, 32], [590, 335, 392, 22], [690, 420, 506, 34], [785, 338, 384, 22], [905, 340, 462, 30], [965, 332, 378, 20]],
    drops: [[520, 538, 13], [905, 524, 14]],
  },
};

interface PaintMessageProps {
  word: keyof typeof words;
  title: string;
  text: string;
  /* the buttons */
  children: ReactNode;
}

/* a full page with one word in wet paint, for the 404 and the error page */
export default function PaintMessage({ word, title, text, children }: PaintMessageProps) {
  const { size, drips, drops } = words[word];

  return (
    <>
      <Background />

      <section className="paint-message">
        <svg className="paint-word" viewBox="130 20 940 560" role="img" aria-label={word}>
          <defs>
            <linearGradient id="paint-color" gradientUnits="userSpaceOnUse" x1="130" y1="20" x2="1070" y2="580">
              <stop offset="0" className="paint-from" />
              <stop offset="1" className="paint-to" />
            </linearGradient>

            {/* melts the letters and drips into one shape, then puts light and shade on it */}
            <filter id="wet-paint" filterUnits="userSpaceOnUse" x="130" y="20" width="940" height="580" colorInterpolationFilters="sRGB">
              <feGaussianBlur in="SourceAlpha" stdDeviation="9" />
              <feColorMatrix values="1 0 0 0 0  0 1 0 0 0  0 0 1 0 0  0 0 0 26 -11" result="shape" />
              <feGaussianBlur in="SourceGraphic" stdDeviation="14" />
              <feColorMatrix values="1 0 0 0 0  0 1 0 0 0  0 0 1 0 0  0 0 0 30 0" />
              <feComposite in2="shape" operator="in" result="color" />

              <feGaussianBlur in="shape" stdDeviation="7" result="height" />
              <feDiffuseLighting in="height" surfaceScale="7" diffuseConstant="1.08" lightingColor="#fff" result="shade">
                <feDistantLight azimuth="235" elevation="55" />
              </feDiffuseLighting>
              <feSpecularLighting in="height" surfaceScale="9" specularConstant="1.1" specularExponent="26" lightingColor="#fff">
                <feDistantLight azimuth="235" elevation="48" />
              </feSpecularLighting>
              <feComposite in2="shape" operator="in" result="shine" />

              <feComposite in="color" in2="shade" operator="arithmetic" k1="1" />
              <feComposite in2="shape" operator="in" result="paint" />
              <feMerge>
                <feMergeNode in="paint" />
                <feMergeNode in="shine" />
              </feMerge>
            </filter>
          </defs>

          <g filter="url(#wet-paint)" fill="url(#paint-color)" stroke="none">
            <text x="600" y="345" textAnchor="middle" fontSize={size}>{word}</text>
            {drips.map(([x, start, end, width], i) => (
              <g key={x} style={{ '--delay': `${0.35 + (i * 7 % 5) * 0.12}s`, '--length': `${end - start}px` } as CSSProperties}>
                <path className="drip" d={`M${x} ${start}V${end}`} pathLength={1} strokeWidth={width} />
                <circle className="drip-end" cx={x} cy={end} r={width * 0.68} />
              </g>
            ))}
            {drops.map(([x, y, radius]) => <circle key={x} className="paint-drop" cx={x} cy={y} r={radius} />)}
          </g>
        </svg>

        <h1 className="paint-message-title">{title}</h1>
        <p className="paint-message-text">{text}</p>
        <div className="paint-message-links">{children}</div>
      </section>
    </>
  );
}
