'use client';

import { Fragment, memo, useEffect, useRef, useState } from 'react';
import type { MouseEvent } from 'react';
import { flushSync } from 'react-dom';
import { journey } from '@/lib/data';
import './experience.css';

/* the entry that is open when the page loads */
const OPEN_FIRST = 'villaex';

function Experience() {
  const [openId, setOpenId] = useState(OPEN_FIRST);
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

  /* on a phone the details open inside the list, so closing the ones above
     would move the tapped entry: scroll by the same amount to keep it in place */
  const openEntry = (event: MouseEvent<HTMLButtonElement>, id: string) => {
    const button = event.currentTarget;
    const before = button.getBoundingClientRect().top;
    flushSync(() => setOpenId(id));
    const moved = button.getBoundingClientRect().top - before;
    if (moved) window.scrollBy({ top: moved, behavior: 'instant' });
  };

  return (
    <div className="section journey-section">
      <div
        ref={gridRef}
        className="journey-grid animate-on-scroll animate-bottom-up"
        style={{ '--entries': journey.length } as React.CSSProperties}
      >
        {journey.map(entry => {
          const isOpen = entry.id === openId;

          return (
            <Fragment key={entry.id}>
              <button
                type="button"
                className={`journey-entry ${isOpen ? 'is-open' : ''}`}
                aria-expanded={isOpen}
                aria-controls={`journey-${entry.id}`}
                onClick={(e) => openEntry(e, entry.id)}
              >
                <span className="journey-icon"><i className={entry.icon} aria-hidden="true"></i></span>
                <span className="journey-summary">
                  <span className="journey-when">{entry.organization}</span>
                  <span className="journey-name">{entry.title}</span>
                  <span className="journey-when">{entry.period}</span>
                </span>
                <i className="fas fa-chevron-down journey-arrow" aria-hidden="true"></i>
              </button>

              <article id={`journey-${entry.id}`} className="journey-details" hidden={!isOpen}>
                <div className="journey-body">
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

                  <i className={`${entry.icon} journey-mark`} aria-hidden="true"></i>
                </div>

                <dl className="journey-facts">
                  <div className="journey-fact">
                    <i className="fas fa-calendar" aria-hidden="true"></i>
                    <dt>Dates</dt>
                    <dd>{entry.period}</dd>
                  </div>
                  <div className="journey-fact">
                    <i className={`fas ${entry.current ? 'fa-circle-check' : 'fa-hourglass-half'}`} aria-hidden="true"></i>
                    <dt>{entry.current ? 'Status' : 'Duration'}</dt>
                    <dd>{entry.tag}</dd>
                  </div>
                  <div className="journey-fact">
                    <i className="fas fa-location-dot" aria-hidden="true"></i>
                    <dt>Location</dt>
                    <dd>{entry.location}</dd>
                  </div>
                </dl>
              </article>
            </Fragment>
          );
        })}
      </div>
    </div>
  );
}

/* the page re-renders on every mouse move, this section does not need to */
export default memo(Experience);
