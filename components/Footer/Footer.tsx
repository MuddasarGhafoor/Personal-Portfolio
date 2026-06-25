'use client';

import React, { useEffect, useRef } from 'react';
import { navItems, socialLinks, footerContent } from '@/lib/data';
import './footer.css';

export default function Footer() {
  const currentYear = new Date().getFullYear();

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

    document.querySelectorAll('.footer-column, .bottom-bar-content').forEach(el => {
      observer.observe(el);
    });

    return () => observer.disconnect();
  }, []);

  const handleSmoothScroll = (e: React.MouseEvent<HTMLAnchorElement>, id: string) => {
    e.preventDefault();
    const element = document.getElementById(id);
    if (element) {
      const elementPosition = element.offsetTop;
      window.scrollTo({
        top: elementPosition,
        behavior: 'smooth'
      });
    }
  };

  const marqueeText = "Available for work";
  const separator = "✦";
  const repetitions = 8;

  const marqueeItems = Array(repetitions).fill(null).map((_, index) => (
    <React.Fragment key={index}>
      <span>{marqueeText}</span>
      <span className="marquee-separator">{separator}</span>
    </React.Fragment>
  ));

  return (
    <footer className="footer">
      <div className="marquee-container">
        <div className="marquee-track">
          <div className="marquee-content">
            {marqueeItems}
          </div>
          <div className="marquee-content marquee-clone">
            {marqueeItems}
          </div>
        </div>
      </div>

      <div className="footer-main">
        <div className="footer-container">
          <div className="footer-grid">
            <div className="footer-column animate-on-scroll animate-bottom-up" style={{ transitionDelay: '0.1s' }}>
              <div className="footer-social">
                {socialLinks.map((social) => (
                  <a
                    key={social.name}
                    href={social.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="social-link"
                    aria-label={social.name}
                  >
                    <i className={social.icon}></i>
                  </a>
                ))}
              </div>
            </div>

            <div className="footer-column animate-on-scroll animate-bottom-up" style={{ transitionDelay: '0.2s' }}>
              <div className="footer-logo">
                <span className="logo-text">Muddasar</span>
              </div>
              <p className="footer-tagline">
                {footerContent.tagline}
              </p>
              <div className="footer-badge">
                <i className="fas fa-code"></i>
                <span>{footerContent.badgeText}</span>
              </div>
            </div>

            <div className="footer-column animate-on-scroll animate-bottom-up" style={{ transitionDelay: '0.3s' }}>
              <ul className="footer-links">
                {navItems.map((item) => (
                  <li key={item.id}>
                    <a href={`#${item.id}`} onClick={(e) => handleSmoothScroll(e, item.id)}>
                      <i className="fas fa-chevron-right"></i>
                      <span>{item.name}</span>
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </div>

      <div className="footer-bottom">
        <div className="footer-container">
          <div className="bottom-bar-content">
            <p className="copyright">
              © {currentYear} {footerContent.copyrightName} | All rights reserved.
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
}