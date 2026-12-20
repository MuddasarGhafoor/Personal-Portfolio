'use client';

import { useState, useEffect, useRef } from 'react';
import { flushSync } from 'react-dom';
import { useTheme } from '@/components/ThemeWidget/ThemeContext';
import { themeConfigs } from '@/lib/data';
import { preparePaint, spillPaint } from './liquidPaint';
import './minimal-theme-widget.css';

export default function MinimalThemeWidget() {
  const [isOpen, setIsOpen] = useState(false);
  const { mode, colorTheme, setMode, setColorTheme } = useTheme();
  const widgetRef = useRef<HTMLDivElement>(null);

  const toggleWidget = () => {
    if (!isOpen) preparePaint();
    setIsOpen(!isOpen);
  };
  const closeWidget = () => setIsOpen(false);

  /* the paint needs the new theme on the page at once, so these don't wait for React's next update */
  const handleColorThemeChange = (button: Element, themeId: typeof colorTheme) => {
    if (themeId !== colorTheme) spillPaint(button, 'theme', () => flushSync(() => setColorTheme(themeId)));
  };

  const handleModeChange = (button: Element, newMode: typeof mode) => {
    if (newMode !== mode) spillPaint(button, 'background', () => flushSync(() => setMode(newMode)));
  };

  const currentTheme = themeConfigs.find(t => t.id === colorTheme);
  const currentPreviewColors = currentTheme?.previewColors || themeConfigs[0].previewColors;

  const firstRowThemes = themeConfigs.filter(theme => theme.row === 1);
  const secondRowThemes = themeConfigs.filter(theme => theme.row === 2);

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (widgetRef.current && !widgetRef.current.contains(event.target as Node)) {
        closeWidget();
      }
    };

    if (isOpen) {
      document.addEventListener('mousedown', handleClickOutside);
    }

    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
    };
  }, [isOpen]);

  useEffect(() => {
    const handleEscape = (event: KeyboardEvent) => {
      if (event.key === 'Escape' && isOpen) {
        closeWidget();
      }
    };

    document.addEventListener('keydown', handleEscape);
    return () => document.removeEventListener('keydown', handleEscape);
  }, [isOpen]);

  return (
    <div className="minimal-theme-widget" ref={widgetRef}>
      <button
        className={`minimal-trigger ${isOpen ? 'active' : ''}`}
        onClick={toggleWidget}
        aria-label="Theme settings"
        title="Customize theme"
      >
        <i className="fas fa-palette minimal-trigger-icon"></i>
      </button>

      {isOpen && (
        <div className="minimal-panel">
          <div className="minimal-mode-section">
            <button
              className={`minimal-mode-btn ${mode === 'dark' ? 'active' : ''}`}
              onClick={(event) => handleModeChange(event.currentTarget, 'dark')}
              title="Dark mode"
            >
              <i className="fas fa-moon"></i>
              <span>Dark</span>
            </button>
            <button
              className={`minimal-mode-btn ${mode === 'light' ? 'active' : ''}`}
              onClick={(event) => handleModeChange(event.currentTarget, 'light')}
              title="Light mode"
            >
              <i className="fas fa-sun"></i>
              <span>Light</span>
            </button>
          </div>

          <div className="minimal-divider"></div>

          <div className="minimal-themes-row">
            {firstRowThemes.map((theme) => (
              <button
                key={theme.id}
                className={`minimal-theme-circle ${colorTheme === theme.id ? 'active' : ''}`}
                onClick={(event) => handleColorThemeChange(event.currentTarget, theme.id)}
                title={theme.name}
                style={{ backgroundColor: theme.color }}
              />
            ))}
          </div>

          <div className="minimal-themes-row">
            {secondRowThemes.map((theme) => (
              <button
                key={theme.id}
                className={`minimal-theme-circle ${colorTheme === theme.id ? 'active' : ''}`}
                onClick={(event) => handleColorThemeChange(event.currentTarget, theme.id)}
                title={theme.name}
                style={{ backgroundColor: theme.color }}
              />
            ))}
          </div>

          <div className="minimal-divider"></div>

          <div className="minimal-preview-section">
            <div className="minimal-preview-bars">
              {currentPreviewColors.map((color, index) => (
                <div
                  key={index}
                  className="minibar"
                  style={{ backgroundColor: color }}
                ></div>
              ))}
            </div>
            <span className="minimal-preview-label">
              {currentTheme?.name || 'Default'}
            </span>
          </div>
        </div>
      )}
    </div>
  );
}