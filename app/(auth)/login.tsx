import React, { useState } from 'react';
import { KeyboardAvoidingView, Platform, ScrollView, StyleSheet, TouchableOpacity, View } from 'react-native';
import { useRouter } from 'expo-router';
import { SafeAreaView } from 'react-native-safe-area-context';
import { fonts, radii, spacing } from '../../theme';
import { useColors } from '../../context/ThemeContext';
import { useI18n } from '../../context/I18nContext';
import { useAuth } from '../../context/AuthContext';
import { AppText } from '../../components/AppText';
import { Button } from '../../components/Button';
import { Input } from '../../components/Input';
import { Icon } from '../../components/Icon';
import { ScreenHeader } from '../../components/ScreenHeader';
import { homeRouteForRole } from '../../lib/roleRoutes';

export default function Login() {
  const c = useColors();
  const { t } = useI18n();
  const { login } = useAuth();
  const router = useRouter();

  const [phone, setPhone] = useState('');
  const [password, setPassword] = useState('');
  const [showPw, setShowPw] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const canSubmit = phone.trim().length >= 10 && password.length >= 4 && !loading;

  const submit = async () => {
    if (!canSubmit) return;
    setLoading(true);
    setError(null);
    try {
      const role = await login(phone.trim(), password);
      router.replace(homeRouteForRole(role));
    } catch (e: any) {
      setError(e?.message ?? 'Login failed. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <SafeAreaView style={[styles.fill, { backgroundColor: c.bg }]} edges={['top', 'bottom']}>
      <ScreenHeader safe={false} />
      <KeyboardAvoidingView style={styles.fill} behavior={Platform.OS === 'ios' ? 'padding' : undefined}>
        <ScrollView contentContainerStyle={styles.content} keyboardShouldPersistTaps="handled">
          <View style={[styles.logo, { backgroundColor: c.redSoft }]}>
            <Icon name="mdi:food" size={44} color={c.red} />
          </View>
          <AppText variant="screenTitle" style={styles.title}>{t('welcome_back')}</AppText>
          <AppText variant="body" color={c.textMuted} style={styles.sub}>{t('sign_in_sub')}</AppText>

          <View style={styles.form}>
            <Field label={t('phone')}>
              <Input
                leftIcon="material-symbols:call-rounded"
                placeholder="0781234567"
                keyboardType="phone-pad"
                value={phone}
                onChangeText={(v) => { setPhone(v); setError(null); }}
              />
            </Field>
            <Field label={t('password')}>
              <Input
                leftIcon="material-symbols:lock-rounded"
                placeholder="••••••••"
                secureTextEntry={!showPw}
                value={password}
                onChangeText={(v) => { setPassword(v); setError(null); }}
                rightElement={
                  <TouchableOpacity onPress={() => setShowPw((s) => !s)} hitSlop={8}>
                    <Icon name={showPw ? 'material-symbols:close-rounded' : 'material-symbols:check-rounded'} size={18} color={c.textMuted} />
                  </TouchableOpacity>
                }
              />
            </Field>
          </View>

          {error ? <AppText variant="caption" color={c.red} style={styles.error}>{error}</AppText> : null}

          <Button label={t('sign_in')} onPress={submit} disabled={!canSubmit} loading={loading} style={{ marginTop: spacing.lg }} />

          <View style={styles.footer}>
            <AppText variant="body" color={c.textMuted}>{t('no_account')} </AppText>
            <TouchableOpacity onPress={() => router.replace('/(auth)/register')} hitSlop={8}>
              <AppText variant="bodyMd" color={c.red}>{t('sign_up')}</AppText>
            </TouchableOpacity>
          </View>

          <TouchableOpacity onPress={() => router.push('/roles')} hitSlop={8} style={styles.demoLink}>
            <AppText variant="caption" color={c.textMuted}>Preview demo roles</AppText>
          </TouchableOpacity>
        </ScrollView>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
}

export function Field({ label, children }: { label: string; children: React.ReactNode }) {
  return (
    <View style={styles.field}>
      <AppText variant="caption" style={styles.fieldLabel}>{label}</AppText>
      {children}
    </View>
  );
}

const styles = StyleSheet.create({
  fill: { flex: 1 },
  content: { paddingHorizontal: spacing.xl, paddingBottom: spacing.xxl },
  logo: { alignSelf: 'center', width: 88, height: 88, borderRadius: radii.pill, alignItems: 'center', justifyContent: 'center', marginTop: spacing.md, marginBottom: spacing.lg },
  title: { textAlign: 'center' },
  sub: { textAlign: 'center', marginTop: spacing.xs, marginBottom: spacing.xl },
  form: { gap: spacing.lg },
  field: { gap: spacing.xs },
  fieldLabel: { marginLeft: spacing.xs, textTransform: 'uppercase', letterSpacing: 0.5, fontFamily: fonts.semibold },
  error: { marginTop: spacing.md, marginLeft: spacing.xs },
  footer: { flexDirection: 'row', justifyContent: 'center', marginTop: spacing.xl },
  demoLink: { alignSelf: 'center', marginTop: spacing.lg, padding: spacing.sm },
});
