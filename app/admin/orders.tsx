import React, { useMemo, useState } from 'react';
import { ScrollView, StyleSheet, TouchableOpacity, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { fonts, radii, spacing } from '../../theme';
import { useColors } from '../../context/ThemeContext';
import { AppText } from '../../components/AppText';
import { Button } from '../../components/Button';
import { Icon } from '../../components/Icon';

type Status = 'new' | 'preparing' | 'ready';
interface BoardOrder { number: string; customer: string; items: string[]; amount: string; status: Status; }

const ORDERS: BoardOrder[] = [
  { number: '8851', customer: 'Kevin M.', items: ['1× Chicken Ramen (Large)', '2× Spring Rolls'], amount: '24,500 RWF', status: 'preparing' },
  { number: '8852', customer: 'Sarah K.', items: ['1× Beef Burger', '1× Fried Chips'], amount: '12,200 RWF', status: 'new' },
  { number: '8853', customer: 'Mike R.', items: ['4× Healthy Bowl'], amount: '22,000 RWF', status: 'ready' },
  { number: '8854', customer: 'Aline U.', items: ['1× Four Seasons Pizza'], amount: '11,000 RWF', status: 'new' },
];

const STATUS_META: Record<Status, { label: string }> = {
  new: { label: 'New' },
  preparing: { label: 'Preparing' },
  ready: { label: 'Ready' },
};

const FILTERS: { key: 'all' | Status; label: string }[] = [
  { key: 'all', label: 'All' },
  { key: 'new', label: 'New' },
  { key: 'preparing', label: 'Preparing' },
  { key: 'ready', label: 'Ready' },
];

export default function AdminOrders() {
  const c = useColors();
  const [filter, setFilter] = useState<'all' | Status>('all');
  const data = useMemo(() => (filter === 'all' ? ORDERS : ORDERS.filter((o) => o.status === filter)), [filter]);

  const tone = (s: Status) => (s === 'ready' ? c.green : s === 'preparing' ? c.yellow : c.red);

  return (
    <SafeAreaView style={[styles.fill, { backgroundColor: c.bg }]} edges={['top']}>
      <View style={styles.headerRow}><AppText variant="screenTitle">Orders</AppText></View>

      <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={styles.filters}>
        {FILTERS.map((f) => {
          const on = filter === f.key;
          return (
            <TouchableOpacity key={f.key} onPress={() => setFilter(f.key)} style={[styles.filter, { backgroundColor: on ? c.red : c.card }]} activeOpacity={0.85}>
              <AppText variant="caption" color={on ? c.onBrand : c.textMuted}>{f.label}</AppText>
            </TouchableOpacity>
          );
        })}
      </ScrollView>

      <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={styles.list}>
        {data.map((o) => (
          <View key={o.number} style={[styles.card, { backgroundColor: c.surface, borderColor: c.border }]}>
            <View style={styles.cardTop}>
              <View>
                <AppText variant="cardTitle">Order #{o.number}</AppText>
                <AppText variant="caption" color={c.textMuted}>{o.customer}</AppText>
              </View>
              <View style={[styles.statusPill, { backgroundColor: tone(o.status) + '22', borderColor: tone(o.status) }]}>
                <AppText variant="badge" color={tone(o.status)}>{STATUS_META[o.status].label}</AppText>
              </View>
            </View>
            <View style={styles.items}>
              {o.items.map((it) => (
                <AppText key={it} variant="body" color={c.textMuted}>• {it}</AppText>
              ))}
            </View>
            <View style={[styles.divider, { backgroundColor: c.border }]} />
            <View style={styles.cardBottom}>
              <AppText style={{ fontFamily: fonts.bold, fontSize: 16, color: c.red }}>{o.amount}</AppText>
              {o.status === 'new' ? (
                <Button label="Accept Order" variant="solid" fullWidth={false} icon="material-symbols:check-rounded" />
              ) : (
                <View style={styles.statusInline}>
                  <Icon name={o.status === 'ready' ? 'material-symbols:check-circle-rounded' : 'material-symbols:schedule-rounded'} size={18} color={tone(o.status)} />
                  <AppText variant="caption" color={tone(o.status)}>{STATUS_META[o.status].label}</AppText>
                </View>
              )}
            </View>
          </View>
        ))}
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  fill: { flex: 1 },
  headerRow: { paddingHorizontal: spacing.xl, paddingTop: spacing.sm, paddingBottom: spacing.md },
  filters: { paddingHorizontal: spacing.xl, gap: spacing.sm, paddingBottom: spacing.md },
  filter: { paddingHorizontal: spacing.lg, paddingVertical: spacing.sm, borderRadius: radii.pill },
  list: { paddingHorizontal: spacing.xl, paddingBottom: 110, gap: spacing.md },
  card: { borderRadius: radii.cardLg, borderWidth: 1, padding: spacing.lg, gap: spacing.sm },
  cardTop: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'flex-start' },
  statusPill: { paddingHorizontal: spacing.md, paddingVertical: 4, borderRadius: radii.pill, borderWidth: 1 },
  items: { gap: 2 },
  divider: { height: 1, marginVertical: spacing.xs },
  cardBottom: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between' },
  statusInline: { flexDirection: 'row', alignItems: 'center', gap: 4 },
});
