import React from 'react';
import { Image, StyleSheet, TouchableOpacity, View } from 'react-native';
import { fonts, radii, shadows, spacing } from '../theme';
import { useColors } from '../context/ThemeContext';
import { AppText } from './AppText';
import { Icon } from './Icon';
import { formatRWF } from '../lib/currency';
import { useFavorites } from '../context/FavoritesContext';
import type { MenuItem } from '../data/menu';

export interface FoodCardProps {
  item: MenuItem;
  onPress?: () => void;
  onAdd?: () => void;
}

/** Horizontal "Most Popular" card: image, rating, name, prep/delivery, price + add. */
export function FoodCard({ item, onPress, onAdd }: FoodCardProps) {
  const c = useColors();
  const { isFavorite, toggle } = useFavorites();
  const fav = isFavorite(item.id);

  return (
    <TouchableOpacity
      activeOpacity={0.9}
      onPress={onPress}
      style={[styles.card, shadows.card, { backgroundColor: c.surface, borderColor: c.border }]}
    >
      <View>
        <Image source={item.image} style={styles.image} resizeMode="cover" />
        <View style={[styles.ratingBadge, { backgroundColor: c.surface }]}>
          <Icon name="material-symbols:star-rounded" size={13} color={c.yellow} />
          <AppText style={[styles.ratingText, { color: c.textDark }]}>{item.rating.toFixed(1)}</AppText>
        </View>
        <TouchableOpacity
          onPress={() => toggle(item.id)}
          style={[styles.fav, { backgroundColor: c.surface }]}
          hitSlop={6}
        >
          <Icon
            name={fav ? 'material-symbols:favorite-rounded' : 'material-symbols:favorite-outline-rounded'}
            size={15}
            color={c.red}
          />
        </TouchableOpacity>
      </View>

      <AppText variant="cardTitle" numberOfLines={1} style={styles.name}>
        {item.name}
      </AppText>

      <View style={styles.metaRow}>
        <Icon name="material-symbols:schedule-rounded" size={14} color={c.textMuted} />
        <AppText variant="caption" color={c.textMuted}>{item.prepTime}</AppText>
        <Icon name="mdi:bike-fast" size={14} color={c.textMuted} />
        <AppText variant="caption" color={c.textMuted}>{item.deliveryFee}</AppText>
      </View>

      <View style={styles.footer}>
        <AppText variant="price" color={c.red}>{formatRWF(item.price)}</AppText>
        <TouchableOpacity onPress={onAdd} style={[styles.addBtn, { backgroundColor: c.red }]} activeOpacity={0.8}>
          <Icon name="material-symbols:add-rounded" size={20} color={c.onBrand} />
        </TouchableOpacity>
      </View>
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  card: { width: 180, borderRadius: radii.cardLg, borderWidth: 1, padding: spacing.md, gap: 6 },
  image: { width: '100%', height: 110, borderRadius: radii.input },
  ratingBadge: {
    position: 'absolute',
    top: spacing.sm,
    left: spacing.sm,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 2,
    paddingHorizontal: 6,
    paddingVertical: 3,
    borderRadius: radii.sm,
  },
  ratingText: { fontFamily: fonts.bold, fontSize: 11 },
  fav: {
    position: 'absolute',
    top: spacing.sm,
    right: spacing.sm,
    width: 26,
    height: 26,
    borderRadius: 13,
    alignItems: 'center',
    justifyContent: 'center',
  },
  name: { marginTop: 2 },
  metaRow: { flexDirection: 'row', alignItems: 'center', gap: 5 },
  footer: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', marginTop: 2 },
  addBtn: { width: 32, height: 32, borderRadius: radii.sm, alignItems: 'center', justifyContent: 'center' },
});

export default FoodCard;
