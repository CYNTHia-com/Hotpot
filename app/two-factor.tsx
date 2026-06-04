import React, { useState } from 'react';
import { StyleSheet, Switch, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { radii, spacing } from '../theme';
import { useColors } from '../context/ThemeContext';
import { useI18n } from '../context/I18nContext';
import { AppText } from '../components/AppText';
import { Icon } from '../components/Icon';
import { ListRow } from '../components/ListRow';
import { ScreenHeader } from '../components/ScreenHeader';

export default function TwoFactor() {
  const c = useColors();
  const { t } = useI18n();
  const [enabled, setEnabled] = useState(false);
  const [method, setMethod] = useState<'sms' | 'email'>('sms');

  return (
    <SafeAreaView style={[styles.fill, { backgroundColor: c.bg }]} edges={['bottom']}>
      <ScreenHeader title={t('two_factor')} />
      <View style={styles.content}>
        <View style={[styles.hero, { backgroundColor: c.redSoft }]}>
          <Icon name="material-symbols:shield-rounded" size={40} color={c.red} />
        </View>
        <AppText variant="body" color={c.textMuted} style={styles.intro}>
          Add an extra layer of security. We’ll ask for a one-time code when you sign in on a new device.
        </AppText>

        <View style={[styles.toggleRow, { backgroundColor: c.surface, borderColor: c.border }]}>
          <AppText variant="cardTitle" style={{ flex: 1 }}>Enable 2FA</AppText>
          <Switch
            value={enabled}
            onValueChange={setEnabled}
            trackColor={{ true: c.red, false: c.border }}
            thumbColor={c.white}
          />
        </View>

        {enabled ? (
          <View style={styles.methods}>
            <AppText variant="caption" color={c.textMuted} style={styles.methodsLabel}>VERIFICATION METHOD</AppText>
            <ListRow
              icon="mdi:cellphone"
              label="SMS code"
              onPress={() => setMethod('sms')}
              right={method === 'sms' ? <Icon name="material-symbols:check-circle-rounded" size={22} color={c.red} /> : undefined}
            />
            <ListRow
              icon="material-symbols:mail-rounded"
              label="Email code"
              onPress={() => setMethod('email')}
              right={method === 'email' ? <Icon name="material-symbols:check-circle-rounded" size={22} color={c.red} /> : undefined}
            />
          </View>
        ) : null}
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  fill: { flex: 1 },
  content: { padding: spacing.xl, gap: spacing.lg },
  hero: { alignSelf: 'center', width: 88, height: 88, borderRadius: radii.pill, alignItems: 'center', justifyContent: 'center' },
  intro: { textAlign: 'center' },
  toggleRow: { flexDirection: 'row', alignItems: 'center', borderRadius: radii.card, borderWidth: 1, padding: spacing.lg },
  methods: { gap: spacing.sm },
  methodsLabel: { marginLeft: spacing.xs, marginBottom: spacing.xs },
});
