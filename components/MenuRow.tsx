import React from 'react';
import { Image, StyleSheet, TouchableOpacity, View } from 'react-native';
import { radii, spacing } from '../theme';
import { useColors } from '../context/ThemeContext';
import { AppText } from './AppText';
import { Icon } from './Icon';
import { formatRWF } from '../lib/currency';
import type { MenuItem } from '../data/menu';

export interface MenuRowProps {
  item: MenuItem;
  onPress?: () => void;
  onAdd?: () => void;
}

/** Full-menu list row: thumbnail + name + description + price + light red add. */
export function MenuRow({ item, onPress, onAdd }: MenuRowProps) {
  const c = useColors();
  return (
    <TouchableOpacity
      activeOpacity={0.9}
      onPress={onPress}
      style={[styles.row, { backgroundColor: c.surface, borderColor: c.border }]}
    >
      <Image source={item.image} style={styles.thumb} resizeMode="cover" />
      <View style={styles.body}>
        <AppText variant="cardTitle" numberOfLines={1}>{item.name}</AppText>
        <AppText variant="caption" color={c.textMuted} numberOfLines={2} style={styles.desc}>
          {item.description}
        </AppText>
        <AppText variant="price" color={c.red}>{formatRWF(item.price)}</AppText>
      </View>
      <TouchableOpacity onPress={onAdd} style={[styles.addBtn, { backgroundColor: c.redSoft }]} activeOpacity={0.8}>
        <Icon name="material-symbols:add-rounded" size={20} color={c.red} />
      </TouchableOpacity>
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  row: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.md,
    borderRadius: radii.card,
    borderWidth: 1,
    padding: spacing.md,
  },
  thumb: { width: 72, height: 72, borderRadius: radii.input },
  body: { flex: 1, gap: 4 },
  desc: { lineHeight: 16 },
  addBtn: { width: 36, height: 36, borderRadius: radii.pill, alignItems: 'center', justifyContent: 'center' },
});

export default MenuRow;
