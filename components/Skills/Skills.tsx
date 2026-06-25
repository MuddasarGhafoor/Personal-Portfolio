'use client';

import { useEffect } from 'react';
import { skills } from '@/lib/data';
import './skills.css';

export default function Skills() {
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('visible');
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.1, rootMargin: '0px 0px -50px 0px' }
    );

    document.querySelectorAll('.skills-marquee, .quote-container').forEach(el => {
      observer.observe(el);
    });

    return () => observer.disconnect();
  }, []);

  const repetitions = 4;

  const skillItems = Array(repetitions).fill(null).map((_, i) => (
    <div className="skills-row" key={i}>
      {skills.skill.map((skill) => (
        <div className="skill-circle" key={skill.id}>
          <div className="skill-inner">
            <i className={`${skill.icon} devicon`} aria-hidden="true"></i>
            <span className="skill-name">{skill.name}</span>
          </div>
          <div className="skill-tooltip">
            {skill.description}
          </div>
        </div>
      ))}
    </div>
  ));

  return (
    <div className="section">
      <div className="skills-marquee animate-on-scroll animate-bottom-up">
        <div className="skills-track">
          {skillItems}
        </div>
      </div>

      <div className="bottom-quote">
        <div className="quote-container animate-on-scroll animate-bottom-up" style={{ transitionDelay: '0.2s' }}>
          <div className="quote-pin"></div>
          <div className="quote-content">
            <i className="fas fa-feather-alt"></i>
            <p>"{skills.quote}"</p>
            <span className="quote-author">— Muddasar</span>
          </div>
        </div>
      </div>
    </div>
  );
}