import React, { useEffect, useRef, useState } from 'react';
import { Image, Modal, ScrollView, StyleSheet, TouchableOpacity, View, useWindowDimensions } from 'react-native';
import { useRouter } from 'expo-router';
import { SafeAreaView } from 'react-native-safe-area-context';
import { WebView } from 'react-native-webview';
import * as Location from 'expo-location';
import { fonts, radii, spacing } from '../theme';
import { useColors } from '../context/ThemeContext';
import { AppText } from '../components/AppText';
import { Button } from '../components/Button';
import { Icon } from '../components/Icon';
import { useLocation } from '../context/LocationContext';

const ILLUSTRATION = require('../assets/hotpot/customer/welcome-scooter.png');

const SUGGESTIONS = [
  { label: 'Didi Market, Kigali',       area: 'Kicukiro' },
  { label: 'Kabeza, Kigali',            area: 'Kicukiro' },
  { label: 'Simba Supermarket, Kigali', area: 'Remera' },
  { label: 'The Green Lounge, Kigali',  area: 'Nyarutarama' },
  { label: 'Sonatube, Kigali',          area: 'Kicukiro' },
  { label: 'Nyamirambo, Kigali',        area: 'Nyarugenge' },
  { label: 'Kimironko Market, Kigali',  area: 'Gasabo' },
  { label: 'Remera, Kigali',            area: 'Gasabo' },
  { label: 'Gisozi, Kigali',            area: 'Gasabo' },
  { label: 'Nyarutarama, Kigali',       area: 'Gasabo' },
  { label: 'Kacyiru, Kigali',           area: 'Gasabo' },
  { label: 'Downtown Kigali',           area: 'Nyarugenge' },
];


export default function LocationPicker() {
  const c = useColors();
  const router = useRouter();
  const { width } = useWindowDimensions();
  const illoSize = Math.min(width - spacing.xl * 2, 360);
  const { setLocation } = useLocation();
  const [picker, setPicker] = useState(false);
  const [coords, setCoords] = useState<{ lat: number; lng: number } | null>(null);
  const [locating, setLocating] = useState(false);
  const watchRef = useRef<Location.LocationSubscription | null>(null);
  const webviewRef = useRef<WebView>(null);

  useEffect(() => {
    (async () => {
      const { status } = await Location.requestForegroundPermissionsAsync();
      if (status !== 'granted') return;
      watchRef.current = await Location.watchPositionAsync(
        { accuracy: Location.Accuracy.High, timeInterval: 5000, distanceInterval: 10 },
        (loc) => setCoords({ lat: loc.coords.latitude, lng: loc.coords.longitude }),
      );
    })();
    return () => { watchRef.current?.remove(); };
  }, []);

  const useMyLocation = async () => {
    setLocating(true);
    try {
      const { status } = await Location.requestForegroundPermissionsAsync();
      if (status !== 'granted') return;
      const loc = await Location.getCurrentPositionAsync({ accuracy: Location.Accuracy.High });
      const [place] = await Location.reverseGeocodeAsync(loc.coords);
      const label = [place.district ?? place.subregion, place.city ?? place.region].filter(Boolean).join(', ');
      setLocation(label || 'Current Location');
      router.replace('/(tabs)/home');
    } finally {
      setLocating(false);
    }
  };

  // Google Maps with search box — when user picks a place, we read it via postMessage
  const mapHtml = `
    <!DOCTYPE html><html><head>
    <meta name="viewport" content="width=device-width, initial-scale=1">
    <style>
      * { margin:0; padding:0; box-sizing:border-box; }
      html, body { width:100%; height:100%; font-family:sans-serif; }
      #search { position:absolute; top:12px; left:12px; right:12px; z-index:10;
        background:#fff; border-radius:8px; padding:10px 14px;
        font-size:15px; border:1px solid #ddd; box-shadow:0 2px 6px rgba(0,0,0,0.2); }
      #confirm { position:absolute; bottom:20px; left:20px; right:20px; z-index:10;
        background:#E53935; color:#fff; border:none; border-radius:10px;
        padding:14px; font-size:16px; font-weight:bold; display:none; cursor:pointer; }
      iframe { width:100%; height:100%; border:none; }
    </style>
    </head><body>
    <input id="search" type="text" placeholder="Search your location..." />
    <button id="confirm">Confirm this location</button>
    ${coords ? `<iframe id="map" src="https://www.google.com/maps?q=${coords.lat},${coords.lng}&z=15&output=embed"></iframe>` : `<iframe id="map" src="https://www.google.com/maps?q=Kigali,Rwanda&z=13&output=embed"></iframe>`}
    <script>
      var selected = null;
      document.getElementById('search').addEventListener('keydown', function(e) {
        if (e.key === 'Enter') {
          var val = this.value.trim();
          if (!val) return;
          selected = val;
          document.getElementById('map').src = 'https://www.google.com/maps?q=' + encodeURIComponent(val) + '&z=15&output=embed';
          document.getElementById('confirm').style.display = 'block';
        }
      });
      document.getElementById('confirm').addEventListener('click', function() {
        if (selected) window.ReactNativeWebView.postMessage(selected);
      });
    </script>
    </body></html>
  `;

  const onMapMessage = (e: any) => {
    const loc = e.nativeEvent.data;
    if (loc) {
      setLocation(loc);
      setPicker(false);
      router.replace('/(tabs)/home');
    }
  };

  return (
    <SafeAreaView style={[styles.fill, { backgroundColor: c.bg }]} edges={['top', 'bottom']}>
      {/* Top heading */}
      <View style={styles.topRow}>
        <Icon name="material-symbols:location-on-rounded" size={22} color={c.red} />
        <AppText style={[styles.topHeading, { color: c.textDark }]}>choose your delivery location</AppText>
      </View>

      {/* Illustration */}
      <View style={styles.illustrationWrap}>
        <Image source={ILLUSTRATION} style={{ width: illoSize, height: illoSize }} resizeMode="contain" />
      </View>

      {/* Copy */}
      <View style={styles.copy}>
        <AppText style={[styles.headline, { color: c.textDark }]}>Hot meal, Fast Delivery.</AppText>
        <AppText style={[styles.subtitle, { color: c.textMuted }]}>
          choose your location to explore hotPot Favorites
        </AppText>
      </View>

      {/* CTA */}
      <View style={styles.footer}>
        <Button label={locating ? 'Locating...' : 'Use My Location'} variant="solid" onPress={useMyLocation} loading={locating} style={styles.cta} />
        <Button label="Select Location" variant="outline" onPress={() => setPicker(true)} style={styles.cta} />
      </View>

      {/* Location picker modal — suggestions + Google Maps search */}
      <Modal visible={picker} transparent animationType="slide" onRequestClose={() => setPicker(false)}>
        <View style={[styles.overlay, { backgroundColor: c.overlay }]}>
          <View style={[styles.sheet, { backgroundColor: c.bg }]}>
            <View style={[styles.sheetHead, { borderBottomColor: c.border }]}>
              <AppText variant="sectionTitle">Select location</AppText>
              <TouchableOpacity onPress={() => setPicker(false)} hitSlop={8}>
                <Icon name="material-symbols:close-rounded" size={24} color={c.textDark} />
              </TouchableOpacity>
            </View>
            {/* Suggestions list */}
            <ScrollView style={{ maxHeight: 260 }} contentContainerStyle={styles.suggestList} showsVerticalScrollIndicator={false}>
              {SUGGESTIONS.map((s) => (
                <TouchableOpacity
                  key={s.label}
                  activeOpacity={0.8}
                  onPress={() => { setLocation(s.label); setPicker(false); router.replace('/(tabs)/home'); }}
                  style={[styles.locRow, { backgroundColor: c.surface, borderColor: c.border }]}
                >
                  <Icon name="material-symbols:location-on-rounded" size={20} color={c.red} />
                  <View style={{ flex: 1 }}>
                    <AppText variant="cardTitle">{s.label}</AppText>
                    <AppText variant="caption" color={c.textMuted}>{s.area}</AppText>
                  </View>
                </TouchableOpacity>
              ))}
            </ScrollView>
            {/* Divider */}
            <View style={[styles.orRow, { borderTopColor: c.border }]}>
              <AppText variant="caption" color={c.textMuted}>or search on map</AppText>
            </View>
            {/* Google Maps search */}
            <WebView
              ref={webviewRef}
              source={{ html: mapHtml }}
              style={styles.mapView}
              onMessage={onMapMessage}
              javaScriptEnabled
            />
          </View>
        </View>
      </Modal>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  fill: { flex: 1 },
  topRow: { flexDirection: 'row', alignItems: 'center', gap: spacing.sm, paddingHorizontal: spacing.xl, paddingTop: spacing.sm },
  topHeading: { fontFamily: fonts.bold, fontSize: 18 },
  illustrationWrap: { flex: 1, alignItems: 'center', justifyContent: 'center', paddingHorizontal: spacing.xl },
  copy: { paddingHorizontal: spacing.xxl, alignItems: 'center', gap: spacing.md },
  headline: { fontFamily: fonts.extrabold, fontSize: 32, lineHeight: 40, textAlign: 'center' },
  subtitle: { fontFamily: fonts.regular, fontSize: 15, lineHeight: 22, textAlign: 'center' },
  footer: { padding: spacing.xl, paddingTop: spacing.xxl, gap: spacing.md },
  cta: { borderRadius: radii.card, minHeight: 58 },
  overlay: { flex: 1, justifyContent: 'flex-end' },
  sheet: { borderTopLeftRadius: radii.feature, borderTopRightRadius: radii.feature, height: '80%', paddingHorizontal: 0 },
  sheetHead: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', paddingVertical: spacing.lg, borderBottomWidth: 1, paddingHorizontal: spacing.xl },
  suggestList: { padding: spacing.md, gap: spacing.sm },
  locRow: { flexDirection: 'row', alignItems: 'center', gap: spacing.md, padding: spacing.md, borderRadius: radii.card, borderWidth: 1 },
  orRow: { borderTopWidth: 1, alignItems: 'center', paddingVertical: spacing.sm },
  mapView: { flex: 1 },
});
