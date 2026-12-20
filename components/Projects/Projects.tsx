'use client';

import { useEffect, useRef } from 'react';
import Image from 'next/image';
import { codePlayUrl, projects, projectsMore } from '@/content/projects';
import { findSkill } from '@/content/skills';
import TechIcon from '@/components/TechIcon/TechIcon';
import './projects.css';

export default function Projects() {
  const listRef = useRef<HTMLDivElement>(null);

  /* every row slides in when it is reached */
  useEffect(() => {
    const observer = new IntersectionObserver(
      entries => {
        entries.forEach(entry => {
          if (!entry.isIntersecting) return;
          entry.target.classList.add('visible');
          observer.unobserve(entry.target);
        });
      },
      { threshold: 0.15 }
    );

    listRef.current?.querySelectorAll('.project-row').forEach(row => observer.observe(row));

    return () => observer.disconnect();
  }, []);

  return (
    <div className="section projects-section">
      <div ref={listRef} className="projects-list">
        {projects.map(project => (
          <article key={project.id} className="project-row animate-on-scroll animate-bottom-up">
            <div className="project-frame">
              <div className="project-shot">
                <Image src={project.image} alt={project.imageAlt} fill sizes="(max-width: 900px) 92vw, 720px" />
              </div>
            </div>

            <div className="project-text">
              <p className="project-kind">{project.category} · {project.year}</p>
              <h3 className="project-title">{project.title}</h3>
              <p className="project-description">{project.description}</p>

              <ul className="project-tech">
                {project.tech.map(name => {
                  const skill = findSkill(name);
                  return skill && <li key={name}><TechIcon skill={skill} />{name}</li>;
                })}
              </ul>

              <div className="project-links">
                <a
                  className="project-details"
                  href={`${codePlayUrl}/projects/${project.id}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={`${project.title} details on CodePlay`}
                >
                  Details <i className="fas fa-arrow-right" aria-hidden="true"></i>
                </a>
                <a href={project.live} target="_blank" rel="noopener noreferrer" aria-label={`${project.title} live site`}>
                  <i className="fas fa-arrow-up-right-from-square" aria-hidden="true"></i>Live
                </a>
                <a href={project.code} target="_blank" rel="noopener noreferrer" aria-label={`${project.title} code on GitHub`}>
                  <i className="fab fa-github" aria-hidden="true"></i>Code
                </a>
              </div>
            </div>
          </article>
        ))}
      </div>

      <p className="projects-more">
        {projectsMore.text}{' '}
        <a href={`${codePlayUrl}/projects`} target="_blank" rel="noopener noreferrer">
          {projectsMore.link} <i className="fas fa-arrow-right" aria-hidden="true"></i>
        </a>
      </p>
    </div>
  );
}
