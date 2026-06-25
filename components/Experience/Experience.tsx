'use client';

import { useState, useEffect, useRef } from 'react';
import { timelineData } from '@/lib/data';
import './experience.css';

export default function Journey() {
  const observerRef = useRef<IntersectionObserver | null>(null);
  const [openId, setOpenId] = useState<number | null>(() => {
    const initialData = [...timelineData].reverse();
    return initialData.length > 0 ? initialData[0].id : null;
  });
  const [filter, setFilter] = useState<'experience' | 'education'>('experience');
  const [visibleItems, setVisibleItems] = useState<Set<number>>(new Set());

  const filteredData = [...timelineData]
    .filter(item => item.type === filter)
    .reverse();

  useEffect(() => {
    if (filteredData.length > 0) {
      setOpenId(filteredData[0].id);
    }
    setVisibleItems(new Set());
  }, [filter]);

  const toggleAccordion = (id: number) => {
    setOpenId(openId === id ? null : id);
  };

  useEffect(() => {
    if (observerRef.current) {
      observerRef.current.disconnect();
    }

    observerRef.current = new IntersectionObserver(
      (entries) => {
        const newVisible = new Set(visibleItems);
        let hasNew = false;

        entries.forEach((entry) => {
          const itemEl = entry.target as HTMLElement;
          const id = parseInt(itemEl.dataset.id || '0', 10);

          if (entry.isIntersecting && !visibleItems.has(id)) {
            newVisible.add(id);
            hasNew = true;
            itemEl.classList.add('visible');
          }
        });

        if (hasNew) {
          setVisibleItems(newVisible);
        }
      },
      { threshold: 0.1, rootMargin: '0px 0px -50px 0px' }
    );

    document.querySelectorAll('.accordion-item').forEach(el => {
      observerRef.current?.observe(el);
    });

    return () => {
      observerRef.current?.disconnect();
    };
  }, [filter, visibleItems]);

  return (
    <div className="section">
      <div className="accordion-container">

        <div className="accordion-filters">
          <button
            className={`filter-tab ${filter === 'experience' ? 'active' : ''}`}
            onClick={() => setFilter('experience')}
          >
            <span>Experience</span>
          </button>
          <button
            className={`filter-tab ${filter === 'education' ? 'active' : ''}`}
            onClick={() => setFilter('education')}
          >
            <span>Education</span>
          </button>
        </div>

        <div className="timeline-wrapper">
          <div className="timeline-vertical-line"></div>

          <div className="accordion-list">
            {filteredData.map((item, idx) => {
              const isVisible = visibleItems.has(item.id);
              return (
                <div
                  key={item.id}
                  data-id={item.id}
                  className={`accordion-item 
                    ${openId === item.id ? 'open' : ''} 
                    ${item.type} 
                    animate-on-scroll 
                    animate-left-right
                    ${isVisible ? 'visible' : ''}`}
                  style={{ transitionDelay: `${idx * 0.1}s` }}
                >
                  <div className="timeline-dot">
                    <div className={`dot-inner ${item.type}`}>
                      <i className={item.icon}></i>
                    </div>
                  </div>

                  <div className="accordion-wrapper">
                    <div
                      className="accordion-trigger"
                      onClick={() => toggleAccordion(item.id)}
                    >
                      <div className="trigger-left">
                        <div className="trigger-meta">
                          <span className="trigger-institution">
                            {item.institution}
                          </span>
                          <span className="trigger-duration">
                            {item.duration}
                          </span>
                        </div>
                        <div className="trigger-title-row">
                          <h3 className="trigger-title">{item.title}</h3>
                        </div>
                      </div>
                      <div className="trigger-right">
                        <div className={`expand-icon ${openId === item.id ? 'expanded' : ''}`}>
                          <i className="fas fa-chevron-down"></i>
                        </div>
                      </div>
                    </div>

                    <div className="accordion-content">
                      <div className="content-inner">
                        <div className="info-row">
                          {item.location && (
                            <div className="info-chip">
                              <i className="fas fa-map-marker-alt"></i>
                              <span>{item.location}</span>
                            </div>
                          )}
                          {item.grade && (
                            <div className="info-chip">
                              <i className="fas fa-award"></i>
                              <span>{item.grade}</span>
                            </div>
                          )}
                        </div>

                        <p className="content-description">{item.description}</p>

                        {item.achievements && item.achievements.length > 0 && (
                          <div className="achievements-section">
                            <div className="achievements-header">
                              <i className="fas fa-trophy"></i>
                              <span>Key {item.type === 'education' ? 'Achievements' : 'Contributions'}</span>
                            </div>
                            <div className="achievements-list">
                              {item.achievements.map((achievement, i) => (
                                <span key={i} className="achievement-text">{achievement}
                                </span>
                              ))}
                            </div>
                          </div>
                        )}
                      </div>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </div>
  );
}