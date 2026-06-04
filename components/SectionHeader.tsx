import React from 'react';
import { StyleSheet, TouchableOpacity, View } from 'react-native';
import { spacing } from '../theme';
import { useColors } from '../context/ThemeContext';
import { AppText } from './AppText';

export interface SectionHeaderProps {
  title: string;
  actionLabel?: string;
  onAction?: () => void;
}

export function SectionHeader({ title, actionLabel, onAction }: SectionHeaderProps) {
  const c = useColors();
  return (
    <View style={styles.row}>
      <AppText variant="sectionTitle">{title}</AppText>
      {actionLabel ? (
        <TouchableOpacity onPress={onAction} hitSlop={8}>
          <AppText variant="bodyMd" color={c.red}>
            {actionLabel}
          </AppText>
        </TouchableOpacity>
      ) : null}
    </View>
  );
}

const styles = StyleSheet.create({
  row: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: spacing.xl,
    marginBottom: spacing.md,
  },
});

export default SectionHeader;
