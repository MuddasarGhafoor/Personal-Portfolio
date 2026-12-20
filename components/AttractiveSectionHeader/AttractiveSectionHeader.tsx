'use client';

import { useEffect } from 'react';
import './AttractiveSectionHeader.css';

interface AttractiveSectionHeaderProps {
  title: string;
  subtitle?: string;
  description?: string;
  variant?: 'neon' | 'retro' | 'glassmorphic' | 'brutalist' | 'cosmic' | 'aurora';
  className?: string;
}

export default function AttractiveSectionHeader({
  title,
  subtitle,
  description,
  variant = 'neon',
  className = '',
}: AttractiveSectionHeaderProps) {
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
      { threshold: 0.2 }
    );

    const headers = document.querySelectorAll('.attractive-section-header');
    headers.forEach((header) => observer.observe(header));

    return () => observer.disconnect();
  }, []);

  return (
    <div className={`attractive-section-header ${variant} ${className} animate-on-scroll animate-left-right`}>
      <div className="unified-neon-bg"></div>

      <div className="header-container">
        {subtitle && (
          <div className="unified-subtitle-wrapper">
            {variant === 'neon' && (
              <div className="unified-subtitle neon-subtitle-variant">
                <span className="neon-bracket">[</span>
                <span>{subtitle}</span>
                <span className="neon-bracket">]</span>
              </div>
            )}
            {variant === 'retro' && (
              <div className="unified-subtitle retro-subtitle-variant">
                <span>★ {subtitle} ★</span>
              </div>
            )}
            {variant === 'glassmorphic' && (
              <div className="unified-subtitle glass-subtitle-variant">
                <i className="fas fa-asterisk"></i>
                <span>{subtitle}</span>
                <i className="fas fa-asterisk"></i>
              </div>
            )}
            {variant === 'brutalist' && (
              <div className="unified-subtitle brutalist-subtitle-variant">
                <span>{`/* ${subtitle} */`}</span>
              </div>
            )}
            {variant === 'cosmic' && (
              <div className="unified-subtitle cosmic-subtitle-variant">
                <span>✦ {subtitle} ✦</span>
              </div>
            )}
            {variant === 'aurora' && (
              <div className="unified-subtitle aurora-subtitle-variant">
                <span>❄ {subtitle} ❄</span>
              </div>
            )}
          </div>
        )}

        <h2 className="unified-title">{title}</h2>

        {description && (
          <div className="unified-description">
            <p>{description}</p>
          </div>
        )}

        <div className="unified-end-animation">
          <i className="fas fa-circle"></i>
          <i className="fas fa-circle"></i>
          <i className="fas fa-circle"></i>
        </div>
      </div>
    </div>
  );
}