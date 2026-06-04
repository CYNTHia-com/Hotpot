import React from 'react';
import { ScrollView, StyleSheet } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { spacing } from '../theme';
import { useColors } from '../context/ThemeContext';
import { AppText } from './AppText';
import { ScreenHeader } from './ScreenHeader';

export interface Section {
  heading: string;
  body: string;
}

/** Scrollable legal/article screen used by Privacy Policy & Terms. */
export function LegalArticle({ title, updated, sections }: { title: string; updated: string; sections: Section[] }) {
  const c = useColors();
  return (
    <SafeAreaView style={[styles.fill, { backgroundColor: c.bg }]} edges={['bottom']}>
      <ScreenHeader title={title} />
      <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={styles.scroll}>
        <AppText variant="caption" color={c.textMuted} style={styles.updated}>Last updated: {updated}</AppText>
        {sections.map((s) => (
          <React.Fragment key={s.heading}>
            <AppText variant="cardTitle" style={styles.heading}>{s.heading}</AppText>
            <AppText variant="body" color={c.textMuted} style={styles.body}>{s.body}</AppText>
          </React.Fragment>
        ))}
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  fill: { flex: 1 },
  scroll: { padding: spacing.xl },
  updated: { marginBottom: spacing.lg },
  heading: { marginTop: spacing.lg, marginBottom: spacing.xs },
  body: { lineHeight: 22 },
});

export default LegalArticle;
