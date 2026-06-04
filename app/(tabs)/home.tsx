import React, { useMemo, useState } from 'react';
import { Image, Modal, ScrollView, StyleSheet, TouchableOpacity, View } from 'react-native';
import { useRouter } from 'expo-router';
import { SafeAreaView } from 'react-native-safe-area-context';

import { fonts, radii, spacing } from '../../theme';
import { useColors } from '../../context/ThemeContext';
import { useI18n } from '../../context/I18nContext';
import { AppText } from '../../components/AppText';
import { Icon } from '../../components/Icon';
import { Input } from '../../components/Input';
import { SectionHeader } from '../../components/SectionHeader';
import { CategoryPill } from '../../components/CategoryPill';
import { FoodCard } from '../../components/FoodCard';
import { MenuRow } from '../../components/MenuRow';
import { PromoCarousel } from '../../components/PromoCarousel';
import { ViewBasketBar } from '../../components/ViewBasketBar';
import { ThemeToggle } from '../../components/ThemeToggle';
import { LanguageSheet } from '../../components/LanguageSheet';

import {
  CATEGORIES,
  MENU_TABS,
  POPULAR,
  PROMO_SLIDES,
  itemsByCategory,
  type CategoryId,
  type MenuItem,
} from '../../data/menu';
import { useLocation } from '../../context/LocationContext';
import { useAuth, avatarSource } from '../../context/AuthContext';
import { useGuardedCart } from '../../lib/useGuardedCart';

export default function HomeScreen() {
  const c = useColors();
  const { t } = useI18n();
  const router = useRouter();
  const { location } = useLocation();
  const { user, isLoggedIn } = useAuth();
  const { guardedAdd } = useGuardedCart();

  const [activeCategory, setActiveCategory] = useState<CategoryId>('pizza');
  const [menuTab, setMenuTab] = useState<CategoryId | 'all'>('all');
  const [showCatsModal, setShowCatsModal] = useState(false);
  const [showPopularModal, setShowPopularModal] = useState(false);
  const [showLangSheet, setShowLangSheet] = useState(false);

  const menuItems = useMemo(() => itemsByCategory(menuTab), [menuTab]);

  const openProduct = (item: MenuItem) => router.push(`/product/${item.id}`);
  const openCategory = (cat: CategoryId) => router.push(`/category/${cat}`);

  return (
    <SafeAreaView style={[styles.fill, { backgroundColor: c.bg }]} edges={['top']}>
      {/* Header */}
      <View style={styles.header}>
        <TouchableOpacity activeOpacity={0.7} onPress={() => router.push('/location')}>
          <AppText variant="caption" color={c.textMuted}>{t('deliver_to')}</AppText>
          <View style={styles.locationRow}>
            <Icon name="material-symbols:location-on-rounded" size={18} color={c.textBrown} />
            <AppText style={[styles.locationText, { color: c.textDark }]}>{location}</AppText>
            <Icon name="material-symbols:keyboard-arrow-down-rounded" size={18} color={c.textBrown} />
          </View>
        </TouchableOpacity>  

        <View style={styles.headerRight}>
          <TouchableOpacity
            style={[styles.iconBtn, { backgroundColor: c.surface, borderColor: c.border }]}
            activeOpacity={0.7}
            onPress={() => setShowLangSheet(true)}
          >
            <Icon name="material-symbols:language-rounded" size={22} color={c.textDark} />
          </TouchableOpacity>
          <ThemeToggle />
          <TouchableOpacity
            style={[styles.iconBtn, { backgroundColor: c.surface, borderColor: c.border }]}
            activeOpacity={0.7}
            onPress={() => router.push('/notifications')}
          >
            <Icon name="material-symbols:notifications-outline-rounded" size={22} color={c.textDark} />
            <View style={[styles.bellDot, { backgroundColor: c.red, borderColor: c.surface }]} />
          </TouchableOpacity>
          <TouchableOpacity
            activeOpacity={0.8}
            onPress={() => router.push(isLoggedIn ? '/(tabs)/profile' : '/(auth)/login')}
          >
            <Image source={avatarSource(user)} style={[styles.avatar, { backgroundColor: c.card }]} />
          </TouchableOpacity>
        </View>
      </View>

      {/* Sticky search */}
      <View style={styles.searchWrap}>
        <TouchableOpacity activeOpacity={0.8} onPress={() => router.push('/(tabs)/search')}>
          <View pointerEvents="none">
            <Input leftIcon="material-symbols:search-rounded" placeholder={t('search_placeholder')} editable={false} />
          </View>
        </TouchableOpacity>
      </View>

      <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={styles.scroll}>
        <PromoCarousel slides={PROMO_SLIDES} ctaLabel={t('order_now')} onPressSlide={() => openCategory('pizza')} />

        {/* Categories */}
        <View style={styles.section}>
          <SectionHeader title={t('categories')} actionLabel={t('see_all')} onAction={() => setShowCatsModal(true)} />
          <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={styles.hList}>
            {CATEGORIES.map((cat) => (
              <CategoryPill
                key={cat.id}
                category={cat}
                active={activeCategory === cat.id}
                onPress={() => { setActiveCategory(cat.id); openCategory(cat.id); }}
              />
            ))}
          </ScrollView>
        </View>

        {/* Most Popular */}
        <View style={styles.section}>
          <SectionHeader title={t('most_popular')} actionLabel={t('see_all')} onAction={() => setShowPopularModal(true)} />
          <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={styles.hList}>
            {POPULAR.map((item) => (
              <FoodCard key={item.id} item={item} onPress={() => openProduct(item)} onAdd={() => guardedAdd(item)} />
            ))}
          </ScrollView>
        </View>

        {/* Full Menu */}
        <View style={styles.section}>
          <SectionHeader title={t('full_menu')} />
          <View style={styles.menuTabs}>
            {MENU_TABS.map((tab) => {
              const active = menuTab === tab.category;
              const label = tab.category === 'all' ? t('all') : tab.label;
              return (
                <TouchableOpacity key={tab.label} onPress={() => setMenuTab(tab.category)} style={styles.menuTab}>
                  <AppText variant="bodyMd" color={active ? c.red : c.textMuted} style={active ? { fontFamily: fonts.bold } : undefined}>
                    {label}
                  </AppText>
                  {active ? <View style={[styles.menuTabBar, { backgroundColor: c.red }]} /> : null}
                </TouchableOpacity>
              );
            })}
          </View>

          <View style={styles.menuList}>
            {menuItems.map((item) => (
              <MenuRow key={item.id} item={item} onPress={() => openProduct(item)} onAdd={() => guardedAdd(item)} />
            ))}
          </View>
        </View>
      </ScrollView>

      <ViewBasketBar onPress={() => router.push('/(tabs)/cart')} />

      <LanguageSheet visible={showLangSheet} onClose={() => setShowLangSheet(false)} />

      {/* See All — Categories */}
      <SheetModal visible={showCatsModal} title={t('categories')} onClose={() => setShowCatsModal(false)}>
        <View style={styles.catGrid}>
          {CATEGORIES.map((cat) => (
            <TouchableOpacity
              key={cat.id}
              style={styles.gridItem}
              activeOpacity={0.85}
              onPress={() => { setShowCatsModal(false); openCategory(cat.id); }}
            >
              <View style={[styles.gridIcon, { backgroundColor: c.card, borderColor: c.border }]}>
                <Icon name={cat.icon} size={30} color={c.red} />
              </View>
              <AppText variant="caption" color={c.textBrown}>{cat.name}</AppText>
            </TouchableOpacity>
          ))}
        </View>
      </SheetModal>

      {/* See All — Popular */}
      <SheetModal visible={showPopularModal} title={t('most_popular')} onClose={() => setShowPopularModal(false)}>
        <View style={{ gap: spacing.md }}>
          {POPULAR.map((item) => (
            <MenuRow
              key={item.id}
              item={item}
              onPress={() => { setShowPopularModal(false); openProduct(item); }}
              onAdd={() => guardedAdd(item)}
            />
          ))}
        </View>
      </SheetModal>
    </SafeAreaView>
  );
}

function SheetModal({ visible, title, onClose, children }: { visible: boolean; title: string; onClose: () => void; children: React.ReactNode }) {
  const c = useColors();
  return (
    <Modal visible={visible} transparent animationType="slide" onRequestClose={onClose}>
      <View style={[styles.modalOverlay, { backgroundColor: c.overlay }]}>
        <View style={[styles.sheet, { backgroundColor: c.bg }]}>
          <View style={[styles.sheetHead, { borderBottomColor: c.border }]}>
            <AppText variant="sectionTitle">{title}</AppText>
            <TouchableOpacity onPress={onClose} hitSlop={8}>
              <Icon name="material-symbols:close-rounded" size={24} color={c.textDark} />
            </TouchableOpacity>
          </View>
          <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={styles.sheetBody}>
            {children}
          </ScrollView>
        </View>
      </View>
    </Modal>
  );
}

const styles = StyleSheet.create({
  fill: { flex: 1 },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: spacing.xl,
    paddingTop: spacing.sm,
    paddingBottom: spacing.md,
  },
  locationRow: { flexDirection: 'row', alignItems: 'center', gap: 2, marginTop: 2 },
  locationText: { fontFamily: fonts.bold, fontSize: 15 },
  headerRight: { flexDirection: 'row', alignItems: 'center', gap: spacing.sm },
  iconBtn: { width: 42, height: 42, borderRadius: radii.pill, borderWidth: 1, alignItems: 'center', justifyContent: 'center' },
  bellDot: { position: 'absolute', top: 11, right: 12, width: 8, height: 8, borderRadius: 4, borderWidth: 1.5 },
  avatar: { width: 42, height: 42, borderRadius: radii.pill },
  searchWrap: { paddingHorizontal: spacing.xl, paddingBottom: spacing.md },
  scroll: { paddingTop: spacing.sm, paddingBottom: 120 },
  section: { marginTop: spacing.xl },
  hList: { paddingHorizontal: spacing.xl, gap: spacing.md },
  menuTabs: { flexDirection: 'row', gap: spacing.xl, paddingHorizontal: spacing.xl, marginBottom: spacing.md },
  menuTab: { alignItems: 'center', gap: 6 },
  menuTabBar: { width: 18, height: 3, borderRadius: 2 },
  menuList: { paddingHorizontal: spacing.xl, gap: spacing.md },
  modalOverlay: { flex: 1, justifyContent: 'flex-end' },
  sheet: { borderTopLeftRadius: radii.feature, borderTopRightRadius: radii.feature, maxHeight: '80%', paddingHorizontal: spacing.xl },
  sheetHead: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', paddingVertical: spacing.lg, borderBottomWidth: 1 },
  sheetBody: { paddingVertical: spacing.lg, paddingBottom: spacing.xxxl },
  catGrid: { flexDirection: 'row', flexWrap: 'wrap', gap: spacing.lg },
  gridItem: { width: '28%', alignItems: 'center', gap: spacing.sm },
  gridIcon: { width: 64, height: 64, borderRadius: radii.card, borderWidth: 1, alignItems: 'center', justifyContent: 'center' },
});
