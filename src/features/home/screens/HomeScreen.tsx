import React, { useCallback } from 'react';
import { AppButton, AppText, Screen } from '@components';
import { useTheme } from '@theme';
import { useToast } from '@app/ToastProvider';
import { useAppStore } from '@store';
import { api } from '@services';
import type { ApiError } from '@services';
import { logger } from '@utils/logger';

export function HomeScreen() {
  const { theme } = useTheme();
  const toast = useToast();
  const isLoading = useAppStore((s) => s.isLoading);
  const setLoading = useAppStore((s) => s.setLoading);

  const handleApiDemo = useCallback(async () => {
    setLoading(true);
    try {
      await api.get('/health');
      toast.show('Request succeeded', 'success');
    } catch (err) {
      const apiError = err as ApiError;
      toast.show(apiError.message ?? 'Request failed', 'error');
      logger.error('Home API demo error', apiError);
    } finally {
      setLoading(false);
    }
  }, [setLoading, toast]);

  const handleToastDemo = useCallback(() => {
    toast.show('Hello from Home screen');
  }, [toast]);

  return (
    <Screen scroll>
      <AppText variant="h1" style={{ marginBottom: theme.spacing.md }}>
        Home
      </AppText>
      <AppText variant="body" style={{ marginBottom: theme.spacing.lg }}>
        Uncanny RN Boilerplate – theme, navigation, store, services, and toasts.
      </AppText>
      <AppButton
        title={isLoading ? 'Loading…' : 'API demo'}
        onPress={handleApiDemo}
        loading={isLoading}
        disabled={isLoading}
        style={{ marginBottom: theme.spacing.md }}
      />
      <AppButton
        title="Show toast"
        onPress={handleToastDemo}
        variant="secondary"
      />
    </Screen>
  );
}
