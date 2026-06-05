import React from 'react';
import { Image, ScrollView, StyleSheet, View } from 'react-native';
import { useLocalSearchParams, useRouter } from 'expo-router';
import { SafeAreaView } from 'react-native-safe-area-context';
import { radii, spacing } from '../../../theme';
import { useColors } from '../../../context/ThemeContext';
import { AppText } from '../../../components/AppText';
import { Button } from '../../../components/Button';
import { Icon } from '../../../components/Icon';
import { ScreenHeader } from '../../../components/ScreenHeader';
import { ComingSoon } from '../../../components/ComingSoon';
import { getDeliveryOrder, RIDER_AVATAR } from '../../../data/staff';

import { useOrders } from '../../../context/OrdersContext';

export default function DeliveryOrderDetail() {
  const c = useColors();
  const router = useRouter();
  const { id } = useLocalSearchParams<{ id: string }>();
  const order = getDeliveryOrder(String(id));
  const { markDelivered } = useOrders();

  if (!order) return <ComingSoon title="Order" note="This order could not be found." showBack />;

  const paid = order.payment.toLowerCase().startsWith('paid');

  return (
    <SafeAreaView style={[styles.fill, { backgroundColor: c.bg }]} edges={['bottom']}>
      <ScreenHeader title={`Order #${order.number}`} />
      <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={styles.scroll}>
        <Image source={order.image} style={styles.hero} resizeMode="cover" />

        <View style={styles.titleRow}>
          <AppText variant="sectionTitle" style={{ flex: 1 }}>{order.item}</AppText>
          <View style={[styles.badge, { backgroundColor: order.status === 'in_transit' ? '#FFEDD5' : c.green + '22' }]}>
            <AppText variant="badge" color={order.status === 'in_transit' ? '#C2410C' : c.greenDeep}>
              {order.status === 'in_transit' ? 'In-transit' : 'Ready'}
            </AppText>
          </View>
        </View>

        {/* Payment note */}
        <View style={[styles.payCard, { backgroundColor: paid ? c.green + '18' : c.yellow + '22', borderColor: paid ? c.green : c.yellow }]}>
          <Icon name={paid ? 'material-symbols:check-circle-rounded' : 'mdi:cash'} size={22} color={paid ? c.greenDeep : '#B7791F'} />
          <AppText variant="bodyMd" style={{ flex: 1 }} color={c.textDark}>
            Customer {order.customer} {order.payment}
          </AppText>
        </View>

        {/* Dropoff */}
        <AppText variant="caption" color={c.textMuted} style={styles.label}>DROP-OFF</AppText>
        <View style={[styles.row, { backgroundColor: c.surface, borderColor: c.border }]}>
          <View style={[styles.iconChip, { backgroundColor: c.redSoft }]}>
            <Icon name="material-symbols:location-on-rounded" size={20} color={c.red} />
          </View>
          <View style={{ flex: 1 }}>
            <AppText variant="bodyMd">{order.customer}</AppText>
            <AppText variant="caption" color={c.textMuted}>{order.address}</AppText>
          </View>
          <Icon name="material-symbols:call-rounded" size={20} color={c.textBrown} />
        </View>

        {/* Courier */}
        <AppText variant="caption" color={c.textMuted} style={[styles.label, styles.labelTop]}>COURIER</AppText>
        <View style={[styles.row, { backgroundColor: c.surface, borderColor: c.border }]}>
          <Image source={RIDER_AVATAR} style={styles.courierAvatar} />
          <View style={{ flex: 1 }}>
            <AppText variant="bodyMd">{order.courier}</AppText>
            <View style={styles.ratingRow}>
              <Icon name="material-symbols:star-rounded" size={13} color={c.yellow} />
              <AppText variant="caption" color={c.textMuted}>{order.rating} · Est. {order.eta}</AppText>
            </View>
          </View>
        </View>
      </ScrollView>

      <View style={[styles.footer, { backgroundColor: c.bg, borderTopColor: c.border }]}>
        <Button label="Navigate" variant="outline" icon="material-symbols:location-on-rounded" fullWidth={false} style={{ flex: 1 }} />
        <Button
          label={order.status === 'ready' ? 'Picked Up' : 'Mark Delivered'}
          variant="solid"
          fullWidth={false}
          style={{ flex: 1 }}
          onPress={() => {
            if (order.status !== 'ready') markDelivered(String(id));
            router.back();
          }}
        />
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  fill: { flex: 1 },
  scroll: { padding: spacing.xl, gap: spacing.md },
  hero: { width: '100%', height: 200, borderRadius: radii.feature },
  titleRow: { flexDirection: 'row', alignItems: 'center', gap: spacing.md },
  badge: { paddingHorizontal: spacing.md, paddingVertical: 4, borderRadius: radii.pill },
  payCard: { flexDirection: 'row', alignItems: 'center', gap: spacing.md, borderRadius: radii.card, borderWidth: 1, padding: spacing.lg },
  label: { textTransform: 'uppercase', letterSpacing: 0.5, marginLeft: spacing.xs },
  labelTop: { marginTop: spacing.sm },
  row: { flexDirection: 'row', alignItems: 'center', gap: spacing.md, borderRadius: radii.card, borderWidth: 1, padding: spacing.lg },
  iconChip: { width: 40, height: 40, borderRadius: radii.sm, alignItems: 'center', justifyContent: 'center' },
  courierAvatar: { width: 44, height: 44, borderRadius: radii.pill },
  ratingRow: { flexDirection: 'row', alignItems: 'center', gap: 4 },
  footer: { flexDirection: 'row', gap: spacing.md, padding: spacing.xl, borderTopWidth: StyleSheet.hairlineWidth },
});
