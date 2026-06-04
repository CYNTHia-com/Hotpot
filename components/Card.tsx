import React from 'react';
import { View, ViewProps, ViewStyle } from 'react-native';
import { radii, shadows } from '../theme';
import { useColors } from '../context/ThemeContext';

export interface CardProps extends ViewProps {
  elevated?: boolean;
  radius?: number;
  padded?: boolean;
}

/** Soft surface card with the HotPot border + optional elevation. */
export function Card({ elevated, radius = radii.card, padded = true, style, children, ...rest }: CardProps) {
  const c = useColors();
  const base: ViewStyle = {
    backgroundColor: c.surface,
    borderRadius: radius,
    borderWidth: 1,
    borderColor: c.border,
    padding: padded ? 12 : 0,
  };
  return (
    <View {...rest} style={[base, elevated && shadows.card, style]}>
      {children}
    </View>
  );
}

export default Card;
