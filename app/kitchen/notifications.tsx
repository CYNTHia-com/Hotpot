import React, { useState } from 'react';
import { Image, ScrollView, StyleSheet, TouchableOpacity, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { radii, spacing } from '../../theme';
import { useColors } from '../../context/ThemeContext';
import { AppText } from '../../components/AppText';
import { Button } from '../../components/Button';
import { Icon } from '../../components/Icon';
import { KITCHEN_NOTIFS, ADMIN_AVATAR, type KNotifType } from '../../data/staff';

const ICON: Record<KNotifType, string> = {
  new: 'material-symbols:close-rounded',
  delayed: 'material-symbols:warning-rounded',
  rider: 'material-symbols:local-shipping-rounded',
  ready: 'material-symbols:check-circle-rounded',
};

export default function KitchenNotifications() {
  const c = useColors();
  const [read, setRead] = useState<Record<string, boolean>>({});

  const tone: Record<KNotifType, string> = {
    new: c.red,
    delayed: c.yellow,
    rider: c.green,
    ready: c.textMuted,
  };

  return (
    <SafeAreaView style={[styles.fill, { backgroundColor: c.bg }]} edges={['top']}>
      <View style={styles.header}>
        <AppText variant="screenTitle">Notifications</AppText>
        <Image source={ADMIN_AVATAR} style={styles.avatar} />
      </View>

      <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={styles.list}>
        <View style={styles.todayRow}>
          <AppText variant="caption" color={c.textMuted} style={styles.today}>TODAY</AppText>
          <TouchableOpacity onPress={() => setRead(Object.fromEntries(KITCHEN_NOTIFS.map((n) => [n.id, true])))} hitSlop={8}>
            <AppText variant="caption" color={c.red}>Mark all as read</AppText>
          </TouchableOpacity>
        </View>

        {KITCHEN_NOTIFS.map((n) => {
          const t = tone[n.type];
          const isRead = read[n.id];
          return (
            <View key={n.id} style={[styles.card, { backgroundColor: c.surface, borderColor: c.border, borderLeftColor: t, borderLeftWidth: 4 }]}>
              <View style={[styles.iconChip, { backgroundColor: t + '22' }]}>
                <Icon name={ICON[n.type]} size={20} color={t} />
              </View>
              <View style={{ flex: 1 }}>
                <View style={styles.titleRow}>
                  <AppText variant="cardTitle" style={{ flex: 1 }} numberOfLines={1}>{n.title}</AppText>
                  <AppText variant="caption" color={c.textMuted}>{n.time}</AppText>
                </View>
                <AppText variant="caption" color={c.textMuted} style={styles.body}>{n.body}</AppText>
                {n.type === 'new' && !isRead ? (
                  <View style={styles.actions}>
                    <Button label="Accept Order" variant="solid" fullWidth={false} style={{ flex: 1 }} onPress={() => setRead((r) => ({ ...r, [n.id]: true }))} />
                    <Button label="Details" variant="outline" fullWidth={false} style={{ flex: 1 }} />
                  </View>
                ) : null}
              </View>
            </View>
          );
        })}
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  fill: { flex: 1 },
  header: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', paddingHorizontal: spacing.xl, paddingTop: spacing.sm, paddingBottom: spacing.md },
  avatar: { width: 42, height: 42, borderRadius: radii.pill },
  list: { paddingHorizontal: spacing.xl, paddingBottom: 110, gap: spacing.md },
  todayRow: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', marginBottom: spacing.xs },
  today: { textTransform: 'uppercase', letterSpacing: 0.5 },
  card: { flexDirection: 'row', gap: spacing.md, borderRadius: radii.card, borderWidth: 1, padding: spacing.lg },
  iconChip: { width: 40, height: 40, borderRadius: radii.sm, alignItems: 'center', justifyContent: 'center' },
  titleRow: { flexDirection: 'row', alignItems: 'center', gap: spacing.sm },
  body: { marginTop: 2, lineHeight: 18 },
  actions: { flexDirection: 'row', gap: spacing.sm, marginTop: spacing.md },
});
