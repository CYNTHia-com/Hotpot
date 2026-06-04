import React from 'react';
import { StyleSheet, TouchableOpacity, View } from 'react-native';
import { fonts, radii } from '../theme';
import { useColors } from '../context/ThemeContext';
import { AppText } from './AppText';
import { Icon } from './Icon';
import type { Category } from '../data/menu';

export interface CategoryPillProps {
  category: Category;
  active?: boolean;
  onPress?: () => void;
  label?: string; // optional translated label
}

/** Home category tile: active = red tile with white icon (spec C2). */
export function CategoryPill({ category, active, onPress, label }: CategoryPillProps) {
  const c = useColors();
  return (
    <TouchableOpacity onPress={onPress} activeOpacity={0.8} style={styles.wrap}>
      <View
        style={[
          styles.tile,
          { backgroundColor: active ? c.red : c.card, borderColor: active ? c.red : c.border },
        ]}
      >
        <Icon name={category.icon} size={28} color={active ? c.onBrand : c.textBrown} />
      </View>
      <AppText
        variant="caption"
        color={active ? c.red : c.textBrown}
        style={active ? styles.labelActive : undefined}
        numberOfLines={1}
      >
        {label ?? category.name}
      </AppText>
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  wrap: { alignItems: 'center', width: 72, gap: 6 },
  tile: {
    width: 64,
    height: 64,
    borderRadius: radii.card,
    borderWidth: 1,
    alignItems: 'center',
    justifyContent: 'center',
  },
  labelActive: { fontFamily: fonts.semibold },
});

export default CategoryPill;
