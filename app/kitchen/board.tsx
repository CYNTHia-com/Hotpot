import React, { useState } from 'react';
import { Alert, Image, ScrollView, StyleSheet, TouchableOpacity, View } from 'react-native';
import { useRouter } from 'expo-router';
import { SafeAreaView } from 'react-native-safe-area-context';
import { fonts, radii, spacing } from '../../theme';
import { useColors } from '../../context/ThemeContext';
import { AppText } from '../../components/AppText';
import { Button } from '../../components/Button';
import { Icon } from '../../components/Icon';
import { Wordmark } from '../../components/Wordmark';
import { TICKETS, ADMIN_AVATAR, type Ticket } from '../../data/staff';

type Tab = 'active' | 'preparing' | 'ready';

const STATUS_BADGE: Record<string, { label: string; tone: (c: any) => string; outline?: boolean }> = {
  new: { label: 'NEW ORDER', tone: (c) => c.red, outline: true },
  preparing: { label: 'PREPARING', tone: (c) => c.yellow },
  delayed: { label: 'DELAYED', tone: (c) => c.red },
  ready: { label: 'READY', tone: (c) => c.green },
};

export default function KitchenBoard() {
  const c = useColors();
  const router = useRouter();
  const [tab, setTab] = useState<Tab>('active');
  const [tickets, setTickets] = useState<Ticket[]>(TICKETS);

  const setStatus = (id: string, status: Ticket['status']) =>
    setTickets((prev) => prev.map((t) => (t.id === id ? { ...t, status } : t)));

  const acceptOrder = (id: string) => { setStatus(id, 'preparing'); setTab('preparing'); };
  const finishOrder = (id: string) => { setStatus(id, 'ready'); setTab('ready'); };
  const handOver = (id: string) => setTickets((prev) => prev.filter((t) => t.id !== id));
  const callRider = (number: string) => Alert.alert('Calling rider', `Connecting you to the rider for order #${number}…`);

  // Live counts reflect the workflow as tickets move between tabs.
  const TABS: { key: Tab; label: string; count: number }[] = [
    { key: 'active', label: 'Active', count: tickets.filter((t) => t.status === 'new' || t.status === 'delayed').length },
    { key: 'preparing', label: 'Preparing', count: tickets.filter((t) => t.status === 'preparing').length },
    { key: 'ready', label: 'Ready', count: tickets.filter((t) => t.status === 'ready').length },
  ];

  const data = tickets.filter((t) =>
    tab === 'active' ? t.status === 'new' || t.status === 'delayed' : t.status === tab,
  );

  return (
    <SafeAreaView style={[styles.fill, { backgroundColor: c.bg }]} edges={['top']}>
      <View style={styles.header}>
        <View style={styles.headerLeft}>
          <TouchableOpacity
            onPress={() => router.replace('/roles')}
            style={[styles.backBtn, { backgroundColor: c.surface, borderColor: c.border }]}
            hitSlop={8}
          >
            <Icon name="material-symbols:chevron-left-rounded" size={24} color={c.textDark} />
          </TouchableOpacity>
          <Wordmark />
        </View>
        <Image source={ADMIN_AVATAR} style={styles.avatar} />
      </View>

      {/* Filter tabs */}
      <View style={styles.tabs}>
        {TABS.map((tb) => {
          const on = tab === tb.key;
          return (
            <TouchableOpacity key={tb.key} onPress={() => setTab(tb.key)} style={[styles.tab, { backgroundColor: on ? c.red : c.card }]} activeOpacity={0.85}>
              <AppText variant="caption" color={on ? c.onBrand : c.textMuted} style={{ fontFamily: fonts.semibold }}>
                {tb.label} ({tb.count})
              </AppText>
            </TouchableOpacity>
          );
        })}
      </View>

      <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={styles.list}>
        {data.map((t) => (
          <TicketCard
            key={t.id}
            ticket={t}
            tab={tab}
            onAccept={() => acceptOrder(t.id)}
            onFinish={() => finishOrder(t.id)}
            onHandOver={() => handOver(t.id)}
            onCallRider={() => callRider(t.number)}
          />
        ))}
        {tab === 'ready' && data.length === 0 ? (
          <View style={styles.empty}>
            <View style={[styles.emptyBadge, { backgroundColor: c.card }]}>
              <Icon name="material-symbols:check-circle-rounded" size={32} color={c.green} />
            </View>
            <AppText variant="caption" color={c.textMuted} style={{ textAlign: 'center' }}>
              New orders will appear here as they are completed.
            </AppText>
          </View>
        ) : null}
      </ScrollView>
    </SafeAreaView>
  );
}

function TicketCard({
  ticket, tab, onAccept, onFinish, onHandOver, onCallRider,
}: {
  ticket: Ticket;
  tab: Tab;
  onAccept: () => void;
  onFinish: () => void;
  onHandOver: () => void;
  onCallRider: () => void;
}) {
  const c = useColors();
  const badge = STATUS_BADGE[ticket.status];
  const tone = badge.tone(c);
  const [checked, setChecked] = useState<Record<number, boolean>>({});

  return (
    <View style={[styles.card, { backgroundColor: c.surface, borderColor: c.border }]}>
      <View style={styles.cardTop}>
        <AppText style={{ fontFamily: fonts.bold, fontSize: 32, color: c.textDark }}>#{ticket.number}</AppText>
        <View style={[styles.badge, badge.outline ? { borderColor: tone, borderWidth: 1.5 } : { backgroundColor: tone + '22' }]}>
          <AppText variant="badge" color={tone}>{badge.label}</AppText>
        </View>
      </View>

      <View style={styles.items}>
        {ticket.items.map((it, i) => {
          const isPreparing = tab === 'preparing';
          const on = checked[i];
          return (
            <TouchableOpacity
              key={i}
              activeOpacity={isPreparing ? 0.7 : 1}
              onPress={isPreparing ? () => setChecked((p) => ({ ...p, [i]: !p[i] })) : undefined}
              style={styles.itemRow}
            >
              {isPreparing ? (
                <View style={[styles.check, { borderColor: on ? c.red : c.border, backgroundColor: on ? c.red : 'transparent' }]}>
                  {on ? <Icon name="material-symbols:check-rounded" size={14} color={c.onBrand} /> : null}
                </View>
              ) : null}
              <View style={{ flex: 1 }}>
                <AppText variant="bodyMd" color={on ? c.textMuted : c.textDark} style={on ? styles.struck : undefined}>
                  {it.qty}× {it.name}
                </AppText>
                {it.mods ? <AppText variant="caption" color={c.textMuted}>{it.mods}</AppText> : null}
              </View>
            </TouchableOpacity>
          );
        })}
      </View>

      {ticket.time ? <AppText variant="caption" color={c.textMuted} style={styles.time}>{ticket.time}</AppText> : null}
      {ticket.note ? (
        <View style={[styles.note, { backgroundColor: c.yellow + '22' }]}>
          <Icon name="material-symbols:notifications-rounded" size={16} color="#B7791F" />
          <AppText variant="caption" color="#B7791F" style={{ flex: 1 }}>NOTE: {ticket.note}</AppText>
        </View>
      ) : null}

      <View style={styles.actions}>
        {ticket.status === 'new' ? (
          <Button label="Accept Order" variant="solid" icon="material-symbols:check-rounded" onPress={onAccept} />
        ) : ticket.status === 'ready' ? (
          <View style={styles.readyActions}>
            <Button label="Hand Over" variant="solid" fullWidth={false} style={{ flex: 1 }} onPress={onHandOver} />
            <Button label="Call Rider" variant="outline" fullWidth={false} icon="material-symbols:call-rounded" style={{ flex: 1 }} onPress={onCallRider} />
          </View>
        ) : (
          <Button label="Finish Order" variant="solid" icon="material-symbols:check-circle-rounded" style={{ backgroundColor: c.yellow }} onPress={onFinish} />
        )}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  fill: { flex: 1 },
  header: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', paddingHorizontal: spacing.xl, paddingTop: spacing.sm, paddingBottom: spacing.md },
  headerLeft: { flexDirection: 'row', alignItems: 'center', gap: spacing.md },
  backBtn: { width: 40, height: 40, borderRadius: radii.pill, borderWidth: 1, alignItems: 'center', justifyContent: 'center' },
  avatar: { width: 42, height: 42, borderRadius: radii.pill },
  tabs: { flexDirection: 'row', gap: spacing.sm, paddingHorizontal: spacing.xl, marginBottom: spacing.md },
  tab: { flex: 1, alignItems: 'center', paddingVertical: spacing.md, borderRadius: radii.pill },
  list: { paddingHorizontal: spacing.xl, paddingBottom: 110, gap: spacing.md },
  card: { borderRadius: radii.cardLg, borderWidth: 1, padding: spacing.lg, gap: spacing.md },
  cardTop: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between' },
  badge: { paddingHorizontal: spacing.md, paddingVertical: 5, borderRadius: radii.pill },
  items: { gap: spacing.sm },
  itemRow: { flexDirection: 'row', alignItems: 'center', gap: spacing.md },
  check: { width: 22, height: 22, borderRadius: 6, borderWidth: 2, alignItems: 'center', justifyContent: 'center' },
  struck: { textDecorationLine: 'line-through' },
  time: { marginTop: -spacing.xs },
  note: { flexDirection: 'row', alignItems: 'center', gap: spacing.sm, padding: spacing.md, borderRadius: radii.input },
  actions: {},
  readyActions: { flexDirection: 'row', gap: spacing.md },
  empty: { alignItems: 'center', gap: spacing.md, paddingVertical: spacing.xxxl },
  emptyBadge: { width: 72, height: 72, borderRadius: radii.pill, alignItems: 'center', justifyContent: 'center' },
});
