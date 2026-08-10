'use client';

import { createContext, useContext, useEffect, useState } from 'react';
import { api } from '@/lib/api';
import type { ColorMode, ThemeMode } from '@/lib/types';

interface ThemeContextValue {
  theme: ThemeMode;
  colorMode: ColorMode;
  setTheme: (t: ThemeMode) => void;
  setColorMode: (c: ColorMode) => void;
}

const ThemeContext = createContext<ThemeContextValue | null>(null);

const THEME_KEY = 'ablespace-theme';
const COLOR_KEY = 'ablespace-color-mode';

export function ThemeProvider({ children }: { children: React.ReactNode }) {
  const [theme, setThemeState] = useState<ThemeMode>('light');
  const [colorMode, setColorModeState] = useState<ColorMode>('blue');
  const [hydrated, setHydrated] = useState(false);

  // Load persisted preference on first mount (before paint would be ideal,
  // but this keeps the setup simple — see app/layout.tsx for the
  // no-flash inline script that reads localStorage synchronously).
  useEffect(() => {
    const storedTheme = localStorage.getItem(THEME_KEY) as ThemeMode | null;
    const storedColor = localStorage.getItem(COLOR_KEY) as ColorMode | null;
    if (storedTheme) setThemeState(storedTheme);
    if (storedColor) setColorModeState(storedColor);
    setHydrated(true);
  }, []);

  useEffect(() => {
    if (!hydrated) return;
    document.documentElement.classList.toggle('dark', theme === 'dark');
    document.documentElement.setAttribute('data-color', colorMode);
    localStorage.setItem(THEME_KEY, theme);
    localStorage.setItem(COLOR_KEY, colorMode);
  }, [theme, colorMode, hydrated]);

  const setTheme = (t: ThemeMode) => {
    setThemeState(t);
    if (localStorage.getItem('accessToken')) {
      api.patch('/users/me', { theme: t }).catch(() => {});
    }
  };

  const setColorMode = (c: ColorMode) => {
    setColorModeState(c);
    if (localStorage.getItem('accessToken')) {
      api.patch('/users/me', { colorMode: c }).catch(() => {});
    }
  };

  return (
    <ThemeContext.Provider value={{ theme, colorMode, setTheme, setColorMode }}>
      {children}
    </ThemeContext.Provider>
  );
}

export function useTheme() {
  const ctx = useContext(ThemeContext);
  if (!ctx) throw new Error('useTheme must be used within ThemeProvider');
  return ctx;
}
