import React, { useState } from 'react';
import { ScrollView, StyleSheet, TouchableOpacity, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { radii, spacing } from '../theme';
import { useColors } from '../context/ThemeContext';
import { useI18n } from '../context/I18nContext';
import { AppText } from '../components/AppText';
import { Icon } from '../components/Icon';
import { ListRow } from '../components/ListRow';
import { ScreenHeader } from '../components/ScreenHeader';

const FAQ = [
  { q: 'How do I track my order?', a: 'Open the Orders tab and tap “Track Order” on any active order to see the live map and progress timeline.' },
  { q: 'Which payment methods are supported?', a: 'You can pay with Card, Mobile Money (MTN/Airtel), or Cash on Delivery at checkout.' },
  { q: 'How do I apply a promo code?', a: 'In your cart, enter the code in the Promo code field and tap Apply Coupon. Try HOTPOT10 or FREESHIP.' },
  { q: 'Can I change my delivery address?', a: 'Yes — tap your location at the top of the Home screen, or change it from the cart before checkout.' },
];

export default function Help() {
  const c = useColors();
  const { t } = useI18n();
  const [open, setOpen] = useState<number | null>(0);

  return (
    <SafeAreaView style={[styles.fill, { backgroundColor: c.bg }]} edges={['bottom']}>
      <ScreenHeader title={t('help_support')} />
      <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={styles.scroll}>
        <AppText variant="caption" color={c.textMuted} style={styles.label}>FREQUENTLY ASKED</AppText>
        <View style={{ gap: spacing.sm }}>
          {FAQ.map((f, i) => {
            const isOpen = open === i;
            return (
              <TouchableOpacity
                key={f.q}
                activeOpacity={0.85}
                onPress={() => setOpen(isOpen ? null : i)}
                style={[styles.faq, { backgroundColor: c.surface, borderColor: c.border }]}
              >
                <View style={styles.faqHead}>
                  <AppText variant="cardTitle" style={{ flex: 1 }}>{f.q}</AppText>
                  <Icon name={isOpen ? 'material-symbols:remove-rounded' : 'material-symbols:add-rounded'} size={20} color={c.red} />
                </View>
                {isOpen ? <AppText variant="body" color={c.textMuted} style={styles.faqBody}>{f.a}</AppText> : null}
              </TouchableOpacity>
            );
          })}
        </View>

        <AppText variant="caption" color={c.textMuted} style={[styles.label, { marginTop: spacing.xl }]}>CONTACT US</AppText>
        <View style={{ gap: spacing.sm }}>
          <ListRow icon="material-symbols:call-rounded" label="Call support" value="+250 788 000 000" />
          <ListRow icon="material-symbols:mail-rounded" label="Email us" value="help@hotpot.rw" />
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  fill: { flex: 1 },
  scroll: { padding: spacing.xl },
  label: { textTransform: 'uppercase', letterSpacing: 0.5, marginLeft: spacing.xs, marginBottom: spacing.sm },
  faq: { borderRadius: radii.card, borderWidth: 1, padding: spacing.lg },
  faqHead: { flexDirection: 'row', alignItems: 'center', gap: spacing.sm },
  faqBody: { marginTop: spacing.sm, lineHeight: 21 },
});
