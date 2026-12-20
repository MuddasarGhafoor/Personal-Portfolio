'use client';

import { useEffect, useRef } from 'react';
import Link from 'next/link';
import { services } from '@/content/services';
import { footerContent } from '@/content/site';
import { scrollToSection } from '@/lib/scroll';
import './footer.css';

/* one half of the strip has to be wider than a large screen */
const REPEATS = 2;

function StripHalf() {
  return (
    <div className="strip-half">
      {Array.from({ length: REPEATS }, (_, round) =>
        services.map(service => (
          <span key={`${round}-${service.title}`} className="strip-item">{service.title}</span>
        ))
      )}
    </div>
  );
}

export default function Footer() {
  const nameRef = useRef<HTMLParagraphElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return;
        entry.target.classList.add('visible');
        observer.disconnect();
      },
      { threshold: 0.1 }
    );

    if (nameRef.current) observer.observe(nameRef.current);

    return () => observer.disconnect();
  }, []);

  return (
    <footer className="footer">
      {/* only decoration: the services have their own section, and the name is in the line below */}
      <div className="footer-strip" aria-hidden="true">
        <div className="strip-track">
          <StripHalf />
          <StripHalf />
        </div>
      </div>

      <div className="footer-inner">
        <p ref={nameRef} className="footer-name animate-on-scroll animate-bottom-up" aria-hidden="true">
          {footerContent.name}
        </p>

        <div className="footer-line">
          <p className="footer-copyright">
            <span>© {new Date().getFullYear()} {footerContent.copyrightName}.</span>{' '}
            <span>All rights reserved. <Link href="/privacy">Privacy</Link></span>
          </p>

          <a href="#top" className="back-to-top" aria-label="Back to top" onClick={(event) => scrollToSection(event, 'home')}>
            <span>Back to top</span>
            <i className="fas fa-arrow-up" aria-hidden="true"></i>
          </a>
        </div>
      </div>
    </footer>
  );
}
