import React, { useState } from 'react';
import { KeyboardAvoidingView, Platform, ScrollView, StyleSheet, View } from 'react-native';
import { useRouter } from 'expo-router';
import { SafeAreaView } from 'react-native-safe-area-context';
import { spacing } from '../theme';
import { useColors } from '../context/ThemeContext';
import { useI18n } from '../context/I18nContext';
import { AppText } from '../components/AppText';
import { Button } from '../components/Button';
import { Input } from '../components/Input';
import { ScreenHeader } from '../components/ScreenHeader';
import { Field } from './(auth)/login';

export default function ChangePassword() {
  const c = useColors();
  const { t } = useI18n();
  const router = useRouter();
  const [cur, setCur] = useState('');
  const [next, setNext] = useState('');
  const [confirm, setConfirm] = useState('');

  const valid = cur.length >= 4 && next.length >= 4 && next === confirm;

  return (
    <SafeAreaView style={[styles.fill, { backgroundColor: c.bg }]} edges={['bottom']}>
      <ScreenHeader title={t('change_password')} />
      <KeyboardAvoidingView style={styles.fill} behavior={Platform.OS === 'ios' ? 'padding' : undefined}>
        <ScrollView contentContainerStyle={styles.content} keyboardShouldPersistTaps="handled">
          <View style={styles.form}>
            <Field label="Current password">
              <Input leftIcon="material-symbols:lock-rounded" secureTextEntry placeholder="••••••••" value={cur} onChangeText={setCur} />
            </Field>
            <Field label="New password">
              <Input leftIcon="material-symbols:lock-rounded" secureTextEntry placeholder="••••••••" value={next} onChangeText={setNext} />
            </Field>
            <Field label="Confirm new password">
              <Input leftIcon="material-symbols:lock-rounded" secureTextEntry placeholder="••••••••" value={confirm} onChangeText={setConfirm} />
            </Field>
          </View>
          {confirm.length > 0 && next !== confirm ? (
            <AppText variant="caption" color={c.red} style={styles.err}>Passwords don’t match.</AppText>
          ) : null}
          <Button label={t('save')} onPress={() => router.back()} disabled={!valid} style={{ marginTop: spacing.xl }} />
        </ScrollView>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  fill: { flex: 1 },
  content: { padding: spacing.xl },
  form: { gap: spacing.lg },
  err: { marginTop: spacing.sm, marginLeft: spacing.xs },
});
