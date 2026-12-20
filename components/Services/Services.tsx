'use client';

import { useEffect } from 'react';
import { services, servicesContact } from '@/content/services';
import { findSkill } from '@/content/skills';
import { scrollToSection } from '@/lib/scroll';
import TechIcon from '@/components/TechIcon/TechIcon';
import './services.css';

export default function Services() {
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

    document.querySelectorAll('.service-item').forEach(el => {
      observer.observe(el);
    });

    return () => observer.disconnect();
  }, []);

  return (
    <div className="section services-section">
      <div className="services-grid">
        {services.map((service, index) => (
          <div
            key={service.id}
            className="service-item animate-on-scroll animate-bottom-up"
            style={{ gridArea: service.id, transitionDelay: `${index * 0.06}s` }}
          >
            <article className={`service-card is-${service.id}`}>
              <div className="service-text">
                <div className="service-head">
                  <span className="service-icon"><i className={service.icon} aria-hidden="true"></i></span>
                  <h3 className="service-title">{service.title}</h3>
                </div>
                <p className="service-description">{service.description}</p>
              </div>
              {service.includes && (
                <ul className="service-includes">
                  {service.includes.map(item => <li key={item}>{item}</li>)}
                </ul>
              )}
              <ul className="service-tech">
                {service.tech.map(findSkill).map((skill) => skill && (
                  <li key={skill.name}><TechIcon skill={skill} />{skill.name}</li>
                ))}
              </ul>
            </article>
          </div>
        ))}
      </div>

      <p className="services-contact">
        {servicesContact.text}{' '}
        <a href="#contact" onClick={(e) => scrollToSection(e, 'contact')}>
          {servicesContact.link} <i className="fas fa-arrow-right" aria-hidden="true"></i>
        </a>
      </p>
    </div>
  );
}
