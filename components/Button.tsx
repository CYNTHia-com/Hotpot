import React from 'react';
import { ActivityIndicator, StyleSheet, TouchableOpacity, View, ViewStyle } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { fonts, radii, shadows, spacing } from '../theme';
import { useColors } from '../context/ThemeContext';
import { AppText } from './AppText';
import { Icon } from './Icon';

type Variant = 'gradient' | 'solid' | 'outline' | 'light';

export interface ButtonProps {
  label: string;
  onPress?: () => void;
  variant?: Variant;
  icon?: string; // Iconify id rendered before the label
  disabled?: boolean;
  loading?: boolean;
  fullWidth?: boolean;
  style?: ViewStyle;
}

/** Primary HotPot button. `gradient` is the orange CTA (#AE3200 → #FF5A1F). */
export function Button({
  label,
  onPress,
  variant = 'gradient',
  icon,
  disabled,
  loading,
  fullWidth = true,
  style,
}: ButtonProps) {
  const c = useColors();
  const labelColor =
    variant === 'outline' ? c.textDark : variant === 'light' ? c.red : c.onBrand;

  const content = (
    <View style={styles.row}>
      {loading ? (
        <ActivityIndicator color={labelColor} />
      ) : (
        <>
          {icon ? <Icon name={icon} size={20} color={labelColor} /> : null}
          <AppText style={[styles.label, { color: labelColor }]}>{label}</AppText>
        </>
      )}
    </View>
  );

  const shape: ViewStyle = {
    borderRadius: radii.input,
    minHeight: 54,
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: spacing.xl,
    opacity: disabled ? 0.5 : 1,
    alignSelf: fullWidth ? 'stretch' : 'flex-start',
  };

  if (variant === 'gradient') {
    return (
      <TouchableOpacity
        activeOpacity={0.85}
        onPress={onPress}
        disabled={disabled || loading}
        style={[shadows.primary, { borderRadius: radii.input, alignSelf: fullWidth ? 'stretch' : 'flex-start' }, style]}
      >
        <LinearGradient colors={c.orangeGradient} start={{ x: 0, y: 0 }} end={{ x: 0, y: 1 }} style={shape}>
          {content}
        </LinearGradient>
      </TouchableOpacity>
    );
  }

  const bg: ViewStyle =
    variant === 'solid'
      ? { backgroundColor: c.red }
      : variant === 'light'
        ? { backgroundColor: c.surface }
        : { backgroundColor: 'transparent', borderWidth: 1.5, borderColor: c.border };

  return (
    <TouchableOpacity activeOpacity={0.85} onPress={onPress} disabled={disabled || loading} style={[shape, bg, style]}>
      {content}
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  row: { flexDirection: 'row', alignItems: 'center', gap: spacing.sm },
  label: { fontFamily: fonts.bold, fontSize: 16 },
});

export default Button;
