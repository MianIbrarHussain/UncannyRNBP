import React from 'react';
import { DarkTheme, DefaultTheme, type Theme as NavTheme } from '@react-navigation/native';
import { useTheme } from '@theme';

function mapToNavigationTheme(
  theme: ReturnType<typeof useTheme>['theme'],
  mode: ReturnType<typeof useTheme>['mode'],
): NavTheme {
  const base = mode === 'dark' ? DarkTheme : DefaultTheme;
  return {
    ...base,
    dark: mode === 'dark',
    colors: {
      ...base.colors,
      primary: theme.colors.primary,
      background: theme.colors.background,
      card: theme.colors.surface,
      text: theme.colors.textPrimary,
      border: theme.colors.border,
      notification: theme.colors.error,
    },
  };
}

/** Hook to derive React Navigation theme from our app theme. Use inside ThemeProvider. */
export function useNavigationTheme(): NavTheme {
  const { theme, mode } = useTheme();
  return React.useMemo(() => mapToNavigationTheme(theme, mode), [theme, mode]);
}
