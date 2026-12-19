import { createContext, useContext, useEffect, useLayoutEffect, useMemo, useState, type ReactNode } from 'react';

export type Theme = 'light' | 'dark';
const STORAGE_KEY = 'campuscare-theme';
const READABLE_KEY = 'campuscare-readable';

type ThemeContextValue = {
  theme: Theme;
  hasPreference: boolean;
  setTheme: (theme: Theme) => void;
  toggleTheme: () => void;
  /** Larger text and stronger contrast (#65), one click, remembered on this device. */
  readable: boolean;
  toggleReadable: () => void;
};

const ThemeContext = createContext<ThemeContextValue | undefined>(undefined);

function storedTheme(): Theme | null {
  try {
    const value = localStorage.getItem(STORAGE_KEY);
    return value === 'light' || value === 'dark' ? value : null;
  } catch {
    return null;
  }
}

function storedReadable() {
  try {
    return localStorage.getItem(READABLE_KEY) === 'true';
  } catch {
    return false;
  }
}

// No question at the start (A7): until someone picks a theme, follow the phone's setting.
const darkQuery = '(prefers-color-scheme: dark)';

function phoneTheme(): Theme {
  return typeof window !== 'undefined' && window.matchMedia?.(darkQuery).matches ? 'dark' : 'light';
}

export function ThemeProvider({ children }: { children: ReactNode }) {
  const initial = storedTheme();
  const [theme, updateTheme] = useState<Theme>(initial ?? phoneTheme());
  const [hasPreference, setHasPreference] = useState(Boolean(initial));
  const [readable, setReadable] = useState(storedReadable);

  useLayoutEffect(() => {
    document.documentElement.dataset.theme = theme;
    document.documentElement.style.colorScheme = theme;
  }, [theme]);

  useLayoutEffect(() => {
    if (readable) document.documentElement.dataset.readable = 'true';
    else delete document.documentElement.dataset.readable;
  }, [readable]);

  // If the phone switches to dark mode at night, follow it, unless the person chose.
  useEffect(() => {
    if (hasPreference || !window.matchMedia) return;
    const media = window.matchMedia(darkQuery);
    const follow = () => updateTheme(media.matches ? 'dark' : 'light');
    media.addEventListener('change', follow);
    return () => media.removeEventListener('change', follow);
  }, [hasPreference]);

  function setTheme(nextTheme: Theme) {
    updateTheme(nextTheme);
    setHasPreference(true);
    try { localStorage.setItem(STORAGE_KEY, nextTheme); } catch { /* Theme still applies for this session. */ }
  }

  const value = useMemo(() => ({
    theme,
    hasPreference,
    setTheme,
    toggleTheme: () => setTheme(theme === 'light' ? 'dark' : 'light'),
    readable,
    toggleReadable: () => {
      setReadable(!readable);
      try { localStorage.setItem(READABLE_KEY, String(!readable)); } catch { /* Still applies for this session. */ }
    }
  }), [hasPreference, theme, readable]);

  return <ThemeContext.Provider value={value}>{children}</ThemeContext.Provider>;
}

// eslint-disable-next-line react-refresh/only-export-components
export function useTheme() {
  const context = useContext(ThemeContext);
  if (!context) throw new Error('useTheme must be used inside ThemeProvider');
  return context;
}
