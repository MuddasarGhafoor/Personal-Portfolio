'use client';

import { useEffect, useRef } from 'react';
import { journey } from '@/content/experience';
import './experience.css';

export default function Experience() {
  const gridRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('visible');
          observer.disconnect();
        }
      },
      { threshold: 0.1 }
    );

    if (gridRef.current) observer.observe(gridRef.current);

    return () => observer.disconnect();
  }, []);

  return (
    <div className="section journey-section">
      <div ref={gridRef} className="journey-grid animate-on-scroll animate-bottom-up">
        {journey.map(entry => (
          <article key={entry.id} className="journey-card">
            <div className="journey-text">
              <div className="journey-head">
                <span className="journey-icon"><i className={entry.icon} aria-hidden="true"></i></span>
                <div>
                  <h3 className="journey-title">{entry.title}</h3>
                  <p className="journey-organization">{entry.organization}{entry.campus && `, ${entry.campus}`}</p>
                </div>
              </div>

              <p className="journey-description">{entry.description}</p>

              <ul className="journey-points">
                {entry.points.map(point => <li key={point}>{point}</li>)}
              </ul>
            </div>

            <ul className="journey-facts">
              <li>{entry.period}</li>
              <li>{entry.tag}</li>
              <li>{entry.location}</li>
            </ul>
          </article>
        ))}
      </div>
    </div>
  );
}
