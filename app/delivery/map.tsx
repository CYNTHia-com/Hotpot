import React, { useEffect, useRef, useState } from 'react';
import { Image, ScrollView, StyleSheet, TouchableOpacity, View } from 'react-native';
import { useRouter } from 'expo-router';
import { SafeAreaView } from 'react-native-safe-area-context';
import { WebView } from 'react-native-webview';
import * as Location from 'expo-location';
import { fonts, radii, shadows, spacing } from '../../theme';
import { useColors } from '../../context/ThemeContext';
import { AppText } from '../../components/AppText';
import { Icon } from '../../components/Icon';
import { Wordmark } from '../../components/Wordmark';
import { DELIVERY_ORDERS, RIDER_AVATAR, type DeliveryOrder } from '../../data/staff';

export default function DeliveryMap() {
  const c = useColors();
  const router = useRouter();
  const [online, setOnline] = useState(true);
  const [riderCoords, setRiderCoords] = useState<{ lat: number; lng: number } | null>(null);
  const [locationError, setLocationError] = useState(false);
  const watchRef = useRef<Location.LocationSubscription | null>(null);

  // Simulated customer location (slightly ahead of rider)
  const customerCoords = riderCoords
    ? { lat: riderCoords.lat + 0.008, lng: riderCoords.lng + 0.006 }
    : null;

  useEffect(() => {
    (async () => {
      const { status } = await Location.requestForegroundPermissionsAsync();
      if (status !== 'granted') { setLocationError(true); return; }
      watchRef.current = await Location.watchPositionAsync(
        { accuracy: Location.Accuracy.High, timeInterval: 4000, distanceInterval: 5 },
        (loc) => setRiderCoords({ lat: loc.coords.latitude, lng: loc.coords.longitude }),
      );
    })();
    return () => { watchRef.current?.remove(); };
  }, []);

  const mapHtml = riderCoords && customerCoords ? `
    <!DOCTYPE html><html><head>
    <meta name="viewport" content="width=device-width, initial-scale=1">
    <style>*{margin:0;padding:0} html,body,#map{width:100%;height:100%;}</style>
    <link rel="stylesheet" href="https://unpkg.com/leaflet@1.9.4/dist/leaflet.css"/>
    <script src="https://unpkg.com/leaflet@1.9.4/dist/leaflet.js"></script>
    </head><body>
    <div id="map"></div>
    <script>
      var map = L.map('map', { zoomControl: true }).setView([${riderCoords.lat}, ${riderCoords.lng}], 15);
      L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png',{ attribution:'&copy; OpenStreetMap' }).addTo(map);
      var riderIcon = L.divIcon({ html:'<div style="font-size:30px;filter:drop-shadow(0 2px 4px rgba(0,0,0,0.4))">\uD83D\uDEDB</div>', className:'', iconAnchor:[15,15] });
      var customerIcon = L.divIcon({ html:'<div style="font-size:30px;filter:drop-shadow(0 2px 4px rgba(0,0,0,0.4))">\uD83D\uDCCD</div>', className:'', iconAnchor:[15,30] });
      L.marker([${riderCoords.lat}, ${riderCoords.lng}], { icon: riderIcon }).addTo(map).bindPopup('<b>You (Rider)</b>').openPopup();
      L.marker([${customerCoords.lat}, ${customerCoords.lng}], { icon: customerIcon }).addTo(map).bindPopup('<b>Customer Location</b>');
      L.polyline([[${riderCoords.lat},${riderCoords.lng}],[${customerCoords.lat},${customerCoords.lng}]],
        { color:'#E53935', dashArray:'8,10', weight:4 }).addTo(map);
      map.fitBounds([[${riderCoords.lat},${riderCoords.lng}],[${customerCoords.lat},${customerCoords.lng}]], { padding:[40,40] });
    </script>
    </body></html>
  ` : null;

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

      {/* Live Map */}
      <View style={styles.mapWrap}>
        {locationError ? (
          <View style={[styles.mapFallback, { backgroundColor: c.card }]}>
            <Icon name="material-symbols:location-off-rounded" size={36} color={c.textMuted} />
            <AppText variant="caption" color={c.textMuted}>Location permission denied</AppText>
          </View>
        ) : !riderCoords ? (
          <View style={[styles.mapFallback, { backgroundColor: c.card }]}>
            <Icon name="material-symbols:location-searching-rounded" size={36} color={c.red} />
            <AppText variant="caption" color={c.textMuted}>Getting your location...</AppText>
          </View>
        ) : (
          <WebView source={{ html: mapHtml! }} style={styles.map} scrollEnabled={false} javaScriptEnabled />
        )}
        {/* Courier chip overlay */}
        {riderCoords ? (
          <View style={[styles.courierChip, shadows.card, { backgroundColor: c.surface }]}>
            <View style={[styles.courierDot, { backgroundColor: c.green }]} />
            <AppText variant="caption" style={{ fontFamily: fonts.semibold }}>You — Live tracking ON</AppText>
          </View>
        ) : null}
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
  mapFallback: { flex: 1, alignItems: 'center', justifyContent: 'center', gap: spacing.sm, borderRadius: radii.feature },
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
