'use client';

import { useState, useEffect } from 'react';
import { sectionHeaders } from '@/lib/data';
import Home from '@/components/Home/Home';
import About from '@/components/About/About';
import Skills from '@/components/Skills/Skills';
import Services from '@/components/Services/Services';
import Experience from '@/components/Experience/Experience';
import Projects from '@/components/Projects/Projects';
import Contact from '@/components/Contact/Contact';
import AttractiveSectionHeader from '@/components/AttractiveSectionHeader/AttractiveSectionHeader';

export default function HomePage() {
  const componentMap = {
    about: About,
    skills: Skills,
    services: Services,
    experience: Experience,
    projects: Projects,
    contact: Contact,
  };

  const [mouseX, setMouseX] = useState(0);
  const [mouseY, setMouseY] = useState(0);

  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      setMouseX(e.clientX);
      setMouseY(e.clientY);
    };
    window.addEventListener('mousemove', handleMouseMove);
    return () => window.removeEventListener('mousemove', handleMouseMove);
  }, []);

  return (
    <div>
      <div
        className="light-source"
        style={{
          left: mouseX,
          top: mouseY,
        }}
      />

      <div className="animated-bg"></div>

      <div className="particles">
        {[
          12, 28, 45, 52, 67, 73, 84, 91, 8, 23,
          38, 49, 56, 71, 82, 94, 17, 34, 63, 77
        ].map((xPos, i) => (
          <div key={i} className="particle" style={{
            '--delay': `${i * 0.5}s`,
            '--duration': `${5 + (i % 5)}s`,
            '--size': `${2 + (i % 4)}px`,
            '--start-x': `${xPos}%`
          } as React.CSSProperties}></div>
        ))}
      </div>

      <section id="home">
        <Home />
      </section>

      {sectionHeaders.map((header) => {
        const Component = componentMap[header.id as keyof typeof componentMap];
        return (
          <section key={header.id} id={header.id}>
            <AttractiveSectionHeader
              title={header.title}
              subtitle={header.subtitle}
              description={header.description}
              variant={header.variant}
            />
            <Component />
          </section>
        );
      })}
    </div>
  );
}