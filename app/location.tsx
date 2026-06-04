import React, { useState } from 'react';
import { Image, Modal, ScrollView, StyleSheet, TouchableOpacity, View, useWindowDimensions } from 'react-native';
import { useRouter } from 'expo-router';
import { SafeAreaView } from 'react-native-safe-area-context';
import { fonts, radii, spacing } from '../theme';
import { useColors } from '../context/ThemeContext';
import { AppText } from '../components/AppText';
import { Button } from '../components/Button';
import { Icon } from '../components/Icon';
import { useLocation } from '../context/LocationContext';

const ILLUSTRATION = require('../assets/hotpot/customer/welcome-scooter.png');
const SUGGESTIONS = ['Kicukiro, Kigali', 'Nyarugenge, Kigali', 'Gasabo, Kigali', 'Remera, Kigali'];

/** C1 — Welcome / location picker. Matches the Figma welcome screen. */
export default function LocationPicker() {
  const c = useColors();
  const router = useRouter();
  const { width } = useWindowDimensions();
  const illoSize = Math.min(width - spacing.xl * 2, 360);
  const { location, setLocation } = useLocation();
  const [picker, setPicker] = useState(false);

  const choose = (loc: string) => {
    setLocation(loc);
    setPicker(false);
    router.replace('/(tabs)/home');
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
        <Button label="Select Location" variant="solid" onPress={() => setPicker(true)} style={styles.cta} />
      </View>

      {/* Location chooser sheet */}
      <Modal visible={picker} transparent animationType="slide" onRequestClose={() => setPicker(false)}>
        <View style={[styles.overlay, { backgroundColor: c.overlay }]}>
          <View style={[styles.sheet, { backgroundColor: c.bg }]}>
            <View style={[styles.sheetHead, { borderBottomColor: c.border }]}>
              <AppText variant="sectionTitle">Select location</AppText>
              <TouchableOpacity onPress={() => setPicker(false)} hitSlop={8}>
                <Icon name="material-symbols:close-rounded" size={24} color={c.textDark} />
              </TouchableOpacity>
            </View>
            <ScrollView contentContainerStyle={styles.sheetBody} showsVerticalScrollIndicator={false}>
              {SUGGESTIONS.map((loc) => {
                const active = location === loc;
                return (
                  <TouchableOpacity
                    key={loc}
                    activeOpacity={0.8}
                    onPress={() => choose(loc)}
                    style={[styles.locRow, { backgroundColor: c.surface, borderColor: active ? c.red : c.border }, active && { backgroundColor: c.redSoft }]}
                  >
                    <Icon name="material-symbols:location-on-rounded" size={22} color={active ? c.red : c.textBrown} />
                    <AppText variant="cardTitle" color={active ? c.textDark : c.textBrown} style={{ flex: 1 }}>{loc}</AppText>
                    {active ? <Icon name="material-symbols:check-rounded" size={20} color={c.red} /> : null}
                  </TouchableOpacity>
                );
              })}
            </ScrollView>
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
  staffLink: { flexDirection: 'row', justifyContent: 'center', alignItems: 'center' },
  overlay: { flex: 1, justifyContent: 'flex-end' },
  sheet: { borderTopLeftRadius: radii.feature, borderTopRightRadius: radii.feature, maxHeight: '70%', paddingHorizontal: spacing.xl },
  sheetHead: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', paddingVertical: spacing.lg, borderBottomWidth: 1 },
  sheetBody: { paddingVertical: spacing.lg, gap: spacing.md, paddingBottom: spacing.xxxl },
  locRow: { flexDirection: 'row', alignItems: 'center', gap: spacing.md, padding: spacing.lg, borderRadius: radii.card, borderWidth: 1 },
});
