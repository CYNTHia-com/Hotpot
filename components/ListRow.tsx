import React from 'react';
import { StyleSheet, TouchableOpacity, View } from 'react-native';
import { radii, spacing } from '../theme';
import { useColors } from '../context/ThemeContext';
import { AppText } from './AppText';
import { Icon } from './Icon';

export interface ListRowProps {
  icon: string; // Iconify id
  label: string;
  value?: string;
  onPress?: () => void;
  right?: React.ReactNode; // overrides chevron/value
  danger?: boolean;
  iconTint?: string;
}

/** Settings/profile menu row: icon chip + label + chevron/value/custom right. */
export function ListRow({ icon, label, value, onPress, right, danger, iconTint }: ListRowProps) {
  const c = useColors();
  const labelColor = danger ? c.red : c.textDark;
  const tint = iconTint ?? (danger ? c.red : c.textBrown);

  return (
    <TouchableOpacity
      activeOpacity={onPress ? 0.7 : 1}
      onPress={onPress}
      style={[styles.row, { backgroundColor: c.surface, borderColor: c.border }]}
    >
      <View style={[styles.iconChip, { backgroundColor: danger ? c.redSoft : c.card }]}>
        <Icon name={icon} size={20} color={tint} />
      </View>
      <AppText variant="bodyMd" color={labelColor} style={styles.label}>
        {label}
      </AppText>
      {right ?? (
        <View style={styles.rightDefault}>
          {value ? <AppText variant="caption" color={c.textMuted}>{value}</AppText> : null}
          {onPress ? <Icon name="material-symbols:chevron-right-rounded" size={20} color={c.textMuted} /> : null}
        </View>
      )}
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  row: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.md,
    borderRadius: radii.card,
    borderWidth: 1,
    paddingHorizontal: spacing.md,
    paddingVertical: spacing.md,
  },
  iconChip: { width: 38, height: 38, borderRadius: radii.sm, alignItems: 'center', justifyContent: 'center' },
  label: { flex: 1 },
  rightDefault: { flexDirection: 'row', alignItems: 'center', gap: spacing.xs },
});

export default ListRow;
