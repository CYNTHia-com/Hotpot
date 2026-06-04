import React, { useState } from 'react';
import { ScrollView, StyleSheet, TouchableOpacity, View } from 'react-native';
import { useRouter } from 'expo-router';
import { SafeAreaView } from 'react-native-safe-area-context';
import { radii, spacing } from '../theme';
import { useColors } from '../context/ThemeContext';
import { useI18n } from '../context/I18nContext';
import { AppText } from '../components/AppText';
import { Button } from '../components/Button';
import { Icon } from '../components/Icon';
import { ScreenHeader } from '../components/ScreenHeader';
import { useCart } from '../context/CartContext';
import { useOrders } from '../context/OrdersContext';
import { useLocation } from '../context/LocationContext';
import { formatRWF } from '../lib/currency';

type Method = 'card' | 'momo' | 'cash';

export default function Payment() {
  const c = useColors();
  const { t } = useI18n();
  const router = useRouter();
  const { lines, subtotal, deliveryFee, discount, total, clear } = useCart();
  const { placeOrder } = useOrders();
  const { location } = useLocation();
  const [method, setMethod] = useState<Method>('momo');

  const METHODS: { id: Method; label: string; sub: string; icon: string }[] = [
    { id: 'card', label: t('card'), sub: 'Visa, Mastercard', icon: 'material-symbols:credit-card-rounded' },
    { id: 'momo', label: t('mobile_money'), sub: 'MTN / Airtel', icon: 'mdi:cellphone' },
    { id: 'cash', label: t('cash_on_delivery'), sub: 'Pay the rider', icon: 'mdi:cash' },
  ];

  const pay = () => {
    if (lines.length === 0) return;
    const id = placeOrder(lines, { subtotal, deliveryFee, discount, total }, location);
    clear();
    router.replace(`/tracking?id=${id}`);
  };

  return (
    <SafeAreaView style={[styles.fill, { backgroundColor: c.bg }]} edges={['bottom']}>
      <ScreenHeader title={t('payment')} />
      <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={styles.scroll}>
        <AppText variant="cardTitle" style={styles.h}>{t('payment_method')}</AppText>
        <View style={styles.methods}>
          {METHODS.map((m) => {
            const active = method === m.id;
            return (
              <TouchableOpacity
                key={m.id}
                activeOpacity={0.85}
                onPress={() => setMethod(m.id)}
                style={[styles.method, { backgroundColor: c.surface, borderColor: active ? c.red : c.border }]}
              >
                <View style={[styles.iconChip, { backgroundColor: active ? c.redSoft : c.card }]}>
                  <Icon name={m.icon} size={22} color={active ? c.red : c.textBrown} />
                </View>
                <View style={{ flex: 1 }}>
                  <AppText variant="cardTitle">{m.label}</AppText>
                  <AppText variant="caption" color={c.textMuted}>{m.sub}</AppText>
                </View>
                <Icon
                  name={active ? 'material-symbols:check-circle-rounded' : 'material-symbols:add-rounded'}
                  size={22}
                  color={active ? c.red : c.textMuted}
                />
              </TouchableOpacity>
            );
          })}
        </View>

        <View style={[styles.totalCard, { backgroundColor: c.card }]}>
          <AppText variant="body" color={c.textMuted}>{t('total')}</AppText>
          <AppText variant="screenTitle" color={c.red}>{formatRWF(total)}</AppText>
        </View>
      </ScrollView>

      <View style={[styles.footer, { backgroundColor: c.bg, borderTopColor: c.border }]}>
        <Button label={`${t('pay_now')} · ${formatRWF(total)}`} icon="material-symbols:lock-rounded" onPress={pay} />
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  fill: { flex: 1 },
  scroll: { padding: spacing.xl, gap: spacing.md },
  h: {},
  methods: { gap: spacing.md },
  method: { flexDirection: 'row', alignItems: 'center', gap: spacing.md, borderRadius: radii.card, borderWidth: 1.5, padding: spacing.lg },
  iconChip: { width: 44, height: 44, borderRadius: radii.sm, alignItems: 'center', justifyContent: 'center' },
  totalCard: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', borderRadius: radii.card, padding: spacing.lg, marginTop: spacing.sm },
  footer: { padding: spacing.xl, borderTopWidth: StyleSheet.hairlineWidth },
});
