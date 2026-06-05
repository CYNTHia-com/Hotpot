import React, { useState } from 'react';
import { Image, ScrollView, StyleSheet, TouchableOpacity, View } from 'react-native';
import { useRouter } from 'expo-router';
import { SafeAreaView } from 'react-native-safe-area-context';
import { fonts, radii, spacing } from '../../theme';
import { useColors } from '../../context/ThemeContext';
import { useI18n } from '../../context/I18nContext';
import { AppText } from '../../components/AppText';
import { Button } from '../../components/Button';
import { Icon } from '../../components/Icon';
import { Input } from '../../components/Input';
import { QtyStepper } from '../../components/QtyStepper';
import { useCart } from '../../context/CartContext';
import { useLocation } from '../../context/LocationContext';
import { formatRWF } from '../../lib/currency';

export default function CartScreen() {
  const c = useColors();
  const { t } = useI18n();
  const router = useRouter();
  const { lines, setQty, remove, subtotal, tax, deliveryFee, discount, total, applyCoupon, appliedCoupon } = useCart();
  const { location } = useLocation();
  const [code, setCode] = useState('');
  const [couponMsg, setCouponMsg] = useState<{ ok: boolean; text: string } | null>(null);

  const onApply = () => {
    if (!code.trim()) return;
    const ok = applyCoupon(code);
    setCouponMsg({ ok, text: ok ? t('coupon_applied') : t('invalid_coupon') });
  };

  if (lines.length === 0) {
    return (
      <SafeAreaView style={[styles.fill, { backgroundColor: c.bg }]} edges={['top']}>
        <View style={styles.headerRow}><AppText variant="screenTitle">{t('your_cart')}</AppText></View>
        <View style={styles.empty}>
          <View style={[styles.emptyBadge, { backgroundColor: c.redSoft }]}>
            <Icon name="material-symbols:shopping-cart-outline-rounded" size={40} color={c.red} />
          </View>
          <AppText variant="sectionTitle">{t('cart_empty')}</AppText>
          <AppText variant="body" color={c.textMuted} style={{ textAlign: 'center' }}>{t('cart_empty_sub')}</AppText>
          <Button label={t('browse_menu')} fullWidth={false} onPress={() => router.push('/(tabs)/home')} style={{ marginTop: spacing.sm }} />
        </View>
      </SafeAreaView>
    );
  }

  return (
    <SafeAreaView style={[styles.fill, { backgroundColor: c.bg }]} edges={['top']}>
      <View style={styles.headerRow}><AppText variant="screenTitle">{t('your_cart')}</AppText></View>

      <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={styles.scroll}>
        {/* Items */}
        <View style={styles.section}>
          {lines.map((l) => (
            <View key={l.item.id} style={[styles.itemRow, { backgroundColor: c.surface, borderColor: c.border }]}>
              <Image source={l.item.image} style={styles.thumb} resizeMode="cover" />
              <View style={styles.itemBody}>
                <View style={styles.itemTop}>
                  <AppText variant="cardTitle" numberOfLines={1} style={{ flex: 1 }}>{l.item.name}</AppText>
                  <TouchableOpacity onPress={() => remove(l.item.id)} hitSlop={8}>
                    <Icon name="material-symbols:close-rounded" size={18} color={c.textMuted} />
                  </TouchableOpacity>
                </View>
                <View style={styles.itemBottom}>
                  <AppText variant="price" color={c.red}>{formatRWF(l.item.price * l.qty)}</AppText>
                  <QtyStepper value={l.qty} size="sm" onChange={(n) => setQty(l.item.id, n)} min={1} />
                </View>
              </View>
            </View>
          ))}
        </View>

        {/* Promo code */}
        <View style={styles.section}>
          <AppText variant="cardTitle" style={styles.label}>{t('promo_code')}</AppText>
          <View style={styles.promoRow}>
            <Input
              placeholder="HOTPOT10"
              autoCapitalize="characters"
              value={code}
              onChangeText={(v) => { setCode(v); setCouponMsg(null); }}
              containerStyle={{ flex: 1 }}
            />
            <Button label={t('apply_coupon')} fullWidth={false} variant="solid" onPress={onApply} />
          </View>
          {couponMsg ? (
            <AppText variant="caption" color={couponMsg.ok ? c.green : c.red} style={styles.couponMsg}>
              {couponMsg.text}{couponMsg.ok && appliedCoupon ? ` (${appliedCoupon})` : ''}
            </AppText>
          ) : null}
        </View>

        {/* Delivery details */}
        <View style={styles.section}>
          <AppText variant="cardTitle" style={styles.label}>{t('delivery_details')}</AppText>
          <View style={[styles.addressCard, { backgroundColor: c.surface, borderColor: c.border }]}>
            <View style={[styles.addrIcon, { backgroundColor: c.redSoft }]}>
              <Icon name="material-symbols:location-on-rounded" size={20} color={c.red} />
            </View>
            <View style={{ flex: 1 }}>
              <AppText variant="bodyMd">{t('deliver_to')}</AppText>
              <AppText variant="caption" color={c.textMuted}>{location}</AppText>
            </View>
            <Icon name="material-symbols:chevron-right-rounded" size={20} color={c.textMuted} />
          </View>
        </View>

        {/* Summary */}
        <View style={[styles.summary, { backgroundColor: c.card }]}>
          <SummaryRow label={t('subtotal')} value={formatRWF(subtotal)} />
          <SummaryRow label="Tax" value="18%" />
          {discount > 0 ? <SummaryRow label={t('discount')} value={`- ${formatRWF(discount)}`} accent /> : null}
          <SummaryRow label={t('delivery_fee')} value={deliveryFee === 0 ? t('free') : formatRWF(deliveryFee)} />
          <View style={[styles.divider, { backgroundColor: c.border }]} />
          <SummaryRow label={t('total')} value={formatRWF(total)} bold />
        </View>
      </ScrollView>

      <View style={[styles.footer, { backgroundColor: c.bg, borderTopColor: c.border }]}>
        <Button label={`${t('checkout')} · ${formatRWF(total)}`} onPress={() => router.push('/checkout')} />
      </View>
    </SafeAreaView>
  );
}

function SummaryRow({ label, value, bold, accent }: { label: string; value: string; bold?: boolean; accent?: boolean }) {
  const c = useColors();
  return (
    <View style={styles.summaryRow}>
      <AppText variant={bold ? 'cardTitle' : 'body'} color={bold ? c.textDark : c.textMuted}>{label}</AppText>
      <AppText
        style={{ fontFamily: bold ? fonts.extrabold : fonts.semibold, fontSize: bold ? 18 : 14 }}
        color={accent ? c.green : bold ? c.red : c.textDark}
      >
        {value}
      </AppText>
    </View>
  );
}

const styles = StyleSheet.create({
  fill: { flex: 1 },
  headerRow: { paddingHorizontal: spacing.xl, paddingTop: spacing.sm, paddingBottom: spacing.md },
  scroll: { paddingHorizontal: spacing.xl, paddingBottom: spacing.xl, gap: spacing.xl },
  section: { gap: spacing.md },
  label: {},
  itemRow: { flexDirection: 'row', gap: spacing.md, borderRadius: radii.card, borderWidth: 1, padding: spacing.md },
  thumb: { width: 72, height: 72, borderRadius: radii.input },
  itemBody: { flex: 1, justifyContent: 'space-between' },
  itemTop: { flexDirection: 'row', alignItems: 'center', gap: spacing.sm },
  itemBottom: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between' },
  promoRow: { flexDirection: 'row', alignItems: 'center', gap: spacing.sm },
  couponMsg: { marginLeft: spacing.xs },
  addressCard: { flexDirection: 'row', alignItems: 'center', gap: spacing.md, borderRadius: radii.card, borderWidth: 1, padding: spacing.lg },
  addrIcon: { width: 38, height: 38, borderRadius: radii.sm, alignItems: 'center', justifyContent: 'center' },
  summary: { borderRadius: radii.card, padding: spacing.lg, gap: spacing.sm },
  summaryRow: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' },
  divider: { height: 1, marginVertical: spacing.xs },
  footer: { padding: spacing.xl, borderTopWidth: StyleSheet.hairlineWidth },
  empty: { flex: 1, alignItems: 'center', justifyContent: 'center', gap: spacing.md, padding: spacing.xxl },
  emptyBadge: { width: 96, height: 96, borderRadius: radii.pill, alignItems: 'center', justifyContent: 'center', marginBottom: spacing.sm },
});
