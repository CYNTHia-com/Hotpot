import React from 'react';
import { Image, ScrollView, StyleSheet, TouchableOpacity, View } from 'react-native';
import { useLocalSearchParams, useRouter } from 'expo-router';
import { SafeAreaView } from 'react-native-safe-area-context';
import { fonts, radii, spacing } from '../theme';
import { useColors } from '../context/ThemeContext';
import { useI18n } from '../context/I18nContext';
import { AppText } from '../components/AppText';
import { Button } from '../components/Button';
import { Icon } from '../components/Icon';
import { ComingSoon } from '../components/ComingSoon';
import { useOrders, STATUS_FLOW } from '../context/OrdersContext';
import { formatRWF } from '../lib/currency';

const MAP = require('../assets/hotpot/customer/track-map-1bb9d183.png');

export default function Tracking() {
  const c = useColors();
  const { t } = useI18n();
  const router = useRouter();
  const { id } = useLocalSearchParams<{ id: string }>();
  const { getOrder, active } = useOrders();

  const order = (id ? getOrder(String(id)) : undefined) ?? active[0];
  if (!order) return <ComingSoon title={t('order_tracking')} note={t('no_orders')} showBack />;

  const steps = [
    { key: 'confirmed', title: t('order_confirmed'), sub: '' },
    { key: 'preparing', title: t('preparing_food'), sub: t('preparing_food_sub') },
    { key: 'picked_up', title: t('rider_picked_up'), sub: '' },
    { key: 'delivered', title: t('delivered'), sub: '' },
  ];
  const delivered = order.statusIndex >= STATUS_FLOW.length - 1;

  return (
    <SafeAreaView style={[styles.fill, { backgroundColor: c.bg }]} edges={['top', 'bottom']}>
      <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={styles.scroll}>
        {/* Map with floating ETA + back */}
        <View style={styles.mapWrap}>
          <Image source={MAP} style={styles.map} resizeMode="cover" />
          <SafeAreaView edges={['top']} style={styles.mapTop}>
            <TouchableOpacity onPress={() => router.back()} style={[styles.circleBtn, { backgroundColor: c.surface }]} hitSlop={8}>
              <Icon name="material-symbols:chevron-left-rounded" size={24} color={c.textDark} />
            </TouchableOpacity>
          </SafeAreaView>

          <View style={[styles.etaCard, { backgroundColor: c.surface, borderColor: c.border }]}>
            <View style={[styles.etaIcon, { backgroundColor: c.redSoft }]}>
              <Icon name="mdi:moped" size={24} color={c.red} />
            </View>
            <View style={{ flex: 1 }}>
              <View style={[styles.badge, { backgroundColor: delivered ? c.green : c.red }]}>
                <AppText style={styles.badgeText}>{delivered ? t('delivered') : t('on_its_way')}</AppText>
              </View>
              <AppText variant="cardTitle" style={{ marginTop: 4 }}>
                {delivered ? 'Order delivered' : 'Arriving in ~15 min'}
              </AppText>
              <AppText variant="caption" color={c.textMuted}>Order #{order.id}</AppText>
            </View>
          </View>
        </View>

        {/* Progress timeline */}
        <View style={styles.body}>
          <AppText variant="sectionTitle" style={{ marginBottom: spacing.md }}>{t('order_progress')}</AppText>
          <View style={[styles.timeline, { borderColor: c.border }]}>
            {steps.map((s, i) => {
              const done = i < order.statusIndex;
              const activeStep = i === order.statusIndex;
              const dotColor = done || activeStep ? c.red : c.border;
              return (
                <View key={s.key} style={styles.step}>
                  <View style={styles.rail}>
                    <View style={[styles.dot, { backgroundColor: dotColor, borderColor: activeStep ? c.red : 'transparent' }]}>
                      {done ? <Icon name="material-symbols:check-rounded" size={12} color={c.onBrand} /> : null}
                    </View>
                    {i < steps.length - 1 ? <View style={[styles.line, { backgroundColor: done ? c.red : c.border }]} /> : null}
                  </View>
                  <View style={styles.stepBody}>
                    <AppText variant="cardTitle" color={done || activeStep ? c.textDark : c.textMuted}>{s.title}</AppText>
                    {s.sub && activeStep ? <AppText variant="caption" color={c.textMuted}>{s.sub}</AppText> : null}
                  </View>
                </View>
              );
            })}
          </View>

          {/* Order summary */}
          <AppText variant="sectionTitle" style={{ marginTop: spacing.xl, marginBottom: spacing.md }}>{t('order_summary')}</AppText>
          <View style={[styles.summary, { backgroundColor: c.surface, borderColor: c.border }]}>
            {order.items.map((it) => (
              <View key={it.id} style={styles.sumRow}>
                <AppText variant="body" color={c.textMuted}>{it.qty}x {it.name}</AppText>
                <AppText variant="bodyMd">{formatRWF(it.price * it.qty)}</AppText>
              </View>
            ))}
            <View style={[styles.divider, { backgroundColor: c.border }]} />
            <View style={styles.sumRow}>
              <AppText variant="cardTitle">{t('total')}</AppText>
              <AppText style={{ fontFamily: fonts.extrabold, fontSize: 18 }} color={c.red}>{formatRWF(order.total)}</AppText>
            </View>
          </View>
        </View>
      </ScrollView>

      <View style={[styles.footer, { backgroundColor: c.bg, borderTopColor: c.border }]}>
        <Button label={t('nav_home')} variant="outline" onPress={() => router.replace('/(tabs)/home')} />
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  fill: { flex: 1 },
  scroll: { paddingBottom: spacing.lg },
  mapWrap: { position: 'relative' },
  map: { width: '100%', height: 300 },
  mapTop: { position: 'absolute', top: 0, left: spacing.xl },
  circleBtn: { width: 40, height: 40, borderRadius: radii.pill, alignItems: 'center', justifyContent: 'center', marginTop: spacing.sm },
  etaCard: {
    position: 'absolute',
    left: spacing.xl,
    right: spacing.xl,
    bottom: -28,
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.md,
    borderRadius: radii.cardLg,
    borderWidth: 1,
    padding: spacing.lg,
  },
  etaIcon: { width: 48, height: 48, borderRadius: radii.pill, alignItems: 'center', justifyContent: 'center' },
  badge: { alignSelf: 'flex-start', paddingHorizontal: spacing.sm, paddingVertical: 3, borderRadius: radii.pill },
  badgeText: { fontFamily: fonts.bold, fontSize: 10, color: '#FFFFFF', letterSpacing: 0.5 },
  body: { padding: spacing.xl, paddingTop: spacing.xxxl + spacing.sm },
  timeline: { borderWidth: 1, borderRadius: radii.card, padding: spacing.lg },
  step: { flexDirection: 'row', gap: spacing.md },
  rail: { alignItems: 'center', width: 24 },
  dot: { width: 24, height: 24, borderRadius: 12, borderWidth: 2, alignItems: 'center', justifyContent: 'center' },
  line: { width: 2, flex: 1, minHeight: 28, marginVertical: 2 },
  stepBody: { flex: 1, paddingBottom: spacing.lg },
  summary: { borderWidth: 1, borderRadius: radii.card, padding: spacing.lg, gap: spacing.sm },
  sumRow: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' },
  divider: { height: 1, marginVertical: spacing.xs },
  footer: { padding: spacing.xl, borderTopWidth: StyleSheet.hairlineWidth },
});
