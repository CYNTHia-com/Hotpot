import React from 'react';
import { Text, TextProps, TextStyle } from 'react-native';
import { type as typeScale } from '../theme';
import { useColors } from '../context/ThemeContext';

type Variant = keyof typeof typeScale;

export interface AppTextProps extends TextProps {
  variant?: Variant;
  color?: string;
}

/**
 * Text wrapper applying the Plus Jakarta Sans type scale. Defaults to the
 * theme's heading color so unspecified text adapts to light/dark automatically.
 */
export function AppText({ variant = 'body', color, style, ...rest }: AppTextProps) {
  const c = useColors();
  const base = typeScale[variant] as TextStyle;
  return <Text {...rest} style={[base, { color: color ?? c.textDark }, style]} />;
}

export default AppText;
