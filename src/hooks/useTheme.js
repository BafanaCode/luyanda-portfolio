import { useCallback, useEffect, useState } from 'react';

const STORAGE_KEY = 'portfolio-theme';
const THEME_COLORS = { dark: '#0b0d0c', light: '#f6f6f3' };

/**
 * Dark mode is the intentional primary visual identity for first-time visitors;
 * any user choice is persisted in localStorage.
 */
function getInitialTheme() {
  if (typeof document !== 'undefined') {
    const attr = document.documentElement.getAttribute('data-theme');
    if (attr === 'light' || attr === 'dark') return attr;
  }
  try {
    const saved = localStorage.getItem(STORAGE_KEY);
    if (saved === 'light' || saved === 'dark') return saved;
  } catch {
    // Ignore storage errors in restricted contexts.
  }
  return 'dark';
}

/** Manages light/dark theme with localStorage persistence. */
export function useTheme() {
  const [theme, setTheme] = useState(getInitialTheme);

  useEffect(() => {
    document.documentElement.setAttribute('data-theme', theme);
    const meta = document.querySelector('meta[name="theme-color"]');
    if (meta) meta.setAttribute('content', THEME_COLORS[theme]);
  }, [theme]);

  const toggleTheme = useCallback(() => {
    setTheme((prev) => {
      const next = prev === 'dark' ? 'light' : 'dark';
      try {
        localStorage.setItem(STORAGE_KEY, next);
      } catch {
        // Ignore storage errors.
      }
      return next;
    });
  }, []);

  return { theme, toggleTheme };
}
