import React, {
  createContext,
  useCallback,
  useMemo,
  useState,
  type ReactNode,
} from 'react';
import { useColorScheme } from 'react-native';
import { darkTheme } from './dark';
import { lightTheme } from './light';
import type { Theme } from './types';

export type ColorMode = 'light' | 'dark';

type ThemeContextValue = {
  theme: Theme;
  mode: ColorMode;
  setMode: (mode: ColorMode | null) => void;
};

const ThemeContext = createContext<ThemeContextValue | null>(null);

const themes: Record<ColorMode, Theme> = {
  light: lightTheme,
  dark: darkTheme,
};

export function ThemeProvider({ children }: { children: ReactNode }) {
  const systemScheme = useColorScheme();
  const [overrideMode, setOverrideMode] = useState<ColorMode | null>(null);

  const mode: ColorMode = overrideMode ?? (systemScheme === 'dark' ? 'dark' : 'light');
  const theme = useMemo(() => themes[mode], [mode]);

  const setMode = useCallback((next: ColorMode | null) => {
    setOverrideMode(next);
  }, []);

  const value = useMemo<ThemeContextValue>(
    () => ({ theme, mode, setMode }),
    [theme, mode, setMode],
  );

  return (
    <ThemeContext.Provider value={value}>
      {children}
    </ThemeContext.Provider>
  );
}

export function useTheme(): ThemeContextValue {
  const ctx = React.useContext(ThemeContext);
  if (ctx == null) {
    throw new Error('useTheme must be used within ThemeProvider');
  }
  return ctx;
}
