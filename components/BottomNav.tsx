import React from 'react';
import { StyleSheet, TouchableOpacity, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import type { BottomTabBarProps } from '@react-navigation/bottom-tabs';
import { fonts, radii, shadows, spacing } from '../theme';
import { useColors } from '../context/ThemeContext';
import { useI18n } from '../context/I18nContext';
import { AppText } from './AppText';
import { Icon } from './Icon';
import { useCart } from '../context/CartContext';

type TabConfig = { tKey: string; icon: string; iconActive: string };

const TABS: Record<string, TabConfig> = {
  home: { tKey: 'nav_home', icon: 'material-symbols:home-outline-rounded', iconActive: 'material-symbols:home-rounded' },
  search: { tKey: 'nav_search', icon: 'material-symbols:search-rounded', iconActive: 'material-symbols:search-rounded' },
  cart: { tKey: 'nav_cart', icon: 'material-symbols:shopping-cart-outline-rounded', iconActive: 'material-symbols:shopping-cart-rounded' },
  orders: { tKey: 'nav_orders', icon: 'mdi:receipt-text-outline', iconActive: 'mdi:receipt-text' },
  profile: { tKey: 'nav_profile', icon: 'material-symbols:person-outline-rounded', iconActive: 'material-symbols:person-rounded' },
};

export function BottomNav({ state, navigation }: BottomTabBarProps) {
  const c = useColors();
  const { t } = useI18n();
  const insets = useSafeAreaInsets();
  const { count } = useCart();

  return (
    <View
      style={[
        styles.wrap,
        shadows.nav,
        { backgroundColor: c.bg, borderTopColor: c.border, paddingBottom: Math.max(insets.bottom, spacing.sm) },
      ]}
    >
      {state.routes.map((route, index) => {
        const cfg = TABS[route.name];
        if (!cfg) return null;
        const focused = state.index === index;
        const color = focused ? c.red : c.textMuted;

        const onPress = () => {
          const event = navigation.emit({ type: 'tabPress', target: route.key, canPreventDefault: true });
          if (!focused && !event.defaultPrevented) navigation.navigate(route.name);
        };

        return (
          <TouchableOpacity key={route.key} accessibilityRole="button" onPress={onPress} style={styles.tab} activeOpacity={0.7}>
            <View>
              <Icon name={focused ? cfg.iconActive : cfg.icon} size={24} color={color} />
              {route.name === 'cart' && count > 0 ? (
                <View style={[styles.badge, { backgroundColor: c.red, borderColor: c.bg }]}>
                  <AppText style={styles.badgeText}>{count}</AppText>
                </View>
              ) : null}
            </View>
            <AppText style={[styles.label, { color, fontFamily: focused ? fonts.semibold : fonts.medium }]}>
              {t(cfg.tKey)}
            </AppText>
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
  badge: {
    position: 'absolute',
    top: -6,
    right: -10,
    minWidth: 16,
    height: 16,
    borderRadius: 8,
    paddingHorizontal: 4,
    borderWidth: 1.5,
    alignItems: 'center',
    justifyContent: 'center',
  },
  badgeText: { color: '#FFFFFF', fontFamily: fonts.bold, fontSize: 10, lineHeight: 13 },
});

export default BottomNav;
