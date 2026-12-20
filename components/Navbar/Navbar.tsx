'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { navItems } from '@/content/site';
import { scrollToSection } from '@/lib/scroll';
import './navbar.css';

export default function DockNavbar() {
  /* on other pages the icons are links back to the sections of the home page */
  const isHome = usePathname() === '/';
  const [activeSection, setActiveSection] = useState('home');
  const [hoveredItem, setHoveredItem] = useState<string | null>(null);

  useEffect(() => {
    if (!isHome) return;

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
  }, [isHome]);

  return (
    <>
      <nav className="icon-dock" aria-label="Main">
        <div className="dock-container">
          {navItems.map((item) => (
            <div
              key={item.id}
              className={`dock-item ${isHome && activeSection === item.id ? 'active' : ''}`}
              onMouseEnter={() => setHoveredItem(item.id)}
              onMouseLeave={() => setHoveredItem(null)}
            >
              <Link
                href={item.id === 'home' ? '/' : `/#${item.id}`}
                className="dock-link"
                onClick={isHome ? (e) => scrollToSection(e, item.id) : undefined}
                aria-label={item.name}
              >
                <i className={`${item.icon} dock-icon`} aria-hidden="true"></i>
              </Link>

              {hoveredItem === item.id && (
                <div className="dock-tooltip">
                  <span className="tooltip-text">{item.name}</span>
                </div>
              )}
            </div>
          ))}
        </div>
      </nav>
    </>
  );
}