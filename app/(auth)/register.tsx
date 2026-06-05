import React, { useState } from 'react';
import { KeyboardAvoidingView, Platform, ScrollView, StyleSheet, TouchableOpacity, View } from 'react-native';
import { useRouter } from 'expo-router';
import { SafeAreaView } from 'react-native-safe-area-context';
import { spacing } from '../../theme';
import { useColors } from '../../context/ThemeContext';
import { useI18n } from '../../context/I18nContext';
import { useAuth } from '../../context/AuthContext';
import { homeRouteForRole } from '../../lib/roleRoutes';
import { AppText } from '../../components/AppText';
import { Button } from '../../components/Button';
import { Input } from '../../components/Input';
import { ScreenHeader } from '../../components/ScreenHeader';
import { Field } from './login';

// Rwanda mobile: 078/079/072/073 + 7 digits (per the backend's pattern).
const RW_PHONE = /^(078|079|072|073)\d{7}$/;

export default function Register() {
  const c = useColors();
  const { t } = useI18n();
  const { register, login } = useAuth();
  const router = useRouter();

  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [password, setPassword] = useState('');
  const [confirm, setConfirm] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const phoneValid = RW_PHONE.test(phone.trim());
  const match = password.length > 0 && password === confirm;
  const canSubmit = name.trim().length > 1 && phoneValid && password.length >= 4 && match && !loading;

  const submit = async () => {
    if (!canSubmit) return;
    setLoading(true);
    setError(null);
    try {
      await register({
        full_name: name.trim(),
        phone_number: phone.trim(),
        password,
        re_enter_password: confirm,
      });
      const role = await login(phone.trim(), password);
      router.replace(homeRouteForRole(role ?? 'CUSTOMER'));
    } catch (e: any) {
      setError(e?.message ?? 'Registration failed. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <SafeAreaView style={[styles.fill, { backgroundColor: c.bg }]} edges={['top', 'bottom']}>
      <ScreenHeader safe={false} />
      <KeyboardAvoidingView style={styles.fill} behavior={Platform.OS === 'ios' ? 'padding' : undefined}>
        <ScrollView contentContainerStyle={styles.content} keyboardShouldPersistTaps="handled">
          <AppText variant="screenTitle">{t('create_account')}</AppText>
          <AppText variant="body" color={c.textMuted} style={styles.sub}>{t('sign_up_sub')}</AppText>

          <View style={styles.form}>
            <Field label={t('full_name')}>
              <Input leftIcon="material-symbols:person-rounded" placeholder="Paola Ingride" value={name} onChangeText={(v) => { setName(v); setError(null); }} />
            </Field>
            <Field label={t('phone')}>
              <Input
                leftIcon="material-symbols:call-rounded"
                placeholder="0781234567"
                keyboardType="phone-pad"
                value={phone}
                onChangeText={(v) => { setPhone(v); setError(null); }}
              />
              {phone.length > 0 && !phoneValid ? (
                <AppText variant="caption" color={c.red} style={styles.hint}>Use a valid Rwanda number (078/079/072/073 + 7 digits).</AppText>
              ) : null}
            </Field>
            <Field label={t('password')}>
              <Input leftIcon="material-symbols:lock-rounded" placeholder="••••••••" secureTextEntry value={password} onChangeText={(v) => { setPassword(v); setError(null); }} />
            </Field>
            <Field label="Re-enter password">
              <Input leftIcon="material-symbols:lock-rounded" placeholder="••••••••" secureTextEntry value={confirm} onChangeText={(v) => { setConfirm(v); setError(null); }} />
              {confirm.length > 0 && !match ? (
                <AppText variant="caption" color={c.red} style={styles.hint}>Passwords don’t match.</AppText>
              ) : null}
            </Field>
          </View>

          {error ? <AppText variant="caption" color={c.red} style={styles.error}>{error}</AppText> : null}

          <Button label={t('sign_up')} onPress={submit} disabled={!canSubmit} loading={loading} style={{ marginTop: spacing.lg }} />

          <View style={styles.footer}>
            <AppText variant="body" color={c.textMuted}>{t('have_account')} </AppText>
            <TouchableOpacity onPress={() => router.replace('/(auth)/login')} hitSlop={8}>
              <AppText variant="bodyMd" color={c.red}>{t('sign_in')}</AppText>
            </TouchableOpacity>
          </View>
        </ScrollView>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  fill: { flex: 1 },
  content: { paddingHorizontal: spacing.xl, paddingTop: spacing.sm, paddingBottom: spacing.xxl },
  sub: { marginTop: spacing.xs, marginBottom: spacing.xl },
  form: { gap: spacing.lg },
  hint: { marginLeft: spacing.xs, marginTop: spacing.xs },
  error: { marginTop: spacing.md, marginLeft: spacing.xs },
  footer: { flexDirection: 'row', justifyContent: 'center', marginTop: spacing.xl },
});
