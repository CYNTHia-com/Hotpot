import React, { useEffect, useRef, useState } from 'react';
import { ScrollView, StyleSheet, TouchableOpacity, View } from 'react-native';
import { useLocalSearchParams, useRouter } from 'expo-router';
import { SafeAreaView } from 'react-native-safe-area-context';
import { WebView } from 'react-native-webview';
import * as Location from 'expo-location';
import { fonts, radii, spacing } from '../theme';
import { useColors } from '../context/ThemeContext';
import { useI18n } from '../context/I18nContext';
import { AppText } from '../components/AppText';
import { Button } from '../components/Button';
import { Icon } from '../components/Icon';
import { useOrders, STATUS_FLOW } from '../context/OrdersContext';
import { formatRWF } from '../lib/currency';

export default function Tracking() {
  const c = useColors();
  const { t } = useI18n();
  const router = useRouter();
  const { id } = useLocalSearchParams<{ id: string }>();
  const { getOrder, active } = useOrders();

  const order = (id ? getOrder(String(id)) : undefined) ?? active[0];

  const [coords, setCoords] = useState<{ lat: number; lng: number } | null>(null);
  const [locationError, setLocationError] = useState(false);
  const [riderCoords, setRiderCoords] = useState<{ lat: number; lng: number } | null>(null);
  const watchRef = useRef<Location.LocationSubscription | null>(null);
  const riderIntervalRef = useRef<ReturnType<typeof setInterval> | null>(null);

  const delivered = !!order && order.statusIndex >= STATUS_FLOW.length - 1;
  const riderOnTheWay = !!order && order.statusIndex >= STATUS_FLOW.indexOf('picked_up') && !delivered;

  // Start GPS when rider is on the way
  useEffect(() => {
    if (!riderOnTheWay) return;
    (async () => {
      const { status } = await Location.requestForegroundPermissionsAsync();
      if (status !== 'granted') { setLocationError(true); return; }
      watchRef.current = await Location.watchPositionAsync(
        { accuracy: Location.Accuracy.High, timeInterval: 5000, distanceInterval: 10 },
        (loc) => {
          const customer = { lat: loc.coords.latitude, lng: loc.coords.longitude };
          setCoords(customer);
          setRiderCoords((prev) => prev ?? { lat: customer.lat + 0.01, lng: customer.lng + 0.01 });
        },
      );
    })();
    return () => {
      watchRef.current?.remove();
      if (riderIntervalRef.current) clearInterval(riderIntervalRef.current);
    };
  }, [riderOnTheWay]);

  // Move rider closer to customer every 5s
  useEffect(() => {
    if (!coords || !riderCoords) return;
    riderIntervalRef.current = setInterval(() => {
      setRiderCoords((prev) => {
        if (!prev || !coords) return prev;
        return {
          lat: prev.lat + (coords.lat - prev.lat) * 0.2,
          lng: prev.lng + (coords.lng - prev.lng) * 0.2,
        };
      });
    }, 5000);
    return () => { if (riderIntervalRef.current) clearInterval(riderIntervalRef.current); };
  }, [coords]);

  // Stop everything when delivered
  useEffect(() => {
    if (!delivered) return;
    watchRef.current?.remove();
    if (riderIntervalRef.current) clearInterval(riderIntervalRef.current);
  }, [delivered]);

  const dist = coords && riderCoords
    ? Math.sqrt(Math.pow((riderCoords.lat - coords.lat) * 111, 2) + Math.pow((riderCoords.lng - coords.lng) * 111, 2)).toFixed(1)
    : null;

  const mapHtml = coords && riderCoords ? `
    <!DOCTYPE html><html><head>
    <meta name="viewport" content="width=device-width, initial-scale=1">
    <style>
      *{margin:0;padding:0} html,body,#map{width:100%;height:100%;}
      .pin-rider{
        background:#E53935;color:#fff;padding:5px 10px;border-radius:20px;
        font-size:12px;font-weight:bold;white-space:nowrap;
        box-shadow:0 2px 6px rgba(0,0,0,0.35);border:2px solid #fff;
      }
      .pin-customer{
        background:#1B1C1C;color:#fff;padding:5px 10px;border-radius:20px;
        font-size:12px;font-weight:bold;white-space:nowrap;
        box-shadow:0 2px 6px rgba(0,0,0,0.35);border:2px solid #fff;
      }
    </style>
    <link rel="stylesheet" href="https://unpkg.com/leaflet@1.9.4/dist/leaflet.css"/>
    <script src="https://unpkg.com/leaflet@1.9.4/dist/leaflet.js"></script>
    </head><body>
    <div id="map"></div>
    <script>
      var map = L.map('map',{zoomControl:true,dragging:true,scrollWheelZoom:true})
        .setView([${riderCoords.lat},${riderCoords.lng}],16);
      L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png',{
        attribution:'&copy; OpenStreetMap contributors',maxZoom:19
      }).addTo(map);
      var riderIcon = L.divIcon({
        html:'<div class="pin-rider">&#128731; Delivery Rider</div>',
        className:'',iconAnchor:[0,0]
      });
      var customerIcon = L.divIcon({
        html:'<div class="pin-customer">&#128205; Your Location</div>',
        className:'',iconAnchor:[0,0]
      });
      L.marker([${riderCoords.lat},${riderCoords.lng}],{icon:riderIcon}).addTo(map);
      L.marker([${coords.lat},${coords.lng}],{icon:customerIcon}).addTo(map);
      L.polyline(
        [[${riderCoords.lat},${riderCoords.lng}],[${coords.lat},${coords.lng}]],
        {color:'#E53935',dashArray:'6,10',weight:3,opacity:0.85}
      ).addTo(map);
      map.fitBounds(
        [[${riderCoords.lat},${riderCoords.lng}],[${coords.lat},${coords.lng}]],
        {padding:[60,60],maxZoom:17}
      );
    </script>
    </body></html>
  ` : null;

  const steps = [
    { key: 'confirmed', title: t('order_confirmed'), sub: '' },
    { key: 'preparing', title: t('preparing_food'), sub: t('preparing_food_sub') },
    { key: 'picked_up', title: t('rider_picked_up'), sub: '' },
    { key: 'delivered', title: t('delivered'), sub: '' },
  ];

  // No active order
  if (!order) {
    return (
      <SafeAreaView style={[styles.fill, { backgroundColor: c.bg }]} edges={['top', 'bottom']}>
        <TouchableOpacity onPress={() => router.back()} style={[styles.backBtn, { backgroundColor: c.surface }]} hitSlop={8}>
          <Icon name="material-symbols:chevron-left-rounded" size={24} color={c.textDark} />
        </TouchableOpacity>
        <View style={styles.noOrder}>
          <View style={[styles.noOrderIcon, { backgroundColor: c.redSoft }]}>
            <Icon name="mdi:moped" size={48} color={c.red} />
          </View>
          <AppText variant="sectionTitle">{t('no_orders')}</AppText>
          <AppText variant="body" color={c.textMuted} style={{ textAlign: 'center' }}>
            Place an order first to track your delivery in real time.
          </AppText>
          <Button label={t('browse_menu')} onPress={() => router.replace('/(tabs)/home')} style={{ marginTop: spacing.md }} />
        </View>
      </SafeAreaView>
    );
  }

  return (
    <SafeAreaView style={[styles.fill, { backgroundColor: c.bg }]} edges={['top', 'bottom']}>
      <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={styles.scroll}>

        {/* Delivered card — map stops */}
        {delivered ? (
          <View style={styles.headerRow}>
            <TouchableOpacity onPress={() => router.back()} style={[styles.circleBtn, { backgroundColor: c.surface }]} hitSlop={8}>
              <Icon name="material-symbols:chevron-left-rounded" size={24} color={c.textDark} />
            </TouchableOpacity>
            <View style={[styles.deliveredCard, { backgroundColor: c.green + '18', borderColor: c.green }]}>
              <Icon name="material-symbols:check-circle-rounded" size={32} color={c.green} />
              <View style={{ flex: 1 }}>
                <AppText variant="cardTitle" color={c.greenDeep}>Order Delivered! 🎉</AppText>
                <AppText variant="caption" color={c.textMuted}>Order #{order.id} has arrived.</AppText>
              </View>
            </View>
          </View>

        ) : riderOnTheWay ? (
          /* Live map */
          <View style={styles.mapWrap}>
            {locationError ? (
              <View style={[styles.mapFallback, { backgroundColor: '#e0e0e0' }]}>
                <Icon name="material-symbols:location-off-rounded" size={36} color="#999" />
                <AppText variant="caption" color="#999">Location permission denied</AppText>
              </View>
            ) : !coords ? (
              <View style={[styles.mapFallback, { backgroundColor: '#e0e0e0' }]}>
                <Icon name="material-symbols:location-searching-rounded" size={36} color="#999" />
                <AppText variant="caption" color="#999">Getting your location...</AppText>
              </View>
            ) : (
              <WebView
                source={{ html: mapHtml! }}
                style={styles.map}
                scrollEnabled={false}
                javaScriptEnabled
                scalesPageToFit={false}
              />
            )}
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
                <View style={[styles.badge, { backgroundColor: c.red }]}>
                  <AppText style={styles.badgeText}>{t('on_its_way')}</AppText>
                </View>
                <AppText variant="cardTitle" style={{ marginTop: 4 }}>
                  {dist ? `Rider is ${dist} km away` : 'Arriving in ~15 min'}
                </AppText>
                <AppText variant="caption" color={c.textMuted}>Order #{order.id}</AppText>
              </View>
            </View>
          </View>

        ) : (
          /* Waiting (confirmed / preparing) */
          <View style={styles.headerRow}>
            <TouchableOpacity onPress={() => router.back()} style={[styles.circleBtn, { backgroundColor: c.surface }]} hitSlop={8}>
              <Icon name="material-symbols:chevron-left-rounded" size={24} color={c.textDark} />
            </TouchableOpacity>
            <View style={[styles.badge, { backgroundColor: c.red }]}>
              <AppText style={styles.badgeText}>{t('order_confirmed')}</AppText>
            </View>
          </View>
        )}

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
  backBtn: { width: 40, height: 40, borderRadius: radii.pill, alignItems: 'center', justifyContent: 'center', margin: spacing.xl },
  headerRow: { flexDirection: 'row', alignItems: 'center', gap: spacing.md, paddingHorizontal: spacing.xl, paddingTop: spacing.sm, paddingBottom: spacing.md },
  deliveredCard: { flex: 1, flexDirection: 'row', alignItems: 'center', gap: spacing.md, borderRadius: radii.card, borderWidth: 1, padding: spacing.md },
  mapWrap: { position: 'relative' },
  map: { width: '100%', height: 320 },
  mapFallback: { width: '100%', height: 320, alignItems: 'center', justifyContent: 'center', gap: spacing.sm },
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
  noOrder: { flex: 1, alignItems: 'center', justifyContent: 'center', gap: spacing.md, padding: spacing.xxl },
  noOrderIcon: { width: 96, height: 96, borderRadius: radii.pill, alignItems: 'center', justifyContent: 'center', marginBottom: spacing.sm },
  body: { padding: spacing.xl, paddingTop: spacing.xxxl },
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
