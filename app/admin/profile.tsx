import React from 'react';
import { Image, ScrollView, StyleSheet, View } from 'react-native';
import { useRouter } from 'expo-router';
import { SafeAreaView } from 'react-native-safe-area-context';
import { radii, spacing } from '../../theme';
import { useColors } from '../../context/ThemeContext';
import { AppText } from '../../components/AppText';
import { Button } from '../../components/Button';
import { Icon } from '../../components/Icon';
import { ListRow } from '../../components/ListRow';
import { ThemeToggle } from '../../components/ThemeToggle';
import { ADMIN_AVATAR } from '../../data/staff';

export default function AdminProfile() {
  const c = useColors();
  const router = useRouter();

  return (
    <SafeAreaView style={[styles.fill, { backgroundColor: c.bg }]} edges={['top']}>
      <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={styles.scroll}>
        <View style={styles.headerRow}>
          <AppText variant="screenTitle">Profile</AppText>
          <ThemeToggle />
        </View>

        {/* Identity card */}
        <View style={[styles.card, { backgroundColor: c.surface, borderColor: c.border }]}>
          <Image source={ADMIN_AVATAR} style={styles.avatar} />
          <View style={{ flex: 1 }}>
            <AppText variant="cardTitle">HotPot Admin</AppText>
            <AppText variant="caption" color={c.textMuted}>Administrator</AppText>
          </View>
        </View>

        {/* Contact information */}
        <AppText variant="caption" color={c.textMuted} style={styles.label}>CONTACT INFORMATION</AppText>
        <View style={styles.group}>
          <ListRow icon="material-symbols:mail-rounded" label="Email" value="admin@hotpot-delights.com" />
          <ListRow icon="material-symbols:call-rounded" label="Phone" value="+250 788 000 000" />
        </View>

        <AppText variant="caption" color={c.textMuted} style={[styles.label, styles.labelTop]}>MANAGEMENT</AppText>
        <View style={styles.group}>
          <ListRow icon="mdi:receipt-text" label="Orders" onPress={() => router.push('/admin/orders')} />
          <ListRow icon="material-symbols:person-rounded" label="Account Settings" onPress={() => router.push('/settings')} />
          <ListRow icon="material-symbols:tune-rounded" label="Switch Role" onPress={() => router.replace('/roles')} />
        </View>

        <Button label="Log Out" variant="outline" icon="material-symbols:logout-rounded" style={styles.logout} onPress={() => router.replace('/roles')} />
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  fill: { flex: 1 },
  scroll: { paddingHorizontal: spacing.xl, paddingBottom: 110 },
  headerRow: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', paddingTop: spacing.sm, paddingBottom: spacing.md },
  card: { flexDirection: 'row', alignItems: 'center', gap: spacing.md, borderRadius: radii.cardLg, borderWidth: 1, padding: spacing.lg, marginBottom: spacing.lg },
  avatar: { width: 56, height: 56, borderRadius: radii.pill },
  label: { textTransform: 'uppercase', letterSpacing: 0.5, marginLeft: spacing.xs, marginBottom: spacing.sm },
  labelTop: { marginTop: spacing.lg },
  group: { gap: spacing.sm },
  logout: { marginTop: spacing.xl },
});
