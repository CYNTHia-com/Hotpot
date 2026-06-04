import React from 'react';
import { StyleSheet, TouchableOpacity, View } from 'react-native';
import { useRouter } from 'expo-router';
import { SafeAreaView } from 'react-native-safe-area-context';
import { radii, spacing } from '../theme';
import { useColors } from '../context/ThemeContext';
import { AppText } from './AppText';
import { Icon } from './Icon';

export interface ScreenHeaderProps {
  title?: string;
  onBack?: () => void;
  right?: React.ReactNode;
  /** render inside a SafeAreaView top edge (default true) */
  safe?: boolean;
}

/** Standard back-chevron + centered title header used across stack screens. */
export function ScreenHeader({ title, onBack, right, safe = true }: ScreenHeaderProps) {
  const c = useColors();
  const router = useRouter();
  const Wrapper: any = safe ? SafeAreaView : View;
  const wrapperProps = safe ? { edges: ['top'] as const } : {};

  return (
    <Wrapper {...wrapperProps} style={{ backgroundColor: c.bg }}>
      <View style={styles.row}>
        <TouchableOpacity
          onPress={onBack ?? (() => router.back())}
          style={[styles.iconBtn, { backgroundColor: c.surface, borderColor: c.border }]}
          hitSlop={8}
        >
          <Icon name="material-symbols:chevron-left-rounded" size={24} color={c.textDark} />
        </TouchableOpacity>
        {title ? (
          <AppText variant="cardTitle" style={styles.title} numberOfLines={1}>
            {title}
          </AppText>
        ) : (
          <View style={styles.title} />
        )}
        <View style={styles.rightSlot}>{right}</View>
      </View>
    </Wrapper>
  );
}

const styles = StyleSheet.create({
  row: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: spacing.xl,
    paddingVertical: spacing.sm,
    gap: spacing.md,
  },
  iconBtn: {
    width: 40,
    height: 40,
    borderRadius: radii.pill,
    borderWidth: 1,
    alignItems: 'center',
    justifyContent: 'center',
  },
  title: { flex: 1, textAlign: 'center' },
  rightSlot: { minWidth: 40, alignItems: 'flex-end' },
});

export default ScreenHeader;
