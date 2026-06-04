import React from 'react';
import { StyleSheet, TextInput, TextInputProps, View, ViewStyle } from 'react-native';
import { fonts, radii, spacing } from '../theme';
import { useColors } from '../context/ThemeContext';
import { Icon } from './Icon';

export interface InputProps extends TextInputProps {
  leftIcon?: string; // Iconify id
  rightElement?: React.ReactNode;
  containerStyle?: ViewStyle;
}

/** Soft search/text input: surface/card background, radius 12, height 48 (spec). */
export function Input({ leftIcon, rightElement, containerStyle, style, ...rest }: InputProps) {
  const c = useColors();
  return (
    <View style={[styles.container, { backgroundColor: c.card }, containerStyle]}>
      {leftIcon ? <Icon name={leftIcon} size={20} color={c.textBrown} /> : null}
      <TextInput
        placeholderTextColor={c.textMuted}
        style={[styles.input, { color: c.textDark }, style]}
        {...rest}
      />
      {rightElement}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.sm,
    borderRadius: radii.input,
    minHeight: 48,
    paddingHorizontal: spacing.md,
  },
  input: { flex: 1, fontFamily: fonts.regular, fontSize: 14, padding: 0, paddingVertical: spacing.md },
});

export default Input;
