import React from 'react';
import { ScrollView, StyleSheet, Switch, TouchableOpacity, View } from 'react-native';
import { useRouter } from 'expo-router';
import { SafeAreaView } from 'react-native-safe-area-context';
import { radii, spacing } from '../theme';
import { useColors, useTheme, ThemeMode } from '../context/ThemeContext';
import { useI18n } from '../context/I18nContext';
import { AppText } from '../components/AppText';
import { Icon } from '../components/Icon';
import { ListRow } from '../components/ListRow';
import { ScreenHeader } from '../components/ScreenHeader';
import { LANGUAGES, Lang } from '../lib/translations';

export default function Settings() {
  const c = useColors();
  const { t } = useI18n();
  const router = useRouter();
  const { mode, scheme, setMode } = useTheme();
  const { lang, setLang } = useI18n();

  const MODES: { id: ThemeMode; label: string; icon: string }[] = [
    { id: 'light', label: t('light'), icon: 'material-symbols:star-outline-rounded' },
    { id: 'dark', label: t('dark'), icon: 'material-symbols:dark-mode-rounded' },
    { id: 'system', label: t('system'), icon: 'material-symbols:tune-rounded' },
  ];

  return (
    <SafeAreaView style={[styles.fill, { backgroundColor: c.bg }]} edges={['bottom']}>
      <ScreenHeader title={t('settings')} />
      <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={styles.scroll}>
        {/* Appearance */}
        <AppText variant="caption" color={c.textMuted} style={styles.label}>{t('appearance')}</AppText>

        {/* Quick dark-mode switch */}
        <View style={[styles.switchRow, { backgroundColor: c.surface, borderColor: c.border }]}>
          <View style={[styles.iconChip, { backgroundColor: c.card }]}>
            <Icon name={scheme === 'dark' ? 'material-symbols:dark-mode-filled' : 'material-symbols:light-mode-filled'} size={20} color={scheme === 'dark' ? c.yellow : c.textBrown} />
          </View>
          <AppText variant="cardTitle" style={{ flex: 1 }}>{t('dark')}</AppText>
          <Switch
            value={scheme === 'dark'}
            onValueChange={(on) => setMode(on ? 'dark' : 'light')}
            trackColor={{ true: c.red, false: c.border }}
            thumbColor={c.white}
          />
        </View>

        <View style={[styles.segment, { backgroundColor: c.card }]}>
          {MODES.map((m) => {
            const on = mode === m.id;
            return (
              <TouchableOpacity
                key={m.id}
                onPress={() => setMode(m.id)}
                activeOpacity={0.85}
                style={[styles.segItem, on && { backgroundColor: c.surface }]}
              >
                <Icon name={m.icon} size={18} color={on ? c.red : c.textMuted} />
                <AppText variant="caption" color={on ? c.textDark : c.textMuted}>{m.label}</AppText>
              </TouchableOpacity>
            );
          })}
        </View>

        {/* Language */}
        <AppText variant="caption" color={c.textMuted} style={[styles.label, styles.labelTop]}>{t('language')}</AppText>
        <View style={styles.group}>
          {LANGUAGES.map((l) => (
            <ListRow
              key={l.code}
              icon="material-symbols:language-rounded"
              label={l.native}
              value={l.label !== l.native ? l.label : undefined}
              onPress={() => setLang(l.code as Lang)}
              right={lang === l.code ? <Icon name="material-symbols:check-circle-rounded" size={22} color={c.red} /> : undefined}
            />
          ))}
        </View>

        {/* Security */}
        <AppText variant="caption" color={c.textMuted} style={[styles.label, styles.labelTop]}>{t('security')}</AppText>
        <View style={styles.group}>
          <ListRow icon="material-symbols:lock-rounded" label={t('change_password')} onPress={() => router.push('/change-password')} />
          <ListRow icon="material-symbols:shield-rounded" label={t('two_factor')} onPress={() => router.push('/two-factor')} />
        </View>

        {/* Account */}
        <AppText variant="caption" color={c.textMuted} style={[styles.label, styles.labelTop]}>{t('profile')}</AppText>
        <View style={styles.group}>
          <ListRow icon="material-symbols:edit-rounded" label={t('edit_profile')} onPress={() => router.push('/edit-profile')} />
          <ListRow icon="material-symbols:credit-card-rounded" label={t('payment_methods')} onPress={() => router.push('/payment')} />
          <ListRow icon="material-symbols:notifications-rounded" label={t('notifications')} onPress={() => router.push('/notifications')} />
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  fill: { flex: 1 },
  scroll: { padding: spacing.xl, gap: spacing.sm },
  label: { textTransform: 'uppercase', letterSpacing: 0.5, marginLeft: spacing.xs, marginBottom: spacing.xs },
  labelTop: { marginTop: spacing.lg },
  switchRow: { flexDirection: 'row', alignItems: 'center', gap: spacing.md, borderRadius: radii.card, borderWidth: 1, padding: spacing.md, marginBottom: spacing.sm },
  iconChip: { width: 38, height: 38, borderRadius: radii.sm, alignItems: 'center', justifyContent: 'center' },
  segment: { flexDirection: 'row', borderRadius: radii.card, padding: 4, gap: 4 },
  segItem: { flex: 1, flexDirection: 'row', alignItems: 'center', justifyContent: 'center', gap: 6, paddingVertical: spacing.md, borderRadius: radii.input },
  group: { gap: spacing.sm },
});
