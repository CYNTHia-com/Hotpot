import React from 'react';
import { ScrollView, Share, StyleSheet, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { LinearGradient } from 'expo-linear-gradient';
import { fonts, radii, spacing } from '../theme';
import { useColors } from '../context/ThemeContext';
import { useI18n } from '../context/I18nContext';
import { useAuth } from '../context/AuthContext';
import { AppText } from '../components/AppText';
import { Button } from '../components/Button';
import { Icon } from '../components/Icon';
import { ScreenHeader } from '../components/ScreenHeader';

export default function Referral() {
  const c = useColors();
  const { t } = useI18n();
  const { user } = useAuth();

  const code = `HOTPOT-${(user?.full_name ?? 'PAOLA').split(' ')[0].toUpperCase()}`;
  const share = () => Share.share({ message: `Get 2,000 RWF off your first HotPot order! Use my code ${code} 🍕` }).catch(() => {});

  const STEPS = [
    { icon: 'material-symbols:share-rounded', title: 'Share your code', body: 'Send your invite code to friends.' },
    { icon: 'material-symbols:person-rounded', title: 'They order', body: 'Your friend gets 2,000 RWF off their first order.' },
    { icon: 'material-symbols:gift-rounded', title: 'You earn', body: 'You get 2,000 RWF credit when they check out.' },
  ];

  return (
    <SafeAreaView style={[styles.fill, { backgroundColor: c.bg }]} edges={['bottom']}>
      <ScreenHeader title={t('refer_earn')} />
      <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={styles.scroll}>
        <LinearGradient colors={c.orangeGradient} start={{ x: 0, y: 0 }} end={{ x: 0, y: 1 }} style={styles.hero}>
          <Icon name="material-symbols:gift-rounded" size={44} color={c.white} />
          <AppText style={styles.heroTitle}>Give 2,000, Get 2,000 RWF</AppText>
          <AppText style={styles.heroSub}>Invite friends to HotPot and you both win.</AppText>
        </LinearGradient>

        <View style={[styles.codeBox, { backgroundColor: c.surface, borderColor: c.red }]}>
          <View>
            <AppText variant="caption" color={c.textMuted}>Your invite code</AppText>
            <AppText style={[styles.code, { color: c.textDark }]}>{code}</AppText>
          </View>
          <Icon name="material-symbols:copy-rounded" size={22} color={c.red} />
        </View>

        <Button label="Share invite" icon="material-symbols:share-rounded" onPress={share} style={{ marginTop: spacing.md }} />

        <AppText variant="sectionTitle" style={{ marginTop: spacing.xl, marginBottom: spacing.md }}>How it works</AppText>
        <View style={{ gap: spacing.md }}>
          {STEPS.map((s, i) => (
            <View key={s.title} style={[styles.step, { backgroundColor: c.surface, borderColor: c.border }]}>
              <View style={[styles.stepNum, { backgroundColor: c.redSoft }]}>
                <Icon name={s.icon} size={20} color={c.red} />
              </View>
              <View style={{ flex: 1 }}>
                <AppText variant="cardTitle">{i + 1}. {s.title}</AppText>
                <AppText variant="caption" color={c.textMuted}>{s.body}</AppText>
              </View>
            </View>
          ))}
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  fill: { flex: 1 },
  scroll: { padding: spacing.xl },
  hero: { borderRadius: radii.feature, padding: spacing.xxl, alignItems: 'center', gap: spacing.sm },
  heroTitle: { fontFamily: fonts.extrabold, fontSize: 22, color: '#FFFFFF', textAlign: 'center' },
  heroSub: { fontFamily: fonts.regular, fontSize: 13, color: 'rgba(255,255,255,0.9)', textAlign: 'center' },
  codeBox: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', borderRadius: radii.card, borderWidth: 1.5, borderStyle: 'dashed', padding: spacing.lg, marginTop: spacing.lg },
  code: { fontFamily: fonts.extrabold, fontSize: 22, letterSpacing: 1 },
  step: { flexDirection: 'row', alignItems: 'center', gap: spacing.md, borderRadius: radii.card, borderWidth: 1, padding: spacing.lg },
  stepNum: { width: 40, height: 40, borderRadius: radii.sm, alignItems: 'center', justifyContent: 'center' },
});
