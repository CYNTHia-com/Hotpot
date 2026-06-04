import React from 'react';
import { FlatList, StyleSheet, View } from 'react-native';
import { useRouter } from 'expo-router';
import { SafeAreaView } from 'react-native-safe-area-context';
import { spacing } from '../theme';
import { useColors } from '../context/ThemeContext';
import { useI18n } from '../context/I18nContext';
import { AppText } from '../components/AppText';
import { Button } from '../components/Button';
import { Icon } from '../components/Icon';
import { MenuRow } from '../components/MenuRow';
import { ScreenHeader } from '../components/ScreenHeader';
import { ViewBasketBar } from '../components/ViewBasketBar';
import { useFavorites } from '../context/FavoritesContext';
import { useGuardedCart } from '../lib/useGuardedCart';

export default function Favorites() {
  const c = useColors();
  const { t } = useI18n();
  const router = useRouter();
  const { items } = useFavorites();
  const { guardedAdd } = useGuardedCart();

  return (
    <SafeAreaView style={[styles.fill, { backgroundColor: c.bg }]} edges={['bottom']}>
      <ScreenHeader title={t('favorites')} />
      {items.length === 0 ? (
        <View style={styles.empty}>
          <View style={[styles.badge, { backgroundColor: c.redSoft }]}>
            <Icon name="material-symbols:favorite-rounded" size={40} color={c.red} />
          </View>
          <AppText variant="cardTitle">No favorites yet</AppText>
          <AppText variant="body" color={c.textMuted} style={{ textAlign: 'center' }}>Tap the heart on any dish to save it here.</AppText>
          <Button label={t('browse_menu')} fullWidth={false} onPress={() => router.push('/(tabs)/home')} />
        </View>
      ) : (
        <FlatList
          data={items}
          keyExtractor={(x) => x.id}
          contentContainerStyle={styles.list}
          ItemSeparatorComponent={() => <View style={{ height: spacing.md }} />}
          renderItem={({ item }) => (
            <MenuRow item={item} onPress={() => router.push(`/product/${item.id}`)} onAdd={() => guardedAdd(item)} />
          )}
        />
      )}
      <ViewBasketBar onPress={() => router.push('/(tabs)/cart')} />
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  fill: { flex: 1 },
  list: { padding: spacing.xl, paddingBottom: 120 },
  empty: { flex: 1, alignItems: 'center', justifyContent: 'center', gap: spacing.md, padding: spacing.xxl },
  badge: { width: 96, height: 96, borderRadius: 999, alignItems: 'center', justifyContent: 'center', marginBottom: spacing.sm },
});
