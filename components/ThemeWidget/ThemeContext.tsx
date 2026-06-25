'use client';

import React, { createContext, useContext, useState, useEffect } from 'react';
import { themeConfigs, type ColorTheme } from '@/lib/data';

const STORAGE_KEY = 'theme-preferences';

type Mode = 'light' | 'dark';

interface ThemeContextType {
  mode: Mode;
  colorTheme: ColorTheme;
  toggleMode: () => void;
  setColorTheme: (theme: ColorTheme) => void;
  getThemeConfig: (id: ColorTheme) => typeof themeConfigs[0] | undefined;
}

const ThemeContext = createContext<ThemeContextType | undefined>(undefined);

export function ThemeProvider({ children }: { children: React.ReactNode }) {
  const [mode, setMode] = useState<Mode>(() => {
    if (typeof window !== 'undefined') {
      const saved = localStorage.getItem('theme-preferences');
      if (saved) {
        try {
          const preferences = JSON.parse(saved);
          return preferences.mode || 'dark';
        } catch {
          return 'dark';
        }
      }
    }
    return 'dark';
  });

  const [colorTheme, setColorTheme] = useState<ColorTheme>(() => {
    if (typeof window !== 'undefined') {
      const saved = localStorage.getItem('theme-preferences');
      if (saved) {
        try {
          const preferences = JSON.parse(saved);
          return preferences.colorTheme || 'default';
        } catch {
          return 'default';
        }
      }
    }
    return 'default';
  });

  useEffect(() => {
    localStorage.setItem('theme-preferences', JSON.stringify({ mode, colorTheme }));
  }, [mode, colorTheme]);

  useEffect(() => {
    document.body.classList.remove('light', 'dark');
    document.body.classList.add(mode);
  }, [mode]);

  useEffect(() => {
    themeConfigs.forEach(theme => {
      document.body.classList.remove(`theme-${theme.id}`);
    });
    document.body.classList.add(`theme-${colorTheme}`);
  }, [colorTheme]);

  const toggleMode = () => {
    setMode((prevMode) => (prevMode === 'light' ? 'dark' : 'light'));
  };

  const getThemeConfig = (id: ColorTheme) => {
    return themeConfigs.find(theme => theme.id === id);
  };

  return (
    <ThemeContext.Provider value={{
      mode,
      colorTheme,
      toggleMode,
      setColorTheme,
      getThemeConfig
    }}>
      {children}
    </ThemeContext.Provider>
  );
}

export function useTheme() {
  const context = useContext(ThemeContext);
  if (context === undefined) {
    throw new Error('useTheme must be used within a ThemeProvider');
  }
  return context;
}