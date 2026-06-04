import React from 'react';
import { Image, StyleSheet, TouchableOpacity, View } from 'react-native';
import { fonts, radii, shadows, spacing } from '../theme';
import { useColors } from '../context/ThemeContext';
import { useI18n } from '../context/I18nContext';
import { AppText } from './AppText';
import { Button } from './Button';
import { Icon } from './Icon';
import { formatRWF } from '../lib/currency';
import { useFavorites } from '../context/FavoritesContext';
import type { MenuItem } from '../data/menu';

export interface ProductCardProps {
  item: MenuItem;
  onPress?: () => void;
  onAdd?: () => void;
}

/** Large vertical menu card: hero image + heart, name/price, rating, description, Add to Cart. */
export function ProductCard({ item, onPress, onAdd }: ProductCardProps) {
  const c = useColors();
  const { t } = useI18n();
  const { isFavorite, toggle } = useFavorites();
  const fav = isFavorite(item.id);

  return (
    <View style={[styles.card, shadows.card, { backgroundColor: c.surface, borderColor: c.border }]}>
      <TouchableOpacity activeOpacity={0.9} onPress={onPress}>
        <Image source={item.image} style={styles.image} resizeMode="cover" />
      </TouchableOpacity>
      <TouchableOpacity onPress={() => toggle(item.id)} style={[styles.fav, { backgroundColor: c.surface }]} hitSlop={6}>
        <Icon name={fav ? 'material-symbols:favorite-rounded' : 'material-symbols:favorite-outline-rounded'} size={18} color={c.red} />
      </TouchableOpacity>

      <View style={styles.body}>
        <TouchableOpacity activeOpacity={0.9} onPress={onPress}>
          <View style={styles.titleRow}>
            <AppText variant="cardTitle" style={styles.name} numberOfLines={1}>{item.name}</AppText>
            <AppText variant="price" color={c.red}>{formatRWF(item.price)}</AppText>
          </View>
          <View style={styles.ratingRow}>
            <Icon name="material-symbols:star-rounded" size={15} color={c.yellow} />
            <AppText variant="caption" color={c.textMuted}>{item.rating.toFixed(1)} ({item.ratingCount})</AppText>
          </View>
          <AppText variant="caption" color={c.textMuted} numberOfLines={2} style={styles.desc}>{item.description}</AppText>
        </TouchableOpacity>

        <Button label={t('add_to_cart', 'Add to Cart')} variant="solid" icon="material-symbols:shopping-cart-rounded" onPress={onAdd} style={styles.addBtn} />
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  card: { borderRadius: radii.cardLg, borderWidth: 1, overflow: 'hidden' },
  image: { width: '100%', height: 190 },
  fav: {
    position: 'absolute',
    top: spacing.md,
    right: spacing.md,
    width: 34,
    height: 34,
    borderRadius: radii.pill,
    alignItems: 'center',
    justifyContent: 'center',
    ...shadows.card,
  },
  body: { padding: spacing.lg, gap: spacing.sm },
  titleRow: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', gap: spacing.md },
  name: { flex: 1 },
  ratingRow: { flexDirection: 'row', alignItems: 'center', gap: 4 },
  desc: { lineHeight: 18 },
  addBtn: { marginTop: spacing.sm, borderRadius: radii.card },
});

export default ProductCard;
