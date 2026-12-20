'use client';

import { useState, useEffect } from 'react';
import { homeContent } from '@/content/home';
import { socialLinks } from '@/content/site';
import { scrollToSection } from '@/lib/scroll';
import './home.css';

/* typewriter speeds, in ms */
const TYPE_MS = 110;
const DELETE_MS = 50;
const HOLD_MS = 1800;
const GAP_MS = 400;

const { titles } = homeContent;

export default function Home() {
  const [titleIndex, setTitleIndex] = useState(0);
  const [displayText, setDisplayText] = useState('');
  const [isDeleting, setIsDeleting] = useState(false);

  /* the cursor only blinks while a whole title is shown; typing, deleting or empty, it stays solid */
  const holding = !isDeleting && displayText.length === titles[titleIndex].length;

  /* types a title, holds it so it can be read, deletes it, then moves to the next */
  useEffect(() => {
    const currentTitle = titles[titleIndex];
    const typed = displayText.length;

    /* visitors who prefer less movement see the first title and no typing */
    const isStill = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (isStill && typed === currentTitle.length) return;

    let delay = TYPE_MS;
    if (isDeleting) delay = DELETE_MS;
    else if (typed === currentTitle.length) delay = HOLD_MS;
    else if (typed === 0) delay = GAP_MS;

    const timer = setTimeout(() => {
      if (isStill) {
        setDisplayText(currentTitle);
      } else if (isDeleting) {
        setDisplayText(currentTitle.substring(0, typed - 1));
        if (typed === 1) {
          setIsDeleting(false);
          setTitleIndex((prev) => (prev + 1) % titles.length);
        }
      } else if (typed === currentTitle.length) {
        setIsDeleting(true);
      } else {
        setDisplayText(currentTitle.substring(0, typed + 1));
      }
    }, delay);

    return () => clearTimeout(timer);
  }, [displayText, isDeleting, titleIndex]);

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

    const homeContainer = document.querySelector('.home-container');
    if (homeContainer) observer.observe(homeContainer);

    return () => observer.disconnect();
  }, []);

  return (
    <div className="section">

      <div className="home-container animate-on-scroll animate-scale-fade">
        <div className="home-content">
          <div className="identity">
            <div className="eyebrow">
              <span className="eyebrow-line"></span>
              <span className="eyebrow-text">{homeContent.sinceYear}</span>
            </div>

            <h1 className="name">
              <span className="name-bold">{homeContent.firstName}</span>
              <span className="name-light">{homeContent.lastName}</span>
              {/* screen readers get every title once, not letters changing */}
              <span className="sr-only">{titles.join(', ')}</span>
              <div className="name-outline-container" aria-hidden="true">
                <span className="name-outline">
                  {displayText}
                  <span className={`typing-cursor${holding ? ' is-holding' : ''}`}>|</span>
                </span>
              </div>
            </h1>

            <a href="#contact" className="status-pill" onClick={(e) => scrollToSection(e, 'contact')}>
              <span className="status-dot" aria-hidden="true"></span>
              <span>{homeContent.openToWorkText}</span>
              <span className="status-sep" aria-hidden="true">·</span>
              <span className="status-action">{homeContent.openToWorkAction}</span>
              <i className="fas fa-arrow-right status-arrow" aria-hidden="true"></i>
            </a>
          </div>

          <div className="statement">
            <div className="cta-group">
              <a href="#projects" className="cta-primary" onClick={(e) => scrollToSection(e, 'projects')}>
                <span>{homeContent.projectsButtonText}</span>
                <span className="cta-arrow"><i className="fas fa-arrow-right"></i></span>
              </a>
              <div className="cta-line"></div>
            </div>

            <p className="quote">
              {homeContent.quote}
              <br />
              {homeContent.iquote} <span className="quote-accent">{homeContent.quoteAccent}</span>
              <br />
              {homeContent.quotelast}
            </p>

          </div>
        </div>

        <div className="bottom-bar">
          <div className="social">
            {socialLinks.map((social) => (
              <a key={social.name} href={social.url} className="social-link" target="_blank" rel="noopener noreferrer">
                {social.name.toUpperCase()}
              </a>
            ))}
          </div>
          <div className="scroll">
            <span className="scroll-text">SCROLL</span>
            <span className="scroll-line"></span>
          </div>
        </div>
      </div>
    </div>
  );
}