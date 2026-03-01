import React from 'react';
import { AppText, Screen } from '@components';
import { useTheme } from '@theme';

/** Placeholder auth screen; replace with real login/signup when implementing auth. */
export function PlaceholderAuthScreen() {
  const { theme } = useTheme();
  return (
    <Screen>
      <AppText variant="h2" style={{ marginTop: theme.spacing.xl }}>
        Auth (placeholder)
      </AppText>
    </Screen>
  );
}
