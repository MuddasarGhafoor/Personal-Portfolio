'use client';

import React, { createContext, useContext, useState, useEffect } from 'react';
import { themeConfigs, type ColorTheme } from '@/lib/themes';

const STORAGE_KEY = 'theme-preferences';

type Mode = 'light' | 'dark';

/* names that were used before, some visitors still have them saved */
const OLD_NAMES: Record<string, ColorTheme> = {
  cyan: 'lagoon',
  amber: 'gold',
  purple: 'violet'
};

/* what the visitor chose last time. Anything unknown becomes the dark Ocean theme */
function readPreferences(): { mode: Mode; colorTheme: ColorTheme } {
  let saved: { mode?: string; colorTheme?: string } | null = null;
  if (typeof window !== 'undefined') {
    try {
      saved = JSON.parse(localStorage.getItem(STORAGE_KEY) ?? 'null');
    } catch { /* not readable */ }
  }
  const name = saved?.colorTheme ?? '';
  return {
    mode: saved?.mode === 'light' ? 'light' : 'dark',
    colorTheme: OLD_NAMES[name] ?? themeConfigs.find(theme => theme.id === name)?.id ?? 'ocean'
  };
}

interface ThemeContextType {
  mode: Mode;
  colorTheme: ColorTheme;
  setMode: (mode: Mode) => void;
  setColorTheme: (theme: ColorTheme) => void;
}

const ThemeContext = createContext<ThemeContextType | undefined>(undefined);

export function ThemeProvider({ children }: { children: React.ReactNode }) {
  const [mode, setMode] = useState<Mode>(() => readPreferences().mode);
  const [colorTheme, setColorTheme] = useState<ColorTheme>(() => readPreferences().colorTheme);

  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify({ mode, colorTheme }));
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

  return (
    <ThemeContext.Provider value={{
      mode,
      colorTheme,
      setMode,
      setColorTheme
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