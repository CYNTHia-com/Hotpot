import React, { useState } from 'react';
import { Image, KeyboardAvoidingView, Platform, ScrollView, StyleSheet, TouchableOpacity, View } from 'react-native';
import { useRouter } from 'expo-router';
import { SafeAreaView } from 'react-native-safe-area-context';
import * as ImagePicker from 'expo-image-picker';
import { radii, spacing } from '../theme';
import { useColors } from '../context/ThemeContext';
import { useI18n } from '../context/I18nContext';
import { AppText } from '../components/AppText';
import { Button } from '../components/Button';
import { Input } from '../components/Input';
import { Icon } from '../components/Icon';
import { ScreenHeader } from '../components/ScreenHeader';
import { Field } from './(auth)/login';
import { useAuth, avatarSource } from '../context/AuthContext';

export default function EditProfile() {
  const c = useColors();
  const { t } = useI18n();
  const router = useRouter();
  const { user, updateProfile } = useAuth();

  const [name, setName] = useState(user?.full_name ?? '');
  const [email, setEmail] = useState(user?.email ?? '');
  const [phone, setPhone] = useState(user?.phone_number ?? '');
  const [avatarUri, setAvatarUri] = useState<string | null>(user?.profile_image ?? null);

  const pickAvatar = async () => {
    const res = await ImagePicker.launchImageLibraryAsync({
      mediaTypes: ImagePicker.MediaTypeOptions.Images,
      allowsEditing: true,
      aspect: [1, 1],
      quality: 0.7,
    });
    if (!res.canceled && res.assets[0]) setAvatarUri(res.assets[0].uri);
  };

  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const save = async () => {
    setLoading(true);
    setError(null);
    try {
      await updateProfile({
        full_name: name.trim(),
        email: email.trim() || null,
        phone_number: phone.trim(),
        profile_image: avatarUri,
      });
      router.back();
    } catch (e: any) {
      setError(e?.message ?? 'Failed to update profile. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  const avatar = avatarUri ? { uri: avatarUri } : avatarSource(user);

  return (
    <SafeAreaView style={[styles.fill, { backgroundColor: c.bg }]} edges={['bottom']}>
      <ScreenHeader title={t('edit_profile')} />
      <KeyboardAvoidingView style={styles.fill} behavior={Platform.OS === 'ios' ? 'padding' : undefined}>
        <ScrollView contentContainerStyle={styles.content} keyboardShouldPersistTaps="handled">
          <TouchableOpacity onPress={pickAvatar} activeOpacity={0.8} style={styles.avatarWrap}>
            <Image source={avatar} style={styles.avatar} />
            <View style={[styles.avatarBadge, { backgroundColor: c.red, borderColor: c.bg }]}>
              <Icon name="material-symbols:edit-rounded" size={16} color={c.onBrand} />
            </View>
          </TouchableOpacity>

          <View style={styles.form}>
            <Field label={t('full_name')}>
              <Input leftIcon="material-symbols:person-rounded" value={name} onChangeText={setName} />
            </Field>
            <Field label={t('email')}>
              <Input leftIcon="material-symbols:mail-rounded" autoCapitalize="none" keyboardType="email-address" value={email} onChangeText={setEmail} />
            </Field>
            <Field label={t('phone')}>
              <Input leftIcon="material-symbols:call-rounded" keyboardType="phone-pad" value={phone} onChangeText={setPhone} />
            </Field>
          </View>

          <Button label={t('save')} onPress={save} loading={loading} disabled={loading} style={{ marginTop: spacing.xl }} />
          {error ? <AppText variant="caption" color={c.red} style={{ textAlign: 'center', marginTop: spacing.sm }}>{error}</AppText> : null}
        </ScrollView>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  fill: { flex: 1 },
  content: { padding: spacing.xl },
  avatarWrap: { alignSelf: 'center', marginBottom: spacing.xl },
  avatar: { width: 104, height: 104, borderRadius: radii.pill },
  avatarBadge: { position: 'absolute', bottom: 0, right: 0, width: 32, height: 32, borderRadius: radii.pill, borderWidth: 3, alignItems: 'center', justifyContent: 'center' },
  form: { gap: spacing.lg },
});
