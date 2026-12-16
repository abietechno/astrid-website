'use client';

import React, { createContext, useCallback, useContext, useSyncExternalStore } from 'react';
import { Moon, Sun } from 'lucide-react';
import { motion } from 'motion/react';

type Theme = 'dark' | 'light';

interface ThemeContextValue {
  theme: Theme;
  setTheme: (theme: Theme) => void;
  toggleTheme: () => void;
}

const ThemeContext = createContext<ThemeContextValue | undefined>(undefined);

const THEME_EVENT = 'astrid-theme-change';

function subscribeTheme(callback: () => void) {
  window.addEventListener(THEME_EVENT, callback);
  window.addEventListener('storage', callback);
  return () => {
    window.removeEventListener(THEME_EVENT, callback);
    window.removeEventListener('storage', callback);
  };
}

function getThemeSnapshot(): Theme {
  try {
    const saved = localStorage.getItem('astrid-theme');
    return saved === 'light' ? 'light' : 'dark';
  } catch {
    return document.documentElement.classList.contains('dark') ? 'dark' : 'light';
  }
}

function getThemeServerSnapshot(): Theme {
  return 'dark';
}

export function ThemeProvider({ children }: { children: React.ReactNode }) {
  const theme = useSyncExternalStore(
    subscribeTheme,
    getThemeSnapshot,
    getThemeServerSnapshot
  );

  const setTheme = useCallback((next: Theme) => {
    try {
      localStorage.setItem('astrid-theme', next);
    } catch {
      // ignore storage errors
    }
    document.documentElement.classList.toggle('dark', next === 'dark');
    window.dispatchEvent(new Event(THEME_EVENT));
  }, []);

  const toggleTheme = useCallback(() => {
    setTheme(theme === 'dark' ? 'light' : 'dark');
  }, [theme, setTheme]);

  return (
    <ThemeContext.Provider value={{ theme, setTheme, toggleTheme }}>
      {children}
    </ThemeContext.Provider>
  );
}

export function useTheme() {
  const ctx = useContext(ThemeContext);
  if (!ctx) {
    throw new Error('useTheme must be used within a ThemeProvider');
  }
  return ctx;
}

export function CupertinoThemeSwitch({ compact = false }: { compact?: boolean }) {
  const { theme, setTheme } = useTheme();

  return (
    <div
      role="group"
      aria-label="Pilih mode tampilan"
      className="inline-flex items-center p-1 rounded-xl cupertino-glass-subtle gap-1"
    >
      <button
        type="button"
        onClick={() => setTheme('light')}
        aria-pressed={theme === 'light'}
        className={`relative flex items-center gap-1.5 rounded-lg text-xs font-medium transition-colors duration-200 whitespace-nowrap shrink-0 min-h-[34px] ${
          compact ? 'px-2.5 py-1.5' : 'px-3.5 py-1.5'
        } ${
          theme === 'light'
            ? 'text-zinc-950'
            : 'text-zinc-500 hover:text-zinc-900 dark:text-zinc-400 dark:hover:text-zinc-100'
        }`}
      >
        {theme === 'light' && (
          <motion.span
            layoutId={compact ? 'theme-pill-compact' : 'theme-pill-hero'}
            transition={{ type: 'spring', stiffness: 420, damping: 32 }}
            className="absolute inset-0 rounded-lg bg-white shadow-sm border border-black/5"
          />
        )}
        <Sun className="w-3.5 h-3.5 relative z-10" />
        <span className="relative z-10">Terang</span>
      </button>

      <button
        type="button"
        onClick={() => setTheme('dark')}
        aria-pressed={theme === 'dark'}
        className={`relative flex items-center gap-1.5 rounded-lg text-xs font-medium transition-colors duration-200 whitespace-nowrap shrink-0 min-h-[34px] ${
          compact ? 'px-2.5 py-1.5' : 'px-3.5 py-1.5'
        } ${
          theme === 'dark'
            ? 'text-zinc-50'
            : 'text-zinc-600 hover:text-zinc-900 dark:text-zinc-400 dark:hover:text-zinc-100'
        }`}
      >
        {theme === 'dark' && (
          <motion.span
            layoutId={compact ? 'theme-pill-compact' : 'theme-pill-hero'}
            transition={{ type: 'spring', stiffness: 420, damping: 32 }}
            className="absolute inset-0 rounded-lg bg-zinc-800 shadow-sm border border-white/10"
          />
        )}
        <Moon className="w-3.5 h-3.5 relative z-10" />
        <span className="relative z-10">Gelap</span>
      </button>
    </div>
  );
}
