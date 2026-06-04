import React, { useState } from 'react';
import { ScrollView, StyleSheet, TouchableOpacity, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { radii, spacing } from '../theme';
import { useColors } from '../context/ThemeContext';
import { useI18n } from '../context/I18nContext';
import { AppText } from '../components/AppText';
import { Icon } from '../components/Icon';
import { ScreenHeader } from '../components/ScreenHeader';
import { NOTIFICATIONS, NOTIF_ICON, type AppNotification, type NotifType } from '../data/notifications';

export default function Notifications() {
  const c = useColors();
  const { t } = useI18n();
  const [items, setItems] = useState<AppNotification[]>(NOTIFICATIONS);

  const tint: Record<NotifType, string> = {
    order: c.red,
    promo: c.yellow,
    delivery: c.green,
    system: c.textBrown,
  };

  const markAllRead = () => setItems((prev) => prev.map((n) => ({ ...n, read: true })));

  return (
    <SafeAreaView style={[styles.fill, { backgroundColor: c.bg }]} edges={['bottom']}>
      <ScreenHeader
        title={t('notifications')}
        right={
          <TouchableOpacity onPress={markAllRead} hitSlop={8}>
            <AppText variant="caption" color={c.red}>Mark all</AppText>
          </TouchableOpacity>
        }
      />
      <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={styles.scroll}>
        <AppText variant="caption" color={c.textMuted} style={styles.dayLabel}>Today</AppText>
        {items.map((n) => (
          <TouchableOpacity
            key={n.id}
            activeOpacity={0.85}
            onPress={() => setItems((prev) => prev.map((x) => (x.id === n.id ? { ...x, read: true } : x)))}
            style={[styles.card, { backgroundColor: n.read ? c.surface : c.redSoft, borderColor: c.border }]}
          >
            <View style={[styles.iconChip, { backgroundColor: c.surface }]}>
              <Icon name={NOTIF_ICON[n.type]} size={20} color={tint[n.type]} />
            </View>
            <View style={{ flex: 1 }}>
              <View style={styles.titleRow}>
                <AppText variant="cardTitle" style={{ flex: 1 }} numberOfLines={1}>{n.title}</AppText>
                {!n.read ? <View style={[styles.dot, { backgroundColor: c.red }]} /> : null}
              </View>
              <AppText variant="caption" color={c.textMuted} style={styles.body}>{n.body}</AppText>
              <AppText variant="caption" color={c.textMuted} style={styles.time}>{n.time}</AppText>
            </View>
          </TouchableOpacity>
        ))}
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  fill: { flex: 1 },
  scroll: { padding: spacing.xl, gap: spacing.md },
  dayLabel: { textTransform: 'uppercase', letterSpacing: 0.5 },
  card: { flexDirection: 'row', gap: spacing.md, borderRadius: radii.card, borderWidth: 1, padding: spacing.lg },
  iconChip: { width: 40, height: 40, borderRadius: radii.sm, alignItems: 'center', justifyContent: 'center' },
  titleRow: { flexDirection: 'row', alignItems: 'center', gap: spacing.sm },
  dot: { width: 8, height: 8, borderRadius: 4 },
  body: { marginTop: 2, lineHeight: 18 },
  time: { marginTop: spacing.xs },
});
