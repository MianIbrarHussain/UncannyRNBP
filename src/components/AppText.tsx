import React from 'react';
import { StyleSheet, Text, type TextProps, type TextStyle } from 'react-native';
import { useTheme } from '@theme';
import type { Theme } from '@theme';

type TypographyVariant = keyof Theme['typography'];

type AppTextProps = TextProps & {
  variant?: TypographyVariant;
};

export function AppText({
  variant = 'body',
  style,
  ...rest
}: AppTextProps) {
  const { theme } = useTheme();
  const typography = theme.typography[variant];
  const combinedStyle: TextStyle[] = [
    {
      fontSize: typography.fontSize,
      fontWeight: typography.fontWeight,
      color: theme.colors.textPrimary,
    },
  ];
  if (style) {
    combinedStyle.push(StyleSheet.flatten(style) as TextStyle);
  }
  return <Text style={combinedStyle} {...rest} />;
}
