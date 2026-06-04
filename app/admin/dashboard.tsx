import React from 'react';
import { Image, ScrollView, StyleSheet, Switch, TouchableOpacity, View } from 'react-native';
import { useRouter } from 'expo-router';
import { SafeAreaView } from 'react-native-safe-area-context';
import { fonts, radii, shadows, spacing } from '../../theme';
import { useColors } from '../../context/ThemeContext';
import { AppText } from '../../components/AppText';
import { Button } from '../../components/Button';
import { Icon } from '../../components/Icon';
import { SectionHeader } from '../../components/SectionHeader';
import { Wordmark } from '../../components/Wordmark';
import { ADMIN_STATS, RECENT_ORDERS, type StaffMember, type Stat } from '../../data/staff';
import { useAdmin } from '../../context/AdminContext';

export default function AdminDashboard() {
  const c = useColors();
  const router = useRouter();
  const { meals, kitchenTeam, deliveryTeam, toggleStaff } = useAdmin();

  return (
    <SafeAreaView style={[styles.fill, { backgroundColor: c.bg }]} edges={['top']}>
      {/* Header */}
      <View style={styles.header}>
        <Wordmark />
        <TouchableOpacity style={[styles.iconBtn, { backgroundColor: c.surface, borderColor: c.border }]}>
          <Icon name="material-symbols:notifications-outline-rounded" size={22} color={c.textDark} />
          <View style={[styles.dot, { backgroundColor: c.red, borderColor: c.surface }]} />
        </TouchableOpacity>
      </View>

      <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={styles.scroll}>
        <AppText variant="screenTitle" style={styles.title}>Welcome back, Admin</AppText>
        <AppText variant="body" color={c.textMuted} style={styles.subtitle}>
          Here&apos;s what&apos;s happening with your restaurant today.
        </AppText>

        {/* Actions */}
        <View style={styles.actions}>
          <Button label="Add Meal" variant="solid" icon="material-symbols:add-rounded" fullWidth={false} style={styles.actionBtn} onPress={() => router.push('/admin-add-meal')} />
          <Button label="View Orders" variant="outline" fullWidth={false} style={styles.actionBtn} onPress={() => router.push('/admin/orders')} />
        </View>

        {/* Stats 2x2 */}
        <View style={styles.statGrid}>
          {ADMIN_STATS.map((s) => <StatCard key={s.key} stat={s} />)}
        </View>

        {/* Popular Meals */}
        <View style={styles.section}>
          <SectionHeader title="Popular Meals" actionLabel="See All" />
          <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={styles.hList}>
            {meals.map((m) => (
              <View key={m.id} style={[styles.mealCard, shadows.card, { backgroundColor: c.surface, borderColor: c.border }]}>
                <Image source={m.image} style={styles.mealImg} resizeMode="cover" />
                <AppText variant="cardTitle" numberOfLines={1} style={styles.mealName}>{m.name}</AppText>
                <AppText variant="caption" color={c.red}>{m.sold} Sold</AppText>
              </View>
            ))}
          </ScrollView>
        </View>

        {/* Account Management */}
        <View style={styles.section}>
          <SectionHeader title="Account Management" />
          <View style={styles.tiles}>
            <AccountTile label="Create Kitchen Account" onPress={() => router.push({ pathname: '/admin-create-staff', params: { role: 'kitchen' } })} />
            <AccountTile label="Create Delivery Account" onPress={() => router.push({ pathname: '/admin-create-staff', params: { role: 'delivery' } })} />
          </View>
        </View>

        {/* Staff Availability */}
        <View style={styles.section}>
          <SectionHeader title="Staff Availability" />
          <TeamCard title="Kitchen Team" members={kitchenTeam} onToggle={toggleStaff} />
          <View style={{ height: spacing.md }} />
          <TeamCard title="Delivery Team" members={deliveryTeam} onToggle={toggleStaff} />
        </View>

        {/* Recent Orders */}
        <View style={styles.section}>
          <SectionHeader title="Recent Orders" actionLabel="Filter" />
          <View style={styles.ordersList}>
            {RECENT_ORDERS.map((o) => (
              <View key={o.id} style={[styles.orderRow, { backgroundColor: c.surface, borderColor: c.border }]}>
                <View style={[styles.initial, { backgroundColor: c.redSoft }]}>
                  <AppText style={{ fontFamily: fonts.bold, color: c.red }}>{o.customer[0]}</AppText>
                </View>
                <View style={{ flex: 1 }}>
                  <AppText variant="bodyMd">{o.customer}</AppText>
                  <AppText variant="caption" color={c.textMuted}>{o.items}</AppText>
                </View>
                <View style={{ alignItems: 'flex-end', gap: 4 }}>
                  <AppText variant="bodyMd">{o.amount}</AppText>
                  <View style={[styles.payBadge, { backgroundColor: o.status === 'PAID' ? c.green : c.yellow }]}>
                    <AppText variant="badge" color={o.status === 'PAID' ? '#FFFFFF' : '#1B1C1C'}>{o.status}</AppText>
                  </View>
                </View>
              </View>
            ))}
          </View>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

function StatCard({ stat }: { stat: Stat }) {
  const c = useColors();
  const accent = stat.tone === 'pending' ? c.red : c.green;
  return (
    <View style={[styles.statCard, { backgroundColor: c.surface, borderColor: c.border }]}>
      <AppText variant="caption" color={c.textMuted} style={styles.statLabel}>{stat.label}</AppText>
      <AppText style={{ fontFamily: fonts.extrabold, fontSize: 24, color: c.textDark }}>{stat.value}</AppText>
      {stat.delta ? (
        <AppText variant="caption" color={c.green}>{stat.delta}</AppText>
      ) : (
        <View style={[styles.progress, { backgroundColor: c.card }]}>
          <View style={[styles.progressFill, { backgroundColor: accent, width: stat.tone === 'pending' ? '40%' : '75%' }]} />
        </View>
      )}
    </View>
  );
}

function AccountTile({ label, onPress }: { label: string; onPress?: () => void }) {
  const c = useColors();
  return (
    <TouchableOpacity activeOpacity={0.85} onPress={onPress} style={[styles.tile, { backgroundColor: c.surface, borderColor: c.border }]}>
      <View style={[styles.tileIcon, { backgroundColor: c.redSoft }]}>
        <Icon name="material-symbols:person-rounded" size={22} color={c.red} />
      </View>
      <AppText variant="bodyMd" style={{ flex: 1 }}>{label}</AppText>
      <Icon name="material-symbols:add-rounded" size={20} color={c.red} />
    </TouchableOpacity>
  );
}

function TeamCard({ title, members, onToggle }: { title: string; members: StaffMember[]; onToggle: (id: string) => void }) {
  const c = useColors();
  return (
    <View style={[styles.teamCard, { backgroundColor: c.surface, borderColor: c.border }]}>
      <AppText variant="cardTitle" style={styles.teamTitle}>{title}</AppText>
      {members.map((m) => (
        <View key={m.id} style={[styles.memberRow, !m.online && { opacity: 0.55 }]}>
          <View style={[styles.memberAvatar, { backgroundColor: c.card }]}>
            <Icon name="material-symbols:person-rounded" size={20} color={c.textBrown} />
          </View>
          <View style={{ flex: 1 }}>
            <AppText variant="bodyMd">{m.name}</AppText>
            <AppText variant="caption" color={c.textMuted}>{m.role}{m.online ? ' • Active' : ' • Off-duty'}</AppText>
          </View>
          <Switch value={m.online} onValueChange={() => onToggle(m.id)} trackColor={{ true: c.red, false: c.border }} thumbColor={c.white} />
        </View>
      ))}
    </View>
  );
}

const styles = StyleSheet.create({
  fill: { flex: 1 },
  header: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', paddingHorizontal: spacing.xl, paddingTop: spacing.sm, paddingBottom: spacing.sm },
  iconBtn: { width: 42, height: 42, borderRadius: radii.pill, borderWidth: 1, alignItems: 'center', justifyContent: 'center' },
  dot: { position: 'absolute', top: 11, right: 12, width: 8, height: 8, borderRadius: 4, borderWidth: 1.5 },
  scroll: { paddingHorizontal: spacing.xl, paddingBottom: 110 },
  title: { marginTop: spacing.sm },
  subtitle: { marginTop: spacing.xs, marginBottom: spacing.lg },
  actions: { flexDirection: 'row', gap: spacing.md },
  actionBtn: { flex: 1 },
  statGrid: { flexDirection: 'row', flexWrap: 'wrap', gap: spacing.md, marginTop: spacing.lg },
  statCard: { width: '47%', flexGrow: 1, borderRadius: radii.cardLg, borderWidth: 1, padding: spacing.lg, gap: 4 },
  statLabel: { textTransform: 'uppercase', letterSpacing: 0.5 },
  progress: { height: 6, borderRadius: 3, marginTop: 6, overflow: 'hidden' },
  progressFill: { height: '100%', borderRadius: 3 },
  section: { marginTop: spacing.xl },
  hList: { gap: spacing.md, paddingRight: spacing.xl },
  mealCard: { width: 150, borderRadius: radii.cardLg, borderWidth: 1, padding: spacing.md, gap: 4 },
  mealImg: { width: '100%', height: 96, borderRadius: radii.input, marginBottom: spacing.xs },
  mealName: {},
  tiles: { gap: spacing.md },
  tile: { flexDirection: 'row', alignItems: 'center', gap: spacing.md, borderRadius: radii.card, borderWidth: 1, padding: spacing.lg },
  tileIcon: { width: 40, height: 40, borderRadius: radii.sm, alignItems: 'center', justifyContent: 'center' },
  teamCard: { borderRadius: radii.cardLg, borderWidth: 1, padding: spacing.lg, gap: spacing.md },
  teamTitle: {},
  memberRow: { flexDirection: 'row', alignItems: 'center', gap: spacing.md },
  memberAvatar: { width: 40, height: 40, borderRadius: radii.pill, alignItems: 'center', justifyContent: 'center' },
  ordersList: { gap: spacing.md },
  orderRow: { flexDirection: 'row', alignItems: 'center', gap: spacing.md, borderRadius: radii.card, borderWidth: 1, padding: spacing.md },
  initial: { width: 40, height: 40, borderRadius: radii.pill, alignItems: 'center', justifyContent: 'center' },
  payBadge: { paddingHorizontal: spacing.sm, paddingVertical: 3, borderRadius: radii.pill },
});
