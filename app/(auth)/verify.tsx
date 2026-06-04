import React, { useRef, useState } from 'react';
import { Pressable, StyleSheet, TextInput, TouchableOpacity, View } from 'react-native';
import { useRouter } from 'expo-router';
import { SafeAreaView } from 'react-native-safe-area-context';
import { fonts, radii, spacing } from '../../theme';
import { useColors } from '../../context/ThemeContext';
import { useI18n } from '../../context/I18nContext';
import { useAuth } from '../../context/AuthContext';
import { AppText } from '../../components/AppText';
import { Button } from '../../components/Button';
import { ScreenHeader } from '../../components/ScreenHeader';
import { homeRouteForRole } from '../../lib/roleRoutes';

/**
 * OTP verification — MOCK for now. The backend has no OTP endpoint yet, so any
 * 4-digit code completes sign-in. Kept in the flow so it's ready to wire to the
 * real endpoint once the backend team ships it (see AuthContext.verifyOtp).
 */
export default function Verify() {
  const c = useColors();
  const { t } = useI18n();
  const { verifyOtp, resendOtp, pendingPhone } = useAuth();
  const router = useRouter();
  const inputRef = useRef<TextInput>(null);
  const [code, setCode] = useState('');
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);

  const submit = async () => {
    setLoading(true);
    setError(null);
    try {
      const role = await verifyOtp(code);
      if (role) router.replace(homeRouteForRole(role));
      else setError('Enter the 4-digit code.');
    } catch (e: any) {
      setError(e?.message ?? 'Verification failed. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  const cells = [0, 1, 2, 3];

  return (
    <SafeAreaView style={[styles.fill, { backgroundColor: c.bg }]} edges={['top', 'bottom']}>
      <ScreenHeader safe={false} />
      <View style={styles.content}>
        <AppText variant="screenTitle">{t('verify_phone')}</AppText>
        <AppText variant="body" color={c.textMuted} style={styles.sub}>
          {t('verify_sub')}{pendingPhone ? ` · ${pendingPhone}` : ''}
        </AppText>

        <Pressable style={styles.cells} onPress={() => inputRef.current?.focus()}>
          {cells.map((i) => {
            const char = code[i] ?? '';
            const active = code.length === i;
            return (
              <View
                key={i}
                style={[styles.cell, { backgroundColor: c.card, borderColor: error ? c.red : active ? c.red : c.border }]}
              >
                <AppText style={[styles.cellText, { color: c.textDark }]}>{char}</AppText>
              </View>
            );
          })}
        </Pressable>

        <TextInput
          ref={inputRef}
          value={code}
          onChangeText={(v) => { setError(null); setCode(v.replace(/[^0-9]/g, '').slice(0, 4)); }}
          keyboardType="number-pad"
          maxLength={4}
          autoFocus
          style={styles.hiddenInput}
        />

        <AppText variant="caption" color={c.textMuted} style={styles.demo}>
          Demo: enter any 4 digits (OTP pending backend support).
        </AppText>
        {error ? <AppText variant="caption" color={c.red} style={styles.err}>{error}</AppText> : null}

        <Button label={t('verify')} onPress={submit} disabled={code.length !== 4 || loading} loading={loading} style={{ marginTop: spacing.lg }} />

        <TouchableOpacity onPress={resendOtp} style={styles.resend} hitSlop={8}>
          <AppText variant="bodyMd" color={c.red}>{t('resend_code')}</AppText>
        </TouchableOpacity>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  fill: { flex: 1 },
  content: { paddingHorizontal: spacing.xl, paddingTop: spacing.lg },
  sub: { marginTop: spacing.xs, marginBottom: spacing.xxl },
  cells: { flexDirection: 'row', gap: spacing.md, justifyContent: 'center' },
  cell: { width: 62, height: 68, borderRadius: radii.card, borderWidth: 1.5, alignItems: 'center', justifyContent: 'center' },
  cellText: { fontFamily: fonts.bold, fontSize: 28 },
  hiddenInput: { position: 'absolute', opacity: 0, height: 1, width: 1 },
  demo: { textAlign: 'center', marginTop: spacing.lg },
  err: { textAlign: 'center', marginTop: spacing.sm },
  resend: { alignSelf: 'center', marginTop: spacing.xl },
});
