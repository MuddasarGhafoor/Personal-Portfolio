'use client';

import { useEffect, useRef } from 'react';
import './AttractiveSectionHeader.css';

interface AttractiveSectionHeaderProps {
  title: string;
  description: string;
  /* for a page of its own, where this is the main heading */
  isPageTitle?: boolean;
}

export default function AttractiveSectionHeader({ title, description, isPageTitle = false }: AttractiveSectionHeaderProps) {
  const Heading = isPageTitle ? 'h1' : 'h2';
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
      <Heading className="header-title"><span>{title}</span></Heading>
      <p className="header-description">{description}</p>
    </header>
  );
}
