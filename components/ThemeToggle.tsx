import React from 'react';
import { StyleSheet, TouchableOpacity } from 'react-native';
import { radii } from '../theme';
import { useColors, useTheme } from '../context/ThemeContext';
import { Icon } from './Icon';

/**
 * Quick light/dark toggle button. Tapping flips between explicit light and dark
 * (overriding 'system'). Shows the icon for the mode you'd switch TO.
 */
export function ThemeToggle({ size = 42 }: { size?: number }) {
  const c = useColors();
  const { scheme, setMode } = useTheme();
  const isDark = scheme === 'dark';

  return (
    <TouchableOpacity
      activeOpacity={0.7}
      accessibilityRole="switch"
      accessibilityState={{ checked: isDark }}
      accessibilityLabel={isDark ? 'Switch to light mode' : 'Switch to dark mode'}
      onPress={() => setMode(isDark ? 'light' : 'dark')}
      style={[styles.btn, { width: size, height: size, backgroundColor: c.surface, borderColor: c.border }]}
    >
      <Icon
        name={isDark ? 'material-symbols:light-mode-filled' : 'material-symbols:dark-mode-rounded'}
        size={Math.round(size * 0.5)}
        color={isDark ? c.yellow : c.textBrown}
      />
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  btn: { borderRadius: radii.pill, borderWidth: 1, alignItems: 'center', justifyContent: 'center' },
});

export default ThemeToggle;
