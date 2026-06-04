import React, { useMemo, useState } from 'react';
import { ScrollView, StyleSheet, TouchableOpacity, View } from 'react-native';
import { useRouter } from 'expo-router';
import { SafeAreaView } from 'react-native-safe-area-context';
import { radii, spacing } from '../../theme';
import { useColors } from '../../context/ThemeContext';
import { useI18n } from '../../context/I18nContext';
import { AppText } from '../../components/AppText';
import { Icon } from '../../components/Icon';
import { Input } from '../../components/Input';
import { MenuRow } from '../../components/MenuRow';
import { ViewBasketBar } from '../../components/ViewBasketBar';
import { MENU, CATEGORIES } from '../../data/menu';
import { useGuardedCart } from '../../lib/useGuardedCart';

const SUGGESTIONS = ['Pizza', 'Shawarma', 'Burger', 'Chips', 'Chicken'];

export default function SearchScreen() {
  const c = useColors();
  const { t } = useI18n();
  const router = useRouter();
  const { guardedAdd } = useGuardedCart();
  const [q, setQ] = useState('');

  const results = useMemo(() => {
    const term = q.trim().toLowerCase();
    if (!term) return [];
    return MENU.filter(
      (m) =>
        m.name.toLowerCase().includes(term) ||
        m.description.toLowerCase().includes(term) ||
        m.category.toLowerCase().includes(term),
    );
  }, [q]);

  return (
    <SafeAreaView style={[styles.fill, { backgroundColor: c.bg }]} edges={['top']}>
      <View style={styles.header}>
        <Input
          leftIcon="material-symbols:search-rounded"
          placeholder={t('search_placeholder')}
          value={q}
          onChangeText={setQ}
          autoFocus
          rightElement={
            q.length > 0 ? (
              <TouchableOpacity onPress={() => setQ('')} hitSlop={8}>
                <Icon name="material-symbols:close-rounded" size={18} color={c.textMuted} />
              </TouchableOpacity>
            ) : undefined
          }
        />
      </View>

      <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={styles.scroll} keyboardShouldPersistTaps="handled">
        {q.trim().length === 0 ? (
          <View style={styles.suggestWrap}>
            <AppText variant="cardTitle" style={styles.h}>Popular searches</AppText>
            <View style={styles.chips}>
              {SUGGESTIONS.map((s) => (
                <TouchableOpacity key={s} onPress={() => setQ(s)} style={[styles.chip, { backgroundColor: c.card, borderColor: c.border }]}>
                  <AppText variant="caption" color={c.textBrown}>{s}</AppText>
                </TouchableOpacity>
              ))}
            </View>

            <AppText variant="cardTitle" style={[styles.h, { marginTop: spacing.xl }]}>{t('categories')}</AppText>
            <View style={styles.catGrid}>
              {CATEGORIES.map((cat) => (
                <TouchableOpacity
                  key={cat.id}
                  onPress={() => router.push(`/category/${cat.id}`)}
                  style={[styles.catTile, { backgroundColor: c.surface, borderColor: c.border }]}
                  activeOpacity={0.85}
                >
                  <Icon name={cat.icon} size={24} color={c.red} />
                  <AppText variant="bodyMd">{cat.name}</AppText>
                </TouchableOpacity>
              ))}
            </View>
          </View>
        ) : results.length === 0 ? (
          <View style={styles.empty}>
            <Icon name="material-symbols:search-rounded" size={40} color={c.textMuted} />
            <AppText variant="body" color={c.textMuted}>No results for “{q}”.</AppText>
          </View>
        ) : (
          <View style={styles.results}>
            <AppText variant="caption" color={c.textMuted} style={styles.count}>
              {results.length} result{results.length === 1 ? '' : 's'}
            </AppText>
            {results.map((item) => (
              <MenuRow key={item.id} item={item} onPress={() => router.push(`/product/${item.id}`)} onAdd={() => guardedAdd(item)} />
            ))}
          </View>
        )}
      </ScrollView>

      <ViewBasketBar onPress={() => router.push('/(tabs)/cart')} />
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  fill: { flex: 1 },
  header: { paddingHorizontal: spacing.xl, paddingTop: spacing.sm, paddingBottom: spacing.md },
  scroll: { paddingHorizontal: spacing.xl, paddingBottom: 120 },
  h: {},
  suggestWrap: { gap: spacing.md },
  chips: { flexDirection: 'row', flexWrap: 'wrap', gap: spacing.sm },
  chip: { paddingHorizontal: spacing.md, paddingVertical: spacing.sm, borderRadius: radii.pill, borderWidth: 1 },
  catGrid: { flexDirection: 'row', flexWrap: 'wrap', gap: spacing.md },
  catTile: { width: '47%', flexDirection: 'row', alignItems: 'center', gap: spacing.sm, borderRadius: radii.card, borderWidth: 1, padding: spacing.lg },
  results: { gap: spacing.md },
  count: { marginBottom: spacing.xs },
  empty: { alignItems: 'center', gap: spacing.md, paddingTop: spacing.xxxl * 2 },
});
