import React from 'react';
import { StyleSheet, TouchableOpacity, View } from 'react-native';
import { fonts, radii, shadows, spacing } from '../theme';
import { AppText } from './AppText';
import { Icon } from './Icon';
import { useCart } from '../context/CartContext';
import { useI18n } from '../context/I18nContext';
import { formatRWF } from '../lib/currency';

export interface ViewBasketBarProps {
  onPress?: () => void;
  bottom?: number;
}

// The basket pill is intentionally dark in BOTH themes (spec: dark pill).
const PILL_BG = '#1B1C1C';

/** Floating dark pill shown above the bottom nav when the cart has items (spec C2). */
export function ViewBasketBar({ onPress, bottom = spacing.md }: ViewBasketBarProps) {
  const { count, subtotal } = useCart();
  const { t } = useI18n();
  if (count === 0) return null;

  return (
    <View style={[styles.wrap, { bottom }]} pointerEvents="box-none">
      <TouchableOpacity activeOpacity={0.9} onPress={onPress} style={[styles.bar, shadows.card]}>
        <View style={styles.left}>
          <Icon name="material-symbols:shopping-cart-rounded" size={20} color="#FFFFFF" />
          <AppText style={styles.label}>{t('view_basket')}</AppText>
        </View>
        <AppText style={styles.count}>
          {count} {count === 1 ? t('item') : t('items')}
        </AppText>
        <AppText style={styles.price}>{formatRWF(subtotal)}</AppText>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  wrap: { position: 'absolute', left: spacing.xl, right: spacing.xl },
  bar: {
    backgroundColor: PILL_BG,
    borderRadius: radii.card,
    height: 56,
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: spacing.lg,
    gap: spacing.md,
  },
  left: { flexDirection: 'row', alignItems: 'center', gap: spacing.sm, flex: 1 },
  label: { fontFamily: fonts.bold, fontSize: 15, color: '#FFFFFF' },
  count: { fontFamily: fonts.medium, fontSize: 13, color: 'rgba(255,255,255,0.7)' },
  price: { fontFamily: fonts.bold, fontSize: 15, color: '#FFFFFF' },
});

export default ViewBasketBar;
