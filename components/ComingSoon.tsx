import React from 'react';
import { StyleSheet, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { radii, spacing } from '../theme';
import { useColors } from '../context/ThemeContext';
import { AppText } from './AppText';
import { Icon } from './Icon';
import { ScreenHeader } from './ScreenHeader';

/** Temporary on-brand placeholder for screens not yet built. */
export function ComingSoon({ title, note, showBack = false }: { title: string; note?: string; showBack?: boolean }) {
  const c = useColors();
  return (
    <SafeAreaView style={[styles.fill, { backgroundColor: c.bg }]} edges={showBack ? [] : ['top']}>
      {showBack ? <ScreenHeader title={title} /> : null}
      <View style={styles.center}>
        <View style={[styles.badge, { backgroundColor: c.redSoft }]}>
          <Icon name="mdi:food" size={40} color={c.red} />
        </View>
        {!showBack ? <AppText variant="sectionTitle" style={styles.title}>{title}</AppText> : null}
        <AppText variant="body" color={c.textMuted} style={styles.note}>
          {note ?? 'This screen is coming next in the build.'}
        </AppText>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  fill: { flex: 1 },
  center: { flex: 1, alignItems: 'center', justifyContent: 'center', padding: spacing.xxl, gap: spacing.md },
  badge: { width: 96, height: 96, borderRadius: radii.pill, alignItems: 'center', justifyContent: 'center', marginBottom: spacing.sm },
  title: { textAlign: 'center' },
  note: { textAlign: 'center' },
});

export default ComingSoon;
