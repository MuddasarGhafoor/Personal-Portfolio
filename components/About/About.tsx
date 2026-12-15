'use client';

import { useEffect, useState } from 'react';
import { bioContent, coreStats } from '@/lib/data';
import './about.css';

/* whole years from a 'YYYY-MM-DD' date to today */
function yearsSince(date: string) {
  const [year, month, day] = date.split('-').map(Number);
  const today = new Date();
  const beforeAnniversary =
    today.getMonth() + 1 < month || (today.getMonth() + 1 === month && today.getDate() < day);
  return today.getFullYear() - year - (beforeAnniversary ? 1 : 0);
}

export default function About() {
  /* worked out in the browser, so the years count stays right without rebuilding the site */
  const [today, setToday] = useState(false);
  useEffect(() => setToday(true), []);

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

    document.querySelectorAll('.bio-card, .hierarchy-item').forEach(el => {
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
              <span className="terminal-title">user@muddasar:~ /about/whoami</span>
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

        <div className="stats-section">
          <div className="hierarchy-stats">
            {coreStats.map((stat, index) => (
              <div key={index} className="hierarchy-item animate-on-scroll animate-bottom-up" style={{ transitionDelay: `${index * 0.06}s` }}>
                <div className="hierarchy-connection">
                  <div className="h-horizontal-line"></div>
                  <div className="h-vertical-line"></div>
                  <div className="h-junction-dot"></div>
                </div>
                <div className="hierarchy-content">
                  <div className="h-icon">
                    <i className={stat.icon}></i>
                  </div>
                  <div className="h-value">
                    {stat.since ? (today ? `${yearsSince(stat.since)}+` : '\u00A0') : stat.value}
                  </div>
                  <div className="h-label">{stat.label}</div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}