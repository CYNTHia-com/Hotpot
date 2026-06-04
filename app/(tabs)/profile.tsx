import React from 'react';
import { Image, ScrollView, StyleSheet, View } from 'react-native';
import { useRouter } from 'expo-router';
import { SafeAreaView } from 'react-native-safe-area-context';
import { radii, spacing } from '../../theme';
import { useColors } from '../../context/ThemeContext';
import { useI18n } from '../../context/I18nContext';
import { AppText } from '../../components/AppText';
import { Button } from '../../components/Button';
import { Icon } from '../../components/Icon';
import { ListRow } from '../../components/ListRow';
import { ThemeToggle } from '../../components/ThemeToggle';
import { useAuth, avatarSource } from '../../context/AuthContext';
import { roleLabel } from '../../lib/roleRoutes';

export default function ProfileScreen() {
  const c = useColors();
  const { t } = useI18n();
  const router = useRouter();
  const { user, isLoggedIn, logout } = useAuth();

  if (!isLoggedIn) {
    return (
      <SafeAreaView style={[styles.fill, { backgroundColor: c.bg }]} edges={['top']}>
        <View style={styles.signedOut}>
          <View style={[styles.signedOutBadge, { backgroundColor: c.redSoft }]}>
            <Icon name="material-symbols:person-rounded" size={44} color={c.red} />
          </View>
          <AppText variant="sectionTitle">{t('welcome_back')}</AppText>
          <AppText variant="body" color={c.textMuted} style={{ textAlign: 'center' }}>{t('sign_in_sub')}</AppText>
          <Button label={t('sign_in')} onPress={() => router.push('/(auth)/login')} style={{ marginTop: spacing.sm }} />
        </View>
      </SafeAreaView>
    );
  }

  return (
    <SafeAreaView style={[styles.fill, { backgroundColor: c.bg }]} edges={['top']}>
      <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={styles.scroll}>
        {/* Header */}
        <View style={styles.headerRow}>
          <AppText variant="screenTitle">{t('profile')}</AppText>
          <ThemeToggle />
        </View>
        <View style={[styles.profileCard, { backgroundColor: c.surface, borderColor: c.border }]}>
          <Image source={avatarSource(user)} style={styles.avatar} />
          <View style={{ flex: 1, gap: 4 }}>
            <AppText variant="cardTitle">{user!.full_name}</AppText>
            <AppText variant="caption" color={c.textMuted}>{user!.email ?? user!.phone_number}</AppText>
            <View style={[styles.rolePill, { backgroundColor: c.redSoft }]}>
              <AppText variant="badge" color={c.red}>{roleLabel(user!.role)}</AppText>
            </View>
          </View>
          <Button label={t('edit_profile')} variant="outline" fullWidth={false} onPress={() => router.push('/edit-profile')} />
        </View>

        <Section>
          <ListRow icon="mdi:receipt-text" label={t('my_orders')} onPress={() => router.push('/(tabs)/orders')} />
          <ListRow icon="material-symbols:favorite-rounded" label={t('favorites')} onPress={() => router.push('/favorites')} />
          <ListRow icon="material-symbols:credit-card-rounded" label={t('payment_methods')} onPress={() => router.push('/settings')} />
          <ListRow icon="material-symbols:notifications-rounded" label={t('notifications')} onPress={() => router.push('/notifications')} />
        </Section>

        <Section>
          <ListRow icon="material-symbols:gift-rounded" label={t('refer_earn')} onPress={() => router.push('/referral')} />
          <ListRow icon="material-symbols:language-rounded" label={t('settings')} onPress={() => router.push('/settings')} />
          <ListRow icon="material-symbols:help-rounded" label={t('help_support')} onPress={() => router.push('/help')} />
          <ListRow icon="material-symbols:shield-rounded" label={t('privacy_policy')} onPress={() => router.push('/privacy-policy')} />
          <ListRow icon="material-symbols:description-rounded" label={t('terms_of_service')} onPress={() => router.push('/terms-of-service')} />
        </Section>

        <Section>
          <ListRow icon="material-symbols:logout-rounded" label={t('logout')} danger onPress={() => { logout(); router.replace('/(tabs)/home'); }} />
        </Section>
      </ScrollView>
    </SafeAreaView>
  );
}

function Section({ children }: { children: React.ReactNode }) {
  return <View style={styles.section}>{children}</View>;
}

const styles = StyleSheet.create({
  fill: { flex: 1 },
  scroll: { paddingHorizontal: spacing.xl, paddingBottom: spacing.xxxl },
  headerRow: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', paddingTop: spacing.sm, paddingBottom: spacing.md },
  profileCard: { flexDirection: 'row', alignItems: 'center', gap: spacing.md, borderRadius: radii.cardLg, borderWidth: 1, padding: spacing.lg, marginBottom: spacing.lg },
  avatar: { width: 56, height: 56, borderRadius: radii.pill },
  rolePill: { alignSelf: 'flex-start', paddingHorizontal: spacing.sm, paddingVertical: 2, borderRadius: radii.pill, marginTop: 2 },
  section: { gap: spacing.sm, marginBottom: spacing.lg },
  signedOut: { flex: 1, alignItems: 'center', justifyContent: 'center', gap: spacing.md, padding: spacing.xxl },
  signedOutBadge: { width: 96, height: 96, borderRadius: radii.pill, alignItems: 'center', justifyContent: 'center', marginBottom: spacing.sm },
});
