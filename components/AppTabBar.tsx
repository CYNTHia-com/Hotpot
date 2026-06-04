import React from 'react';
import { StyleSheet, TouchableOpacity, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import type { BottomTabBarProps } from '@react-navigation/bottom-tabs';
import { fonts, radii, shadows, spacing } from '../theme';
import { useColors } from '../context/ThemeContext';
import { AppText } from './AppText';
import { Icon } from './Icon';

export interface TabItem {
  label: string;
  icon: string;
  iconActive: string;
}

/** Generic bottom tab bar used by the staff role layouts (configurable items). */
export function AppTabBar({ state, navigation, config }: BottomTabBarProps & { config: Record<string, TabItem> }) {
  const c = useColors();
  const insets = useSafeAreaInsets();

  return (
    <View
      style={[
        styles.wrap,
        shadows.nav,
        { backgroundColor: c.bg, borderTopColor: c.border, paddingBottom: Math.max(insets.bottom, spacing.sm) },
      ]}
    >
      {state.routes.map((route, index) => {
        const cfg = config[route.name];
        if (!cfg) return null;
        const focused = state.index === index;
        const color = focused ? c.red : c.textMuted;
        const onPress = () => {
          const event = navigation.emit({ type: 'tabPress', target: route.key, canPreventDefault: true });
          if (!focused && !event.defaultPrevented) navigation.navigate(route.name);
        };
        return (
          <TouchableOpacity key={route.key} accessibilityRole="button" onPress={onPress} style={styles.tab} activeOpacity={0.7}>
            <Icon name={focused ? cfg.iconActive : cfg.icon} size={24} color={color} />
            <AppText style={[styles.label, { color, fontFamily: focused ? fonts.semibold : fonts.medium }]}>{cfg.label}</AppText>
          </TouchableOpacity>
        );
      })}
    </View>
  );
}

const styles = StyleSheet.create({
  wrap: {
    flexDirection: 'row',
    borderTopLeftRadius: radii.input,
    borderTopRightRadius: radii.input,
    borderTopWidth: StyleSheet.hairlineWidth,
    paddingTop: spacing.md,
    paddingHorizontal: spacing.sm,
  },
  tab: { flex: 1, alignItems: 'center', gap: 4 },
  label: { fontSize: 11 },
});

export default AppTabBar;
