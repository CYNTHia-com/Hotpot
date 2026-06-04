import React, { useState } from 'react';
import { Image, ImageBackground, ScrollView, StyleSheet, TouchableOpacity, View } from 'react-native';
import { useRouter } from 'expo-router';
import { SafeAreaView } from 'react-native-safe-area-context';
import { fonts, radii, shadows, spacing } from '../../theme';
import { useColors } from '../../context/ThemeContext';
import { AppText } from '../../components/AppText';
import { Icon } from '../../components/Icon';
import { Wordmark } from '../../components/Wordmark';
import { DELIVERY_MAP, DELIVERY_ORDERS, RIDER_AVATAR, type DeliveryOrder } from '../../data/staff';

export default function DeliveryMap() {
  const c = useColors();
  const router = useRouter();
  const [online, setOnline] = useState(true);
  const [view, setView] = useState<'map' | 'coverage'>('map');

  return (
    <SafeAreaView style={[styles.fill, { backgroundColor: c.bg }]} edges={['top']}>
      {/* Header */}
      <View style={styles.header}>
        <TouchableOpacity onPress={() => router.push('/delivery/profile')}>
          <Image source={RIDER_AVATAR} style={styles.avatar} />
        </TouchableOpacity>
        <Wordmark variant="gusto" />
        <TouchableOpacity style={[styles.iconBtn, { backgroundColor: c.surface, borderColor: c.border }]}>
          <Icon name="material-symbols:notifications-outline-rounded" size={22} color={c.textDark} />
        </TouchableOpacity>
      </View>

      {/* Online toggle */}
      <TouchableOpacity
        activeOpacity={0.85}
        onPress={() => setOnline((o) => !o)}
        style={[styles.onlineBar, { backgroundColor: online ? c.green : c.card, borderColor: online ? c.green : c.border }]}
      >
        <View style={[styles.onlineDot, { backgroundColor: online ? '#FFFFFF' : c.textMuted }]} />
        <AppText variant="cardTitle" color={online ? '#FFFFFF' : c.textMuted} style={{ flex: 1 }}>
          {online ? "You're Online" : "You're Offline"}
        </AppText>
        <View style={[styles.onlineSwitch, { backgroundColor: online ? 'rgba(255,255,255,0.3)' : c.border, alignItems: online ? 'flex-end' : 'flex-start' }]}>
          <View style={styles.onlineKnob} />
        </View>
      </TouchableOpacity>

      {/* Map */}
      <View style={styles.mapWrap}>
        <ImageBackground source={DELIVERY_MAP} style={styles.map} imageStyle={styles.mapImg} resizeMode="cover">
          {/* Segmented control */}
          <View style={[styles.segment, { backgroundColor: c.surface }]}>
            {(['map', 'coverage'] as const).map((v) => {
              const on = view === v;
              return (
                <TouchableOpacity key={v} onPress={() => setView(v)} style={[styles.segItem, on && { backgroundColor: c.textBrown }]} activeOpacity={0.85}>
                  <AppText variant="caption" color={on ? '#FFFFFF' : c.textMuted}>{v === 'map' ? 'Delivery Map' : 'Store Coverage'}</AppText>
                </TouchableOpacity>
              );
            })}
          </View>

          {/* Coverage radius overlay */}
          {view === 'coverage' ? <View style={[styles.coverage, { borderColor: c.orange, backgroundColor: c.orange + '22' }]} /> : null}

          {/* Store marker */}
          <View style={[styles.storeMarker, { backgroundColor: c.red }]}>
            <Icon name="mdi:silverware-fork-knife" size={16} color="#FFFFFF" />
          </View>

          {/* Courier chip */}
          <View style={[styles.courierChip, shadows.card, { backgroundColor: c.surface }]}>
            <View style={[styles.courierDot, { backgroundColor: c.green }]} />
            <AppText variant="caption" style={{ fontFamily: fonts.semibold }}>Marcus — 5 MINS AWAY</AppText>
          </View>
        </ImageBackground>
      </View>

      {/* Order cards */}
      <AppText variant="cardTitle" style={styles.assignedLabel}>Assigned Orders</AppText>
      <ScrollView
        horizontal
        showsHorizontalScrollIndicator={false}
        contentContainerStyle={styles.cards}
        decelerationRate="fast"
        snapToInterval={300 + spacing.md}
      >
        {DELIVERY_ORDERS.map((o) => (
          <OrderCard key={o.id} order={o} onPress={() => router.push(`/delivery/order/${o.id}`)} />
        ))}
      </ScrollView>
    </SafeAreaView>
  );
}

function OrderCard({ order, onPress }: { order: DeliveryOrder; onPress: () => void }) {
  const c = useColors();
  const statusColor = order.status === 'in_transit' ? '#C2410C' : order.status === 'ready' ? c.greenDeep : c.textMuted;
  const statusBg = order.status === 'in_transit' ? '#FFEDD5' : order.status === 'ready' ? c.green + '22' : c.card;
  const statusLabel = order.status === 'in_transit' ? 'In-transit' : order.status === 'ready' ? 'Ready' : 'Delivered';

  return (
    <TouchableOpacity activeOpacity={0.9} onPress={onPress} style={[styles.card, shadows.card, { backgroundColor: c.surface, borderColor: c.border }]}>
      <View style={styles.cardTop}>
        <View>
          <AppText variant="cardTitle">Order #{order.number}</AppText>
          <AppText variant="caption" color={c.textMuted}>{order.item}</AppText>
        </View>
        <View style={[styles.statusBadge, { backgroundColor: statusBg }]}>
          <AppText variant="badge" color={statusColor}>{statusLabel}</AppText>
        </View>
      </View>
      <View style={[styles.divider, { backgroundColor: c.border }]} />
      <View style={styles.courierRow}>
        <Image source={RIDER_AVATAR} style={styles.courierAvatar} />
        <View style={{ flex: 1 }}>
          <AppText variant="bodyMd" numberOfLines={1}>{order.courier}</AppText>
          <View style={styles.ratingRow}>
            <AppText variant="caption" color={c.textMuted}>Courier</AppText>
            <Icon name="material-symbols:star-rounded" size={12} color={c.yellow} />
            <AppText variant="caption" color={c.textMuted}>{order.rating}</AppText>
          </View>
        </View>
        <TouchableOpacity style={[styles.callBtn, { backgroundColor: c.yellow }]}>
          <Icon name="material-symbols:call-rounded" size={18} color="#1B1C1C" />
        </TouchableOpacity>
      </View>
      <View style={styles.etaRow}>
        <Icon name="material-symbols:schedule-rounded" size={15} color={c.textMuted} />
        <AppText variant="caption" color={c.textMuted}>Est. arrival: {order.eta}</AppText>
      </View>
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  fill: { flex: 1 },
  header: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', paddingHorizontal: spacing.xl, paddingTop: spacing.sm, paddingBottom: spacing.md },
  avatar: { width: 42, height: 42, borderRadius: radii.pill },
  iconBtn: { width: 42, height: 42, borderRadius: radii.pill, borderWidth: 1, alignItems: 'center', justifyContent: 'center' },
  onlineBar: { flexDirection: 'row', alignItems: 'center', gap: spacing.sm, marginHorizontal: spacing.xl, padding: spacing.md, borderRadius: radii.pill, borderWidth: 1 },
  onlineDot: { width: 10, height: 10, borderRadius: 5, marginLeft: spacing.xs },
  onlineSwitch: { width: 44, height: 26, borderRadius: 13, padding: 3, justifyContent: 'center' },
  onlineKnob: { width: 20, height: 20, borderRadius: 10, backgroundColor: '#FFFFFF' },
  mapWrap: { flex: 1, margin: spacing.xl, borderRadius: radii.feature, overflow: 'hidden' },
  map: { flex: 1 },
  mapImg: { borderRadius: radii.feature },
  segment: { flexDirection: 'row', margin: spacing.md, borderRadius: radii.pill, padding: 4, gap: 4, alignSelf: 'flex-start' },
  segItem: { paddingHorizontal: spacing.md, paddingVertical: spacing.sm, borderRadius: radii.pill },
  coverage: { position: 'absolute', alignSelf: 'center', top: '28%', width: 220, height: 220, borderRadius: 110, borderWidth: 2 },
  storeMarker: { position: 'absolute', top: '40%', left: '46%', width: 34, height: 34, borderRadius: radii.pill, alignItems: 'center', justifyContent: 'center', borderWidth: 2, borderColor: '#FFFFFF' },
  courierChip: { position: 'absolute', bottom: spacing.lg, alignSelf: 'center', flexDirection: 'row', alignItems: 'center', gap: 6, paddingHorizontal: spacing.md, paddingVertical: spacing.sm, borderRadius: radii.pill },
  courierDot: { width: 8, height: 8, borderRadius: 4 },
  assignedLabel: { paddingHorizontal: spacing.xl, marginBottom: spacing.sm },
  cards: { paddingHorizontal: spacing.xl, gap: spacing.md, paddingBottom: spacing.lg },
  card: { width: 300, borderRadius: radii.cardLg, borderWidth: 1, padding: spacing.lg, gap: spacing.sm },
  cardTop: { flexDirection: 'row', alignItems: 'flex-start', justifyContent: 'space-between' },
  statusBadge: { paddingHorizontal: spacing.md, paddingVertical: 4, borderRadius: radii.pill },
  divider: { height: 1 },
  courierRow: { flexDirection: 'row', alignItems: 'center', gap: spacing.md },
  courierAvatar: { width: 40, height: 40, borderRadius: radii.pill },
  ratingRow: { flexDirection: 'row', alignItems: 'center', gap: 3 },
  callBtn: { width: 40, height: 40, borderRadius: radii.pill, alignItems: 'center', justifyContent: 'center' },
  etaRow: { flexDirection: 'row', alignItems: 'center', gap: 6 },
});
