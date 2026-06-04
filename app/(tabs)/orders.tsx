import React, { useState } from 'react';
import { ScrollView, StyleSheet, TouchableOpacity, View } from 'react-native';
import { useRouter } from 'expo-router';
import { SafeAreaView } from 'react-native-safe-area-context';
import { fonts, radii, spacing } from '../../theme';
import { useColors } from '../../context/ThemeContext';
import { useI18n } from '../../context/I18nContext';
import { AppText } from '../../components/AppText';
import { Button } from '../../components/Button';
import { Icon } from '../../components/Icon';
import { useOrders, STATUS_FLOW, type Order } from '../../context/OrdersContext';
import { useCart } from '../../context/CartContext';
import { getItem } from '../../data/menu';
import { formatRWF } from '../../lib/currency';

const STATUS_LABEL: Record<string, string> = {
  confirmed: 'Confirmed',
  preparing: 'Preparing',
  picked_up: 'On the way',
  delivered: 'Delivered',
};

export default function OrdersScreen() {
  const c = useColors();
  const { t } = useI18n();
  const router = useRouter();
  const { active, past } = useOrders();
  const { add } = useCart();
  const [tab, setTab] = useState<'active' | 'past'>('active');

  const data = tab === 'active' ? active : past;

  const reorder = (order: Order) => {
    order.items.forEach((it) => {
      const menuItem = getItem(it.id);
      if (menuItem) add(menuItem, it.qty);
    });
    router.push('/(tabs)/cart');
  };

  return (
    <SafeAreaView style={[styles.fill, { backgroundColor: c.bg }]} edges={['top']}>
      <View style={styles.headerRow}><AppText variant="screenTitle">{t('orders')}</AppText></View>

      <View style={styles.tabs}>
        {(['active', 'past'] as const).map((key) => {
          const on = tab === key;
          return (
            <TouchableOpacity
              key={key}
              onPress={() => setTab(key)}
              style={[styles.tab, { backgroundColor: on ? c.red : c.card }]}
              activeOpacity={0.85}
            >
              <AppText variant="bodyMd" color={on ? c.onBrand : c.textMuted}>
                {key === 'active' ? t('active_orders') : t('past_orders')}
              </AppText>
            </TouchableOpacity>
          );
        })}
      </View>

      <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={styles.scroll}>
        {data.length === 0 ? (
          <View style={styles.empty}>
            <View style={[styles.emptyBadge, { backgroundColor: c.redSoft }]}>
              <Icon name="mdi:receipt-text-outline" size={40} color={c.red} />
            </View>
            <AppText variant="cardTitle">{t('no_orders')}</AppText>
            <Button label={t('browse_menu')} fullWidth={false} onPress={() => router.push('/(tabs)/home')} />
          </View>
        ) : (
          data.map((order) => {
            const status = STATUS_FLOW[order.statusIndex];
            const isDelivered = status === 'delivered';
            const itemsLabel = order.items.map((i) => `${i.qty}x ${i.name}`).join(', ');
            return (
              <View key={order.id} style={[styles.card, { backgroundColor: c.surface, borderColor: c.border }]}>
                <View style={styles.cardTop}>
                  <View>
                    <AppText variant="cardTitle">#{order.id}</AppText>
                    <AppText variant="caption" color={c.textMuted}>{order.placedLabel}</AppText>
                  </View>
                  <View style={[styles.statusBadge, { backgroundColor: isDelivered ? c.green : c.redSoft }]}>
                    <AppText variant="badge" color={isDelivered ? c.white : c.red}>{STATUS_LABEL[status]}</AppText>
                  </View>
                </View>
                <AppText variant="caption" color={c.textMuted} numberOfLines={2} style={styles.items}>{itemsLabel}</AppText>
                <View style={[styles.divider, { backgroundColor: c.border }]} />
                <View style={styles.cardBottom}>
                  <AppText variant="price" color={c.red}>{formatRWF(order.total)}</AppText>
                  {isDelivered ? (
                    <Button label={t('reorder')} variant="outline" fullWidth={false} icon="material-symbols:add-rounded" onPress={() => reorder(order)} />
                  ) : (
                    <Button label={t('track_order')} fullWidth={false} icon="mdi:moped" onPress={() => router.push(`/tracking?id=${order.id}`)} />
                  )}
                </View>
              </View>
            );
          })
        )}
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  fill: { flex: 1 },
  headerRow: { paddingHorizontal: spacing.xl, paddingTop: spacing.sm, paddingBottom: spacing.md },
  tabs: { flexDirection: 'row', gap: spacing.sm, paddingHorizontal: spacing.xl, marginBottom: spacing.md },
  tab: { flex: 1, alignItems: 'center', paddingVertical: spacing.md, borderRadius: radii.pill },
  scroll: { paddingHorizontal: spacing.xl, paddingBottom: spacing.xl, gap: spacing.md },
  card: { borderRadius: radii.card, borderWidth: 1, padding: spacing.lg, gap: spacing.sm },
  cardTop: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'flex-start' },
  statusBadge: { paddingHorizontal: spacing.md, paddingVertical: 5, borderRadius: radii.pill },
  items: { lineHeight: 18 },
  divider: { height: 1, marginVertical: spacing.xs },
  cardBottom: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between' },
  empty: { alignItems: 'center', justifyContent: 'center', gap: spacing.md, paddingTop: spacing.xxxl * 2 },
  emptyBadge: { width: 96, height: 96, borderRadius: radii.pill, alignItems: 'center', justifyContent: 'center' },
});
