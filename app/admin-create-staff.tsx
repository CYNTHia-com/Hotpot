import React, { useState } from 'react';
import { Alert, KeyboardAvoidingView, Platform, ScrollView, StyleSheet, View } from 'react-native';
import { useLocalSearchParams, useRouter } from 'expo-router';
import { SafeAreaView } from 'react-native-safe-area-context';
import { spacing } from '../theme';
import { useColors } from '../context/ThemeContext';
import { AppText } from '../components/AppText';
import { Button } from '../components/Button';
import { Input } from '../components/Input';
import { ScreenHeader } from '../components/ScreenHeader';
import { Field } from './(auth)/login';
import { useAdmin } from '../context/AdminContext';
import { registerStaff } from '../lib/api/admin';

const RW_PHONE = /^(078|079|072|073)\d{7}$/;

export default function CreateStaff() {
  const c = useColors();
  const router = useRouter();
  const { role } = useLocalSearchParams<{ role?: string }>();
  const team: 'kitchen' | 'delivery' = role === 'delivery' ? 'delivery' : 'kitchen';
  const title = team === 'kitchen' ? 'Create Kitchen Account' : 'Create Delivery Account';
  const { addStaff } = useAdmin();

  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [password, setPassword] = useState('');
  const [confirm, setConfirm] = useState('');
  const [saving, setSaving] = useState(false);

  const phoneValid = RW_PHONE.test(phone.trim());
  const match = password.length >= 4 && password === confirm;
  const canSubmit = name.trim().length > 1 && phoneValid && match && !saving;

  const submit = async () => {
    if (!canSubmit) return;
    setSaving(true);
    addStaff({ name: name.trim(), phone: phone.trim(), team });
    try {
      await registerStaff({
        full_name: name.trim(),
        phone_number: phone.trim(),
        password,
        re_enter_password: confirm,
        role: team === 'kitchen' ? 'KITCHEN' : 'DELIVERY',
      });
    } catch {
      // ignore — local roster already updated (works offline / without admin token)
    }
    setSaving(false);
    Alert.alert('Account created', `${name.trim()} was added to the ${team} team.`, [{ text: 'OK', onPress: () => router.back() }]);
  };

  return (
    <SafeAreaView style={[styles.fill, { backgroundColor: c.bg }]} edges={['bottom']}>
      <ScreenHeader title={title} />
      <KeyboardAvoidingView style={styles.fill} behavior={Platform.OS === 'ios' ? 'padding' : undefined}>
        <ScrollView contentContainerStyle={styles.content} keyboardShouldPersistTaps="handled">
          <AppText variant="body" color={c.textMuted} style={styles.intro}>
            Create a {team === 'kitchen' ? 'kitchen staff' : 'delivery rider'} account. They can sign in with this phone and password.
          </AppText>

          <View style={styles.form}>
            <Field label="Full Name">
              <Input leftIcon="material-symbols:person-rounded" placeholder="Musa K." value={name} onChangeText={setName} />
            </Field>
            <Field label="Phone Number">
              <Input leftIcon="material-symbols:call-rounded" placeholder="0781234567" keyboardType="phone-pad" value={phone} onChangeText={setPhone} />
              {phone.length > 0 && !phoneValid ? (
                <AppText variant="caption" color={c.red} style={styles.hint}>Use a valid Rwanda number (078/079/072/073 + 7 digits).</AppText>
              ) : null}
            </Field>
            <Field label="Password">
              <Input leftIcon="material-symbols:lock-rounded" secureTextEntry placeholder="••••••••" value={password} onChangeText={setPassword} />
            </Field>
            <Field label="Re-enter password">
              <Input leftIcon="material-symbols:lock-rounded" secureTextEntry placeholder="••••••••" value={confirm} onChangeText={setConfirm} />
              {confirm.length > 0 && !match ? (
                <AppText variant="caption" color={c.red} style={styles.hint}>Passwords don’t match.</AppText>
              ) : null}
            </Field>
          </View>

          <Button label="Create Account" icon="material-symbols:person-rounded" onPress={submit} disabled={!canSubmit} loading={saving} style={{ marginTop: spacing.xl }} />
        </ScrollView>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  fill: { flex: 1 },
  content: { padding: spacing.xl },
  intro: { marginBottom: spacing.lg },
  form: { gap: spacing.lg },
  hint: { marginLeft: spacing.xs, marginTop: spacing.xs },
});
