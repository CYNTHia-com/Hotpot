import React, { useState } from 'react';
import { Image, ScrollView, StyleSheet, Switch, View } from 'react-native';
import { useRouter } from 'expo-router';
import { SafeAreaView } from 'react-native-safe-area-context';
import { fonts, radii, spacing } from '../../theme';
import { useColors } from '../../context/ThemeContext';
import { AppText } from '../../components/AppText';
import { Button } from '../../components/Button';
import { ListRow } from '../../components/ListRow';
import { ScreenHeader } from '../../components/ScreenHeader';
import { ThemeToggle } from '../../components/ThemeToggle';
import { RIDER_AVATAR } from '../../data/staff';

export default function DeliveryProfile() {
  const c = useColors();
  const router = useRouter();
  const [online, setOnline] = useState(true);

  return (
    <SafeAreaView style={[styles.fill, { backgroundColor: c.bg }]} edges={['bottom']}>
      <ScreenHeader title="Staff Profile" right={<ThemeToggle size={36} />} />
      <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={styles.scroll}>
        {/* Staff member card */}
        <View style={[styles.card, { backgroundColor: c.surface, borderColor: c.border }]}>
          <Image source={RIDER_AVATAR} style={styles.avatar} />
          <AppText variant="sectionTitle" style={styles.name}>Marcus Chen</AppText>
          <View style={[styles.rolePill, { backgroundColor: c.redSoft }]}>
            <AppText variant="caption" color={c.red}>Delivery Rider</AppText>
          </View>

          <View style={styles.stats}>
            <Stat label="Hours Today" value="6.5" />
            <View style={[styles.statDivider, { backgroundColor: c.border }]} />
            <Stat label="Orders Done" value="14" />
            <View style={[styles.statDivider, { backgroundColor: c.border }]} />
            <Stat label="Rating" value="4.9" />
          </View>
        </View>

        {/* Online toggle */}
        <View style={[styles.row, { backgroundColor: c.surface, borderColor: c.border }]}>
          <AppText variant="cardTitle" style={{ flex: 1 }}>Available for deliveries</AppText>
          <Switch value={online} onValueChange={setOnline} trackColor={{ true: c.green, false: c.border }} thumbColor={c.white} />
        </View>

        <View style={styles.group}>
          <ListRow icon="mdi:moped" label="My Deliveries" onPress={() => router.replace('/delivery/map')} />
          <ListRow icon="material-symbols:call-rounded" label="Contact Dispatch" value="+250 788 000 000" />
          <ListRow icon="material-symbols:tune-rounded" label="Switch Role" onPress={() => router.replace('/roles')} />
        </View>

        <Button label="Log Out" variant="outline" icon="material-symbols:logout-rounded" style={styles.logout} onPress={() => router.replace('/roles')} />
      </ScrollView>
    </SafeAreaView>
  );
}

function Stat({ label, value }: { label: string; value: string }) {
  const c = useColors();
  return (
    <View style={styles.stat}>
      <AppText style={{ fontFamily: fonts.extrabold, fontSize: 20, color: c.textDark }}>{value}</AppText>
      <AppText variant="caption" color={c.textMuted}>{label}</AppText>
    </View>
  );
}

const styles = StyleSheet.create({
  fill: { flex: 1 },
  scroll: { padding: spacing.xl, gap: spacing.lg },
  card: { borderRadius: radii.feature, borderWidth: 1, padding: spacing.xl, alignItems: 'center' },
  avatar: { width: 88, height: 88, borderRadius: radii.pill, marginBottom: spacing.md },
  name: {},
  rolePill: { paddingHorizontal: spacing.md, paddingVertical: 4, borderRadius: radii.pill, marginTop: spacing.xs },
  stats: { flexDirection: 'row', alignItems: 'center', marginTop: spacing.lg, alignSelf: 'stretch' },
  stat: { flex: 1, alignItems: 'center', gap: 2 },
  statDivider: { width: 1, height: 32 },
  row: { flexDirection: 'row', alignItems: 'center', borderRadius: radii.card, borderWidth: 1, padding: spacing.lg },
  group: { gap: spacing.sm },
  logout: { marginTop: spacing.sm },
});
