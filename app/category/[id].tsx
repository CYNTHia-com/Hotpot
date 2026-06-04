import React from 'react';
import { FlatList, StyleSheet, TouchableOpacity, View } from 'react-native';
import { useLocalSearchParams, useRouter } from 'expo-router';
import { SafeAreaView } from 'react-native-safe-area-context';
import { spacing } from '../../theme';
import { useColors } from '../../context/ThemeContext';
import { AppText } from '../../components/AppText';
import { Icon } from '../../components/Icon';
import { ProductCard } from '../../components/ProductCard';
import { ViewBasketBar } from '../../components/ViewBasketBar';
import { CATEGORIES, itemsByCategory, type CategoryId } from '../../data/menu';
import { useGuardedCart } from '../../lib/useGuardedCart';

// Plural titles to match the design (e.g. "Burgers").
const TITLE: Record<CategoryId, string> = {
  pizza: 'Pizzas',
  burger: 'Burgers',
  shawarma: 'Shawarmas',
  fries: 'Fries & Sides',
  chicken: 'Chicken',
  main: 'Main Dishes',
};

export default function CategoryListing() {
  const c = useColors();
  const router = useRouter();
  const { id } = useLocalSearchParams<{ id: string }>();
  const { guardedAdd } = useGuardedCart();

  const catId = (CATEGORIES.find((x) => x.id === id)?.id as CategoryId) ?? 'pizza';
  const items = itemsByCategory(catId);

  return (
    <SafeAreaView style={[styles.fill, { backgroundColor: c.bg }]} edges={['top', 'bottom']}>
      {/* Header: red back + left-aligned title (matches design) */}
      <View style={styles.header}>
        <TouchableOpacity onPress={() => router.back()} hitSlop={10} style={styles.back}>
          <Icon name="material-symbols:chevron-left-rounded" size={28} color={c.red} />
        </TouchableOpacity>
        <AppText variant="sectionTitle">{TITLE[catId]}</AppText>
      </View>

      <FlatList
        data={items}
        keyExtractor={(x) => x.id}
        contentContainerStyle={styles.list}
        showsVerticalScrollIndicator={false}
        ItemSeparatorComponent={() => <View style={{ height: spacing.lg }} />}
        renderItem={({ item }) => (
          <ProductCard item={item} onPress={() => router.push(`/product/${item.id}`)} onAdd={() => guardedAdd(item)} />
        )}
        ListEmptyComponent={
          <AppText variant="body" color={c.textMuted} style={styles.empty}>No items in this category yet.</AppText>
        }
      />

      <ViewBasketBar onPress={() => router.push('/(tabs)/cart')} />
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  fill: { flex: 1 },
  header: { flexDirection: 'row', alignItems: 'center', gap: spacing.sm, paddingHorizontal: spacing.lg, paddingVertical: spacing.sm },
  back: { width: 36, height: 36, alignItems: 'center', justifyContent: 'center' },
  list: { paddingHorizontal: spacing.xl, paddingTop: spacing.sm, paddingBottom: 120 },
  empty: { textAlign: 'center', marginTop: spacing.xxxl },
});
