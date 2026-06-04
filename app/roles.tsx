import React from 'react';
import { StyleSheet, TouchableOpacity, View } from 'react-native';
import { useRouter, type Href } from 'expo-router';
import { SafeAreaView } from 'react-native-safe-area-context';
import { radii, spacing } from '../theme';
import { useColors } from '../context/ThemeContext';
import { AppText } from '../components/AppText';
import { Icon } from '../components/Icon';
import { ScreenHeader } from '../components/ScreenHeader';

interface Role {
  key: string;
  title: string;
  subtitle: string;
  icon: string;
  href: Href;
  brand: string;
}

const ROLES: Role[] = [
  { key: 'customer', title: 'Customer', subtitle: 'Browse, order & track delivery', icon: 'material-symbols:person-rounded', href: '/(tabs)/home', brand: '#D21403' },
  { key: 'admin', title: 'Admin', subtitle: 'Dashboard, orders & staff', icon: 'material-symbols:tune-rounded', href: '/admin/dashboard', brand: '#7C3AED' },
  { key: 'kitchen', title: 'Kitchen Staff', subtitle: 'Order tickets & prep queue', icon: 'mdi:silverware-fork-knife', href: '/kitchen/board', brand: '#EA580C' },
  { key: 'delivery', title: 'Delivery Rider', subtitle: 'Live map & assigned orders', icon: 'mdi:moped', href: '/delivery/map', brand: '#0EA5E9' },
];

/** Demo role switcher — jump between the four HotPot experiences. */
export default function Roles() {
  const c = useColors();
  const router = useRouter();

  return (
    <SafeAreaView style={[styles.fill, { backgroundColor: c.bg }]} edges={['bottom']}>
      <ScreenHeader title="Switch Role" />
      <View style={styles.content}>
        <AppText variant="body" color={c.textMuted} style={styles.intro}>
          Choose an experience to preview. (Demo — in production your account role decides this.)
        </AppText>
        {ROLES.map((r) => (
          <TouchableOpacity
            key={r.key}
            activeOpacity={0.85}
            onPress={() => router.replace(r.href)}
            style={[styles.card, { backgroundColor: c.surface, borderColor: c.border }]}
          >
            <View style={[styles.iconChip, { backgroundColor: r.brand }]}>
              <Icon name={r.icon} size={26} color="#FFFFFF" />
            </View>
            <View style={{ flex: 1 }}>
              <AppText variant="cardTitle">{r.title}</AppText>
              <AppText variant="caption" color={c.textMuted}>{r.subtitle}</AppText>
            </View>
            <Icon name="material-symbols:chevron-right-rounded" size={22} color={c.textMuted} />
          </TouchableOpacity>
        ))}
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  fill: { flex: 1 },
  content: { padding: spacing.xl, gap: spacing.md },
  intro: { marginBottom: spacing.sm },
  card: { flexDirection: 'row', alignItems: 'center', gap: spacing.md, borderRadius: radii.cardLg, borderWidth: 1, padding: spacing.lg },
  iconChip: { width: 52, height: 52, borderRadius: radii.card, alignItems: 'center', justifyContent: 'center' },
});
