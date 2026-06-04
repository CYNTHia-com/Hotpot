import React, { useState } from 'react';
import { Image, ScrollView, StyleSheet, TouchableOpacity, View } from 'react-native';
import { useLocalSearchParams, useRouter } from 'expo-router';
import { SafeAreaView } from 'react-native-safe-area-context';
import { fonts, radii, spacing } from '../../theme';
import { useColors } from '../../context/ThemeContext';
import { useI18n } from '../../context/I18nContext';
import { AppText } from '../../components/AppText';
import { Button } from '../../components/Button';
import { Icon } from '../../components/Icon';
import { QtyStepper } from '../../components/QtyStepper';
import { ComingSoon } from '../../components/ComingSoon';
import { getItem } from '../../data/menu';
import { formatRWF } from '../../lib/currency';
import { useGuardedCart } from '../../lib/useGuardedCart';
import { useFavorites } from '../../context/FavoritesContext';

export default function ProductDetail() {
  const c = useColors();
  const { t } = useI18n();
  const router = useRouter();
  const { id } = useLocalSearchParams<{ id: string }>();
  const item = getItem(String(id));
  const { guardedAdd } = useGuardedCart();
  const { isFavorite, toggle } = useFavorites();
  const [qty, setQty] = useState(1);

  if (!item) return <ComingSoon title="Product" note="This item could not be found." showBack />;
  const fav = isFavorite(item.id);

  const addToBasket = () => {
    if (guardedAdd(item, qty)) router.push('/(tabs)/cart');
  };

  return (
    <SafeAreaView style={[styles.fill, { backgroundColor: c.bg }]} edges={['top', 'bottom']}>
      <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={styles.scroll}>
        <View style={styles.hero}>
          <Image source={item.image} style={styles.heroImg} resizeMode="cover" />
          <View style={styles.heroBar}>
            <TouchableOpacity onPress={() => router.back()} style={[styles.circleBtn, { backgroundColor: c.surface }]} hitSlop={8}>
              <Icon name="material-symbols:chevron-left-rounded" size={24} color={c.textDark} />
            </TouchableOpacity>
            <TouchableOpacity onPress={() => toggle(item.id)} style={[styles.circleBtn, { backgroundColor: c.surface }]} hitSlop={8}>
              <Icon name={fav ? 'material-symbols:favorite-rounded' : 'material-symbols:favorite-outline-rounded'} size={20} color={c.red} />
            </TouchableOpacity>
          </View>
        </View>

        <View style={styles.body}>
          <View style={styles.titleRow}>
            <AppText variant="screenTitle" style={{ flex: 1 }}>{item.name}</AppText>
            <AppText variant="screenTitle" color={c.red}>{formatRWF(item.price)}</AppText>
          </View>

          <View style={styles.metaRow}>
            <View style={[styles.metaChip, { backgroundColor: c.card }]}>
              <Icon name="material-symbols:star-rounded" size={15} color={c.yellow} />
              <AppText variant="caption" color={c.textDark}>{item.rating.toFixed(1)} ({item.ratingCount})</AppText>
            </View>
            <View style={[styles.metaChip, { backgroundColor: c.card }]}>
              <Icon name="material-symbols:schedule-rounded" size={15} color={c.textBrown} />
              <AppText variant="caption" color={c.textDark}>{item.prepTime}</AppText>
            </View>
            <View style={[styles.metaChip, { backgroundColor: c.card }]}>
              <Icon name="mdi:bike-fast" size={15} color={c.textBrown} />
              <AppText variant="caption" color={c.textDark}>{item.deliveryFee}</AppText>
            </View>
          </View>

          <AppText variant="sectionTitle" style={styles.sectionTitle}>{t('description')}</AppText>
          <AppText variant="body" color={c.textMuted} style={styles.desc}>{item.description}</AppText>

          <View style={styles.qtyRow}>
            <AppText variant="cardTitle">{t('quantity')}</AppText>
            <QtyStepper value={qty} onChange={setQty} />
          </View>
        </View>
      </ScrollView>

      <View style={[styles.footer, { backgroundColor: c.bg, borderTopColor: c.border }]}>
        <Button
          label={`${t('add_to_basket')} · ${formatRWF(item.price * qty)}`}
          icon="material-symbols:shopping-cart-rounded"
          onPress={addToBasket}
        />
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  fill: { flex: 1 },
  scroll: { paddingBottom: spacing.xl },
  hero: { position: 'relative' },
  heroImg: { width: '100%', height: 320 },
  heroBar: {
    position: 'absolute',
    top: spacing.md,
    left: spacing.xl,
    right: spacing.xl,
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  circleBtn: { width: 40, height: 40, borderRadius: radii.pill, alignItems: 'center', justifyContent: 'center' },
  body: { padding: spacing.xl, gap: spacing.md },
  titleRow: { flexDirection: 'row', alignItems: 'flex-start', gap: spacing.md },
  metaRow: { flexDirection: 'row', gap: spacing.sm, flexWrap: 'wrap' },
  metaChip: { flexDirection: 'row', alignItems: 'center', gap: 5, paddingHorizontal: spacing.md, paddingVertical: 6, borderRadius: radii.pill },
  sectionTitle: { marginTop: spacing.sm },
  desc: { lineHeight: 22 },
  qtyRow: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', marginTop: spacing.md },
  footer: { padding: spacing.xl, borderTopWidth: StyleSheet.hairlineWidth },
});
