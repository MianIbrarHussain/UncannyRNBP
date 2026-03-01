import React, { type ReactNode } from 'react';
import { KeyboardProvider } from 'react-native-keyboard-controller';
import { SafeAreaProvider } from 'react-native-safe-area-context';
import { GlobalErrorBoundary } from '@app/GlobalErrorBoundary';
import { ToastProvider } from '@app/ToastProvider';
import { ThemeProvider } from '@theme';
import { RootNavigator } from '@navigation/RootNavigator';

/**
 * Compose all app-level providers. Order matters:
 * Theme first (needed by ErrorBoundary, Toast, Navigation),
 * then ErrorBoundary to catch errors in children,
 * then Toast, then SafeArea, then KeyboardProvider for Screen footer/scroll.
 * RootNavigator owns NavigationContainer with theme.
 * Placeholders: QueryClientProvider, Zustand store provider can be added here.
 */
export function AppProviders(_props: { children?: ReactNode }) {
  return (
    <ThemeProvider>
      <GlobalErrorBoundary>
        <ToastProvider>
          <SafeAreaProvider>
            <KeyboardProvider>
              {/* Future: <QueryClientProvider client={queryClient}> */}
              {/* Future: <StoreProvider> */}
              <RootNavigator />
              {/* Future: </StoreProvider> */}
              {/* Future: </QueryClientProvider> */}
            </KeyboardProvider>
          </SafeAreaProvider>
        </ToastProvider>
      </GlobalErrorBoundary>
    </ThemeProvider>
  );
}
