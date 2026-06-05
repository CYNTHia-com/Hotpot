import React from 'react';
import { Image, ScrollView, StyleSheet, View } from 'react-native';
import { useRouter } from 'expo-router';
import { SafeAreaView } from 'react-native-safe-area-context';
import { fonts, radii, spacing } from '../theme';
import { useColors } from '../context/ThemeContext';
import { useI18n } from '../context/I18nContext';
import { AppText } from '../components/AppText';
import { Button } from '../components/Button';
import { Icon } from '../components/Icon';
import { ScreenHeader } from '../components/ScreenHeader';
import { useCart } from '../context/CartContext';
import { useLocation } from '../context/LocationContext';
import { useAuth } from '../context/AuthContext';
import { formatRWF } from '../lib/currency';

export default function Checkout() {
  const c = useColors();
  const { t } = useI18n();
  const router = useRouter();
  const { lines, subtotal, tax, deliveryFee, discount, total } = useCart();
  const { location } = useLocation();
  const { user } = useAuth();

  return (
    <SafeAreaView style={[styles.fill, { backgroundColor: c.bg }]} edges={['bottom']}>
      <ScreenHeader title={t('checkout')} />
      <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={styles.scroll}>
        {/* Delivery to */}
        <AppText variant="cardTitle" style={styles.h}>{t('delivery_details')}</AppText>
        <View style={[styles.card, { backgroundColor: c.surface, borderColor: c.border }]}>
          <View style={[styles.iconChip, { backgroundColor: c.redSoft }]}>
            <Icon name="material-symbols:location-on-rounded" size={20} color={c.red} />
          </View>
          <View style={{ flex: 1 }}>
            <AppText variant="bodyMd">{user?.full_name ?? 'Guest'}</AppText>
            <AppText variant="caption" color={c.textMuted}>{location}</AppText>
            {user?.phone_number ? <AppText variant="caption" color={c.textMuted}>{user.phone_number}</AppText> : null}
          </View>
        </View>

        {/* Items */}
        <AppText variant="cardTitle" style={styles.h}>{t('order_summary')}</AppText>
        <View style={[styles.card, styles.itemsCard, { backgroundColor: c.surface, borderColor: c.border }]}>
          {lines.map((l) => (
            <View key={l.item.id} style={styles.itemRow}>
              <Image source={l.item.image} style={styles.thumb} resizeMode="cover" />
              <View style={{ flex: 1 }}>
                <AppText variant="bodyMd" numberOfLines={1}>{l.item.name}</AppText>
                <AppText variant="caption" color={c.textMuted}>x{l.qty}</AppText>
              </View>
              <AppText variant="bodyMd" color={c.textDark}>{formatRWF(l.item.price * l.qty)}</AppText>
            </View>
          ))}
        </View>

        {/* Totals */}
        <View style={[styles.summary, { backgroundColor: c.card }]}>
          <Row label={t('subtotal')} value={formatRWF(subtotal)} />
          <Row label={`Tax`} value={`18%`} />
          {discount > 0 ? <Row label={t('discount')} value={`- ${formatRWF(discount)}`} accent /> : null}
          <Row label={t('delivery_fee')} value={deliveryFee === 0 ? t('free') : formatRWF(deliveryFee)} />
          <View style={[styles.divider, { backgroundColor: c.border }]} />
          <Row label={t('total')} value={formatRWF(total)} bold />
        </View>
      </ScrollView>

      <View style={[styles.footer, { backgroundColor: c.bg, borderTopColor: c.border }]}>
        <Button label={t('proceed_to_payment')} icon="material-symbols:credit-card-rounded" onPress={() => router.push('/payment')} />
      </View>
    </SafeAreaView>
  );
}

function Row({ label, value, bold, accent }: { label: string; value: string; bold?: boolean; accent?: boolean }) {
  const c = useColors();
  return (
    <View style={styles.row}>
      <AppText variant={bold ? 'cardTitle' : 'body'} color={bold ? c.textDark : c.textMuted}>{label}</AppText>
      <AppText style={{ fontFamily: bold ? fonts.extrabold : fonts.semibold, fontSize: bold ? 18 : 14 }} color={accent ? c.green : bold ? c.red : c.textDark}>{value}</AppText>
    </View>
  );
}

const styles = StyleSheet.create({
  fill: { flex: 1 },
  scroll: { padding: spacing.xl, gap: spacing.md },
  h: { marginTop: spacing.sm },
  card: { flexDirection: 'row', alignItems: 'center', gap: spacing.md, borderRadius: radii.card, borderWidth: 1, padding: spacing.lg },
  iconChip: { width: 38, height: 38, borderRadius: radii.sm, alignItems: 'center', justifyContent: 'center' },
  itemsCard: { flexDirection: 'column', alignItems: 'stretch', gap: spacing.md },
  itemRow: { flexDirection: 'row', alignItems: 'center', gap: spacing.md },
  thumb: { width: 48, height: 48, borderRadius: radii.sm },
  summary: { borderRadius: radii.card, padding: spacing.lg, gap: spacing.sm, marginTop: spacing.sm },
  row: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' },
  divider: { height: 1, marginVertical: spacing.xs },
  footer: { padding: spacing.xl, borderTopWidth: StyleSheet.hairlineWidth },
});
