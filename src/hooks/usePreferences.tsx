import { createContext, useContext, useEffect, useState, useCallback, type ReactNode } from 'react';
import type { ModulesViewMode, ThemeMode, UserPreferences } from '../types/learning';
import {
  clearPreferences,
  DEFAULT_PREFERENCES,
  readPreferences,
  writePreferences,
} from '../utils/storage';

interface PreferencesContextValue {
  preferences: UserPreferences;
  resolvedTheme: 'light' | 'dark';
  setTheme: (theme: ThemeMode) => void;
  toggleTheme: () => void;
  setSidebarCollapsed: (collapsed: boolean) => void;
  toggleSidebarCollapsed: () => void;
  setModulesViewMode: (mode: ModulesViewMode) => void;
  resetPreferences: () => void;
}

const PreferencesContext = createContext<PreferencesContextValue | null>(null);

function resolveSystemTheme(): 'light' | 'dark' {
  if (typeof window === 'undefined') return 'light';
  return window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light';
}

export function PreferencesProvider({ children }: { children: ReactNode }) {
  const [preferences, setPreferences] = useState<UserPreferences>(() => readPreferences());
  const [systemTheme, setSystemTheme] = useState<'light' | 'dark'>(resolveSystemTheme);

  useEffect(() => {
    const media = window.matchMedia('(prefers-color-scheme: dark)');
    const handler = (event: MediaQueryListEvent) => {
      setSystemTheme(event.matches ? 'dark' : 'light');
    };
    media.addEventListener('change', handler);
    return () => media.removeEventListener('change', handler);
  }, []);

  const resolvedTheme = preferences.theme === 'system' ? systemTheme : preferences.theme;

  useEffect(() => {
    const root = document.documentElement;
    root.dataset.themeSwitching = 'true';
    if (resolvedTheme === 'dark') {
      root.classList.add('dark');
    } else {
      root.classList.remove('dark');
    }
    void root.offsetHeight;
    const rafId = window.requestAnimationFrame(() => {
      delete root.dataset.themeSwitching;
    });
    return () => {
      window.cancelAnimationFrame(rafId);
      delete root.dataset.themeSwitching;
    };
  }, [resolvedTheme]);

  useEffect(() => {
    writePreferences(preferences);
  }, [preferences]);

  const setTheme = useCallback((theme: ThemeMode) => {
    setPreferences((prev) => ({ ...prev, theme }));
  }, []);

  const toggleTheme = useCallback(() => {
    setPreferences((prev) => {
      const current = prev.theme === 'system' ? resolveSystemTheme() : prev.theme;
      return { ...prev, theme: current === 'dark' ? 'light' : 'dark' };
    });
  }, []);

  const setSidebarCollapsed = useCallback((sidebarCollapsed: boolean) => {
    setPreferences((prev) => ({ ...prev, sidebarCollapsed }));
  }, []);

  const toggleSidebarCollapsed = useCallback(() => {
    setPreferences((prev) => ({ ...prev, sidebarCollapsed: !prev.sidebarCollapsed }));
  }, []);

  const setModulesViewMode = useCallback((modulesViewMode: ModulesViewMode) => {
    setPreferences((prev) => ({ ...prev, modulesViewMode }));
  }, []);

  const resetPreferences = useCallback(() => {
    clearPreferences();
    setPreferences(DEFAULT_PREFERENCES);
  }, []);

  return (
    <PreferencesContext.Provider
      value={{
        preferences,
        resolvedTheme,
        setTheme,
        toggleTheme,
        setSidebarCollapsed,
        toggleSidebarCollapsed,
        setModulesViewMode,
        resetPreferences,
      }}
    >
      {children}
    </PreferencesContext.Provider>
  );
}

export function usePreferences(): PreferencesContextValue {
  const ctx = useContext(PreferencesContext);
  if (!ctx) {
    throw new Error('usePreferences must be used within a PreferencesProvider');
  }
  return ctx;
}
