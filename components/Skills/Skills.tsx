'use client';

import { memo, useEffect } from 'react';
import { skillCategories, type SkillCategory } from '@/lib/data';
import './skills.css';

/* skills in one loop of a strip: enough to fill very wide screens, however few a category has */
const MIN_SKILLS = 24;
/* seconds a skill takes to move one place, so every strip keeps the same calm pace */
const SECONDS_PER_SKILL = 3.5;

function SkillsRow({ category, reverse }: { category: SkillCategory; reverse: boolean }) {
  const copies = Math.ceil(MIN_SKILLS / category.skills.length);
  const loopLength = copies * category.skills.length;

  return (
    <div className="skills-category animate-on-scroll animate-bottom-up">
      <div className="skills-label">
        <h3 className="skills-title">{category.title}</h3>
        <span className="skills-count">{category.skills.length} skills</span>
      </div>
      <div className="skills-strip">
        <div
          className={`skills-track${reverse ? ' is-reverse' : ''}`}
          style={{ '--duration': `${loopLength * SECONDS_PER_SKILL}s` } as React.CSSProperties}
        >
          {/* two identical loops: when the first has moved out, the second is exactly in its place */}
          {Array.from({ length: copies * 2 }, (_, copy) => (
            <ul className="skills-list" key={copy} aria-hidden={copy > 0}>
              {category.skills.map((skill) => (
                <li className="skill-pill" key={skill.name}>
                  <i
                    className={`${skill.icon} colored skill-icon${skill.mono ? ' is-mono' : ''}`}
                    aria-hidden="true"
                  ></i>
                  <span>{skill.name}</span>
                </li>
              ))}
            </ul>
          ))}
        </div>
      </div>
    </div>
  );
}

function Skills() {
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

    document.querySelectorAll('.skills-category').forEach(el => {
      observer.observe(el);
    });

    return () => observer.disconnect();
  }, []);

  return (
    <div className="section skills-section">
      <div className="skills-categories" style={{ '--rows': skillCategories.length } as React.CSSProperties}>
        {skillCategories.map((category, index) => (
          <SkillsRow key={category.title} category={category} reverse={index % 2 === 1} />
        ))}
      </div>
    </div>
  );
}

/* the page re-renders on every mouse move; memo keeps these rows out of that */
export default memo(Skills);
