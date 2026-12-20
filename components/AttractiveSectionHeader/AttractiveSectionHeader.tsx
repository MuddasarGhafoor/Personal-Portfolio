'use client';

import { useEffect, useRef } from 'react';
import './AttractiveSectionHeader.css';

interface AttractiveSectionHeaderProps {
  title: string;
  description: string;
}

export default function AttractiveSectionHeader({ title, description }: AttractiveSectionHeaderProps) {
  const headerRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const header = headerRef.current;
    if (!header) return;

    const observer = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting) {
        header.classList.add('visible');
        observer.disconnect();
      }
    }, { threshold: 0.2 });

    observer.observe(header);
    return () => observer.disconnect();
  }, []);

  return (
    <header ref={headerRef} className="attractive-section-header animate-on-scroll animate-bottom-up">
      <h2 className="header-title"><span>{title}</span></h2>
      <p className="header-description">{description}</p>
    </header>
  );
}
