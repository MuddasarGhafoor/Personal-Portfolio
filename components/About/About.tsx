'use client';

import { useEffect } from 'react';
import { bioContent } from '@/content/about';
import './about.css';

export default function About() {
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

    document.querySelectorAll('.bio-card').forEach(el => {
      observer.observe(el);
    });

    return () => observer.disconnect();
  }, []);

  return (
    <div className="section">
      <div className="about-container">
        <div className="bio-section">
          <div className="bio-card animate-on-scroll animate-bottom-up">
            <div className="terminal-bar">
              <div className="terminal-dots">
                <span className="terminal-dot red"></span>
                <span className="terminal-dot yellow"></span>
                <span className="terminal-dot green"></span>
              </div>
              <span className="terminal-title">{bioContent.terminalTitle}</span>
              <div className="terminal-command-indicator">●</div>
            </div>
            <div className="terminal-content">
              <div className="terminal-line">
                <span className="prompt">$</span>
                <span className="command">whoami</span>
              </div>
              <div className="terminal-output">
                <div className="ascii-art">
                  {bioContent.asciiArt}
                </div>
              </div>
              <div className="terminal-line">
                <span className="prompt">$</span>
                <span className="command">cat bio.txt</span>
              </div>
              <div className="terminal-output bio-output">
                {bioContent.bioParagraphs.map((paragraph, index) => (
                  <p key={index}>
                    <span className="bio-highlight">&gt;</span>
                    <span dangerouslySetInnerHTML={{ __html: paragraph }} />
                  </p>
                ))}
              </div>
              <div className="terminal-line">
                <span className="prompt">$</span>
                <span className="command blinking-cursor">_</span>
              </div>
            </div>
            <div className="bio-signature-terminal">
              <span className="signature-text">{bioContent.signatureText}</span>
              <span className="signature-cursor">█</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}