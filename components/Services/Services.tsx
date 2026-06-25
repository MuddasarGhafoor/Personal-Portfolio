'use client';

import './services.css';
import { services } from '@/lib/data';
import { useEffect, useRef } from 'react';

export default function Services() {
  const servicesRef = useRef<HTMLDivElement>(null);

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

    document.querySelectorAll('.service-card').forEach(el => {
      observer.observe(el);
    });

    return () => observer.disconnect();
  }, []);

  return (
    <div className="section">
      <div className="services-content" ref={servicesRef}>
        <div className="services-grid">
          {services.map((service, index) => (
            <div
              key={service.id}
              className={`service-card animate-on-scroll animate-bottom-up`}
              style={{
                '--delay': `${index * 0.05}s`,
                transitionDelay: `${index * 0.08}s`
              } as React.CSSProperties}
            >
              <div className="service-card-inner">
                <div className="service-icon-wrapper">
                  <i className={`${service.icon} service-icon`} aria-hidden="true"></i>
                  <div className="service-icon-glow"></div>
                </div>

                <h3 className="service-title">{service.title}</h3>
                <p className="service-description">{service.description}</p>

                <div className="service-features">
                  {service.features.map((feature, idx) => (
                    <div key={idx} className="feature-item">
                      <i className="fas fa-check-circle feature-icon"></i>
                      <span>{feature}</span>
                    </div>
                  ))}
                </div>

                <div className="service-card-overlay"></div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}