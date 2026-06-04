import React from 'react';
import { StyleSheet, View } from 'react-native';
import { fonts } from '../theme';
import { useColors } from '../context/ThemeContext';
import { AppText } from './AppText';

/** HotPot / GustoOps brand wordmark. */
export function Wordmark({ variant = 'hotpot', size = 22 }: { variant?: 'hotpot' | 'gusto'; size?: number }) {
  const c = useColors();
  if (variant === 'gusto') {
    return (
      <View style={styles.row}>
        <AppText style={{ fontFamily: fonts.extrabold, fontSize: size, color: c.orange }}>Gusto</AppText>
        <AppText style={{ fontFamily: fonts.extrabold, fontSize: size, color: c.textBrown }}>Ops</AppText>
      </View>
    );
  }
  return (
    <View style={styles.row}>
      <AppText style={{ fontFamily: fonts.extrabold, fontSize: size, color: c.red }}>Hot</AppText>
      <AppText style={{ fontFamily: fonts.extrabold, fontSize: size, color: c.textDark }}>Pot</AppText>
    </View>
  );
}

const styles = StyleSheet.create({
  row: { flexDirection: 'row', alignItems: 'center' },
});

export default Wordmark;
