import React from 'react';
import { StyleSheet, TouchableOpacity, View, ViewStyle } from 'react-native';
import { fonts, radii } from '../theme';
import { useColors } from '../context/ThemeContext';
import { AppText } from './AppText';
import { Icon } from './Icon';

export interface QtyStepperProps {
  value: number;
  onChange: (next: number) => void;
  min?: number;
  size?: 'sm' | 'md';
  style?: ViewStyle;
}

/** +/- quantity stepper used on product detail and cart rows. */
export function QtyStepper({ value, onChange, min = 1, size = 'md', style }: QtyStepperProps) {
  const c = useColors();
  const btn = size === 'sm' ? 28 : 36;
  const icon = size === 'sm' ? 16 : 20;

  return (
    <View style={[styles.row, { backgroundColor: c.card, borderColor: c.border }, style]}>
      <TouchableOpacity
        onPress={() => onChange(Math.max(min, value - 1))}
        style={[styles.btn, { width: btn, height: btn }]}
        hitSlop={6}
      >
        <Icon name="material-symbols:remove-rounded" size={icon} color={value <= min ? c.textMuted : c.textDark} />
      </TouchableOpacity>
      <AppText style={[styles.value, { color: c.textDark }]}>{value}</AppText>
      <TouchableOpacity
        onPress={() => onChange(value + 1)}
        style={[styles.btn, styles.plus, { width: btn, height: btn, backgroundColor: c.red }]}
        hitSlop={6}
      >
        <Icon name="material-symbols:add-rounded" size={icon} color={c.onBrand} />
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  row: { flexDirection: 'row', alignItems: 'center', borderRadius: radii.pill, borderWidth: 1, padding: 3, gap: 4 },
  btn: { borderRadius: radii.pill, alignItems: 'center', justifyContent: 'center' },
  plus: {},
  value: { fontFamily: fonts.bold, fontSize: 15, minWidth: 22, textAlign: 'center' },
});

export default QtyStepper;
