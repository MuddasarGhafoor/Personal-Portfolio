'use client';

import { memo, useEffect } from 'react';
import { services, findSkill } from '@/lib/data';
import { scrollToSection } from '@/lib/scroll';
import TechIcon from '@/components/TechIcon/TechIcon';
import './services.css';

/* the small dashboard drawn on the Web Apps card */
function DashboardArt() {
  return (
    <div className="service-art art-window" aria-hidden="true">
      <div className="art-bar"><span></span><span></span><span></span></div>
      <div className="art-body">
        <div className="art-tiles"><span></span><span></span><span></span></div>
        <div className="art-chart">
          {[40, 65, 50, 85, 60, 95, 75].map((height, index) => (
            <span key={index} style={{ height: `${height}%`, transitionDelay: `${index * 0.04}s` }}></span>
          ))}
        </div>
      </div>
    </div>
  );
}

/* the phone drawn on the Mobile Apps card */
function PhoneArt() {
  return (
    <div className="service-art art-phone" aria-hidden="true">
      <span className="art-speaker"></span>
      <span className="art-banner"></span>
      <span className="art-line"></span>
      <span className="art-line"></span>
      <div className="art-grid">
        {Array.from({ length: 6 }, (_, index) => <span key={index}></span>)}
      </div>
    </div>
  );
}

const art: Record<string, React.ReactNode> = { web: <DashboardArt />, mobile: <PhoneArt /> };

function Services() {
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
                  <h3 className="service-title">
                    {/* stretched over the whole card in the styles */}
                    <a href="#contact" onClick={(e) => scrollToSection(e, 'contact')}>{service.title}</a>
                  </h3>
                </div>
                <p className="service-description">{service.description}</p>
                <ul className="service-tech">
                  {service.tech.map(findSkill).map((skill) => skill && (
                    <li key={skill.name}><TechIcon skill={skill} />{skill.name}</li>
                  ))}
                </ul>
              </div>
              {art[service.id]}
            </article>
          </div>
        ))}
      </div>

      <p className="services-contact">
        Not sure which one you need?{' '}
        <a href="#contact" onClick={(e) => scrollToSection(e, 'contact')}>
          Tell me your idea <i className="fas fa-arrow-right" aria-hidden="true"></i>
        </a>
      </p>
    </div>
  );
}

/* the page re-renders on every mouse move; memo keeps these cards out of that */
export default memo(Services);
