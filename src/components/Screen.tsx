import React, { type ReactNode } from 'react';
import {
  StyleSheet,
  View,
  type ScrollViewProps,
  type ViewStyle,
} from 'react-native';
import {
  KeyboardAwareScrollView,
  KeyboardStickyView,
} from 'react-native-keyboard-controller';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useTheme } from '@theme';

type ScreenProps = {
  children: ReactNode;
  /** Rendered at the top, outside the scroll area. */
  header?: ReactNode;
  /** Rendered at the bottom; stays above the keyboard when an input is focused. */
  footer?: ReactNode;
  scroll?: boolean;
  scrollViewProps?: ScrollViewProps;
  contentContainerStyle?: ViewStyle;
  safeEdges?: ('top' | 'bottom' | 'left' | 'right')[];
};

export function Screen({
  children,
  header,
  footer,
  scroll = false,
  scrollViewProps,
  contentContainerStyle,
  safeEdges = ['top', 'bottom', 'left', 'right'],
}: ScreenProps) {
  const { theme } = useTheme();
  const padding = theme.spacing.md;
  const backgroundStyle = { backgroundColor: theme.colors.background };

  const content = scroll ? (
    <KeyboardAwareScrollView
      style={[styles.flex, backgroundStyle]}
      contentContainerStyle={[
        { padding },
        contentContainerStyle,
      ]}
      keyboardShouldPersistTaps="handled"
      showsVerticalScrollIndicator={false}
      {...scrollViewProps}
    >
      {children}
    </KeyboardAwareScrollView>
  ) : (
    <View style={[styles.flex, backgroundStyle, { padding }]}>{children}</View>
  );

  return (
    <SafeAreaView style={[styles.flex, backgroundStyle]} edges={safeEdges}>
      {header != null ? <View style={styles.header}>{header}</View> : null}
      {content}
      {footer != null ? (
        <KeyboardStickyView style={[styles.footer, { backgroundColor: theme.colors.background }]}>
          {footer}
        </KeyboardStickyView>
      ) : null}
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  flex: { flex: 1 },
  header: {},
  footer: {},
});
