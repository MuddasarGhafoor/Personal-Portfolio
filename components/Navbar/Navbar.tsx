'use client';

import { useState, useEffect } from 'react';
import { navItems } from '@/lib/data';
import './navbar.css';

export default function DockNavbar() {
  const [activeSection, setActiveSection] = useState('home');
  const [hoveredItem, setHoveredItem] = useState<string | null>(null);

  useEffect(() => {
    const handleActiveSection = () => {
      const sections = navItems.map(item => document.getElementById(item.id));
      const scrollPosition = window.scrollY + 150;

      for (let i = sections.length - 1; i >= 0; i--) {
        const section = sections[i];
        if (section && section.offsetTop <= scrollPosition) {
          setActiveSection(navItems[i].id);
          break;
        }
      }
    };

    window.addEventListener('scroll', handleActiveSection, { passive: true });
    handleActiveSection();
    return () => window.removeEventListener('scroll', handleActiveSection);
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

  return (
    <>
      <div className="icon-dock">
        <div className="dock-container">
          {navItems.map((item) => (
            <div
              key={item.id}
              className={`dock-item ${activeSection === item.id ? 'active' : ''}`}
              onMouseEnter={() => setHoveredItem(item.id)}
              onMouseLeave={() => setHoveredItem(null)}
            >
              <a
                href={`#${item.id}`}
                className="dock-link"
                onClick={(e) => handleSmoothScroll(e, item.id)}
                aria-label={item.name}
              >
                <i className={`${item.icon} dock-icon`} aria-hidden="true"></i>
              </a>

              {hoveredItem === item.id && (
                <div className="dock-tooltip">
                  <span className="tooltip-text">{item.name}</span>
                </div>
              )}
            </div>
          ))}
        </div>
      </div>
    </>
  );
}