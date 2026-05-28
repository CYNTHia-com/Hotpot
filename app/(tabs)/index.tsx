import React, { useState, useEffect } from 'react';
import { StyleSheet, View, Text, Image, SafeAreaView, ScrollView, Dimensions, TouchableOpacity, TextInput, StatusBar, ActivityIndicator, Modal } from 'react-native';
import { Ionicons, MaterialCommunityIcons } from '@expo/vector-icons';
import { useRouter } from 'expo-router';
import { languageState, LanguageCode } from '../../utils/languageState';
import { authState } from '../../utils/authState';
import { cartState } from '../../utils/cartState';
import { locationState } from '../../utils/locationState';

const { width } = Dimensions.get('window');

// Mock Data
const CATEGORIES = [
  { id: '1', name: 'Pizza', iconType: 'material', icon: 'pizza' },
  { id: '2', name: 'Burger', iconType: 'material', icon: 'hamburger' },
  { id: '3', name: 'Shawarma', iconType: 'image', icon: require('../../assets/images/shawarma.png') },
  { id: '4', name: 'Fries & Side', iconType: 'material', icon: 'silverware-fork-knife' },
  { id: '5', name: 'Chicken', iconType: 'material', icon: 'food-drumstick' },
  { id: '6', name: 'Main Dishes', iconType: 'image', icon: require('../../assets/images/main.png') },
];

const POPULAR_ITEMS = [
  {
    id: 'p4', // Matched with Pizza categories
    name: 'Pepperoni Pizza',
    rating: '4.8',
    time: '25 min',
    fee: '1,500 RWF',
    price: '11,000 RWF',
    image: require('../../assets/images/food_pizza.png'),
  },
  {
    id: 's2', // Matched with Shawarma categories
    name: 'Chicken Shawarma',
    rating: '4.9',
    time: '15 min',
    fee: '1,500 RWF',
    price: '7,000 RWF',
    image: require('../../assets/images/food_shawarma.png'),
  },
  {
    id: 'p5',
    name: 'Crispy Wings Basket',
    rating: '4.9',
    time: '20 min',
    fee: '1,500 RWF',
    price: '8,000 RWF',
    image: require('../../assets/images/pop.png'),
  },
];

const INITIAL_MENU_ITEMS = [
  {
    id: 'b1',
    name: 'Chicken Burger',
    description: 'Crispy fried chicken breast, fresh lettuce, tomato, and...',
    price: '6,500 RWF',
    image: require('../../assets/images/food_burger.png'),
  },
  {
    id: 'm2',
    name: 'Beef Cheese Potatoes',
    description: 'Golden fries topped with juicy, savory roast beef, and...',
    price: '7,000 RWF',
    image: require('../../assets/images/potatoes.png'),
  },
  {
    id: 'f1',
    name: 'Plain Chips',
    description: 'Thinly sliced, golden-fried potatoes seasoned with s...',
    price: '2,000 RWF',
    image: 'https://images.unsplash.com/photo-1573080496219-bb080dd4f877?w=400&q=80',
  },
];

const MORE_MENU_ITEMS = [
  {
    id: 'p1',
    name: 'Veggie Pizza',
    description: 'Fresh vegetables on a crispy crust with melted cheese.',
    price: '9,500 RWF',
    image: require('../../assets/images/food_pizza.png'),
  },
  {
    id: 'c1',
    name: 'BBQ Chicken Wings',
    description: 'Spicy and sweet BBQ wings served with ranch dip.',
    price: '8,000 RWF',
    image: 'https://images.unsplash.com/photo-1524114664604-cd8133cd67ad?w=400&q=80',
  },
];

const isCloseToBottom = ({ layoutMeasurement, contentOffset, contentSize }: any) => {
  const paddingToBottom = 100; // Trigger loading 100px before reaching the exact bottom
  return layoutMeasurement.height + contentOffset.y >= contentSize.height - paddingToBottom;
};

export default function HomeScreen() {
  const router = useRouter();
  const [activeCategory, setActiveCategory] = useState('Pizza');
  const [isCategoriesModalVisible, setIsCategoriesModalVisible] = useState(false);
  const [isPopularModalVisible, setIsPopularModalVisible] = useState(false);
  const [activeTab, setActiveTab] = useState('All');
  const [menuItems, setMenuItems] = useState(INITIAL_MENU_ITEMS);
  const [isLoadingMore, setIsLoadingMore] = useState(false);
  const [hasMore, setHasMore] = useState(true);
  const [searchText, setSearchText] = useState('');
  const [session, setSession] = useState(authState.get());
  const [currentLocation, setCurrentLocation] = useState(locationState.get());
  const [cartInfo, setCartInfo] = useState(cartState.get());
  const [activeLang, setActiveLang] = useState<LanguageCode>(languageState.get().language);

  useEffect(() => {
    const unsubscribeAuth = authState.subscribe((state) => {
      setSession(state);
    });
    const unsubscribeLoc = locationState.subscribe((loc) => {
      setCurrentLocation(loc);
    });
    const unsubscribeCart = cartState.subscribe((state) => {
      setCartInfo(state);
    });
    const unsubscribeLang = languageState.subscribe((state) => {
      setActiveLang(state.language);
    });
    return () => {
      unsubscribeAuth();
      unsubscribeLoc();
      unsubscribeCart();
      unsubscribeLang();
    };
  }, []);

  const handleSearchSubmit = () => {
    if (searchText.trim().length > 0) {
      router.push({ pathname: '/(tabs)/search', params: { query: searchText.trim() } });
    }
  };

  const handleLoadMore = () => {
    setIsLoadingMore(true);
    setTimeout(() => {
      setMenuItems((prev) => [...prev, ...MORE_MENU_ITEMS]);
      setIsLoadingMore(false);
      setHasMore(false); // No more items after the first load for this mock
    }, 1500);
  };

  const handleAddToCart = (item: any) => {
    cartState.addToCart({
      id: item.id,
      name: item.name,
      price: item.price,
      image: item.image
    });
  };

  return (
    <SafeAreaView style={styles.container}>
      <StatusBar barStyle="dark-content" backgroundColor="#F8F9FA" />
      
      {/* Top Bar matching Figma */}
      <View style={styles.header}>
        {/* Left Side: Delivery Address Selection */}
        <TouchableOpacity style={styles.deliverySelector} onPress={() => router.push('/welcome')}>
          <Text style={styles.deliveryLabel}>{languageState.t('deliver_to', 'Deliver to', activeLang)}</Text>
          <View style={styles.deliveryLocationRow}>
            <Ionicons name="location" size={16} color="#D31E00" />
            <Text style={styles.deliveryLocationText}>{currentLocation}</Text>
            <Ionicons name="chevron-down" size={14} color="#D31E00" style={{ marginLeft: 2 }} />
          </View>
        </TouchableOpacity>

        {/* Right Side: Auth or Profile */}
        <View style={styles.headerAuthContainer}>
          <TouchableOpacity style={[styles.notificationButton, { marginRight: 12 }]} onPress={() => router.push('/notifications' as any)}>
            <Ionicons name="notifications-outline" size={24} color="#333" />
          </TouchableOpacity>
          
          {session.isLoggedIn ? (
            <TouchableOpacity style={styles.profileButton} onPress={() => router.push('/(tabs)/profile')}>
              <Image 
                source={{ uri: session.user.avatar }} 
                style={styles.profileImage} 
              />
            </TouchableOpacity>
          ) : (
            <>
              <TouchableOpacity onPress={() => router.push('/(auth)/login')} style={styles.loginHeaderButton}>
                <Text style={styles.loginHeaderText}>Login</Text>
              </TouchableOpacity>
              {!session.hasAccount && (
                <TouchableOpacity onPress={() => router.push('/(auth)/register')} style={styles.registerHeaderButton}>
                  <Text style={styles.registerHeaderText}>Register</Text>
                </TouchableOpacity>
              )}
            </>
          )}
        </View>
      </View>

      <ScrollView 
        contentContainerStyle={[styles.scrollContent, cartInfo.items.length > 0 && { paddingBottom: 100 }]} 
        showsVerticalScrollIndicator={false}
        onScroll={({ nativeEvent }) => {
          if (isCloseToBottom(nativeEvent)) {
            if (hasMore && !isLoadingMore) {
              handleLoadMore();
            }
          }
        }}
        scrollEventThrottle={250}
      >
        
        {/* Search Bar */}
        <View style={styles.searchContainer}>
          <Ionicons name="search-outline" size={20} color="#999" style={styles.searchIcon} />
          <TextInput 
            style={styles.searchInput}
            placeholder={languageState.t('search_placeholder', 'What would you like to eat today?', activeLang)}
            placeholderTextColor="#999"
            value={searchText}
            onChangeText={setSearchText}
            onSubmitEditing={handleSearchSubmit}
            returnKeyType="search"
          />
          <TouchableOpacity onPress={handleSearchSubmit} style={styles.searchButtonSubmit}>
            <Text style={styles.searchButtonSubmitText}>{languageState.t('search', 'Search', activeLang)}</Text>
          </TouchableOpacity>
        </View>

        {/* Promo Banner */}
        <View style={styles.promoBanner}>
          <View style={styles.promoContent}>
            <View style={styles.promoBadge}>
              <Text style={styles.promoBadgeText}>{languageState.t('limited_offer', 'Limited Offer', activeLang)}</Text>
            </View>
            <Text style={styles.promoTitle}>Buy 1 Get 1{'\n'}Free Pizza</Text>
            <TouchableOpacity style={styles.orderNowButton} onPress={() => router.push({ pathname: '/category/[name]', params: { name: 'Pizza' } })}>
              <Text style={styles.orderNowText}>{languageState.t('order_now', 'Order Now', activeLang)}</Text>
            </TouchableOpacity>
          </View>
          <Image 
            source={require('../../assets/images/food_pizza.png')} 
            style={styles.promoImage} 
          />
        </View>


        {/* Categories */}
        <View style={styles.sectionHeader}>
          <Text style={styles.sectionTitle}>{languageState.t('categories', 'Categories', activeLang)}</Text>
          <TouchableOpacity onPress={() => setIsCategoriesModalVisible(true)}>
            <Text style={styles.seeAllText}>{languageState.t('see_all', 'See All', activeLang)}</Text>
          </TouchableOpacity>
        </View>
        <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={styles.categoriesList}>
          {CATEGORIES.map((cat) => {
            const isActive = activeCategory === cat.name;
            return (
              <TouchableOpacity 
                key={cat.id} 
                style={[styles.categoryItem, isActive && styles.activeCategoryItem]}
                onPress={() => {
                  setActiveCategory(cat.name);
                  router.push({ pathname: '/category/[name]', params: { name: cat.name } });
                }}
              >
                <View style={[styles.categoryIconContainer, isActive && styles.activeCategoryIconContainer]}>
                  {cat.iconType === 'image' ? (
                    <Image 
                      source={cat.icon as any} 
                      style={{ width: 44, height: 44, borderRadius: 22 }} 
                      resizeMode="contain"
                    />

                  ) : cat.iconType === 'material' ? (
                    <MaterialCommunityIcons 
                      name={cat.icon as any} 
                      size={28} 
                      color={isActive ? '#FFFFFF' : '#333333'} 
                    />
                  ) : (
                    <Ionicons 
                      name={cat.icon as any} 
                      size={26} 
                      color={isActive ? '#FFFFFF' : '#333333'} 
                    />
                  )}
                </View>
                <Text style={[styles.categoryText, isActive && styles.activeCategoryText]}>{cat.name}</Text>
              </TouchableOpacity>
            );
          })}
        </ScrollView>

        {/* Most Popular */}
        <View style={styles.sectionHeader}>
          <Text style={styles.sectionTitle}>{languageState.t('most_popular', 'Most Popular', activeLang)}</Text>
          <TouchableOpacity onPress={() => setIsPopularModalVisible(true)}>
            <Text style={styles.seeAllText}>{languageState.t('see_all', 'See All', activeLang)}</Text>
          </TouchableOpacity>
        </View>
        <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={styles.popularList}>
          {POPULAR_ITEMS.map((item) => (
            <View key={item.id} style={styles.popularCard}>
              <Image source={typeof item.image === 'string' ? { uri: item.image } : item.image} style={styles.popularImage} />
              <View style={styles.ratingBadge}>
                <Ionicons name="star" size={12} color="#FFB800" />
                <Text style={styles.ratingText}>{item.rating}</Text>
              </View>
              <Text style={styles.popularName}>{item.name}</Text>
              <View style={styles.popularDetails}>
                <Ionicons name="time-outline" size={14} color="#666" />
                <Text style={styles.detailText}>{item.time}</Text>
                <Ionicons name="bicycle-outline" size={14} color="#666" style={{marginLeft: 10}} />
                <Text style={styles.detailText}>{item.fee}</Text>
              </View>
              <View style={styles.popularFooter}>
                <Text style={styles.popularPrice}>{item.price}</Text>
                <TouchableOpacity 
                  style={styles.addButton}
                  onPress={() => handleAddToCart(item)}
                >
                  <Ionicons name="add" size={20} color="#fff" />
                </TouchableOpacity>
              </View>
            </View>
          ))}
        </ScrollView>

        {/* Full Menu */}
        <View style={styles.sectionHeader}>
          <Text style={styles.sectionTitle}>{languageState.t('full_menu', 'Full Menu', activeLang)}</Text>
        </View>
        <View style={styles.menuTabs}>
          {['All', 'Pizza', 'Burger', 'Main Dishes'].map((tab) => (
            <TouchableOpacity key={tab} onPress={() => {
              setActiveTab(tab);
              // Route to category detail to align with Figma flow
              if (tab !== 'All') {
                router.push({ pathname: '/category/[name]', params: { name: tab } });
              }
            }} style={styles.menuTab}>
              <Text style={[styles.menuTabText, activeTab === tab && styles.activeMenuTabText]}>{tab}</Text>
              {activeTab === tab && <View style={styles.activeTabIndicator} />}
            </TouchableOpacity>
          ))}
        </View>

        <View style={styles.menuList}>
          {menuItems.map((item) => (
            <View key={item.id} style={styles.menuItemCard}>
              <Image source={typeof item.image === 'string' ? { uri: item.image } : item.image} style={styles.menuItemImage} />
              <View style={styles.menuItemContent}>
                <Text style={styles.menuItemName}>{item.name}</Text>
                <Text style={styles.menuItemDesc} numberOfLines={2}>{item.description}</Text>
                <Text style={styles.menuItemPrice}>{item.price}</Text>
              </View>
              <TouchableOpacity 
                style={styles.menuItemAddBtn}
                onPress={() => handleAddToCart(item)}
              >
                <Ionicons name="add" size={20} color="#D31E00" />
              </TouchableOpacity>
            </View>
          ))}
        </View>

        {/* Load More Button */}
        {hasMore && !isLoadingMore && (
          <TouchableOpacity 
            style={styles.loadMoreButton} 
            onPress={handleLoadMore}
          >
            <Text style={styles.loadMoreText}>Load More</Text>
          </TouchableOpacity>
        )}

      </ScrollView>

      {/* Floating Basket Indicator */}
      {cartInfo.items.length > 0 && (
        <TouchableOpacity 
          style={styles.floatingBasket}
          onPress={() => router.push('/(tabs)/cart')}
          activeOpacity={0.9}
        >
          <View style={styles.basketLeft}>
            <View style={styles.basketIconBg}>
              <Ionicons name="cart" size={20} color="#D31E00" />
              <View style={styles.badgeCount}>
                <Text style={styles.badgeText}>
                  {cartInfo.items.reduce((sum, i) => sum + i.quantity, 0)}
                </Text>
              </View>
            </View>
            <Text style={styles.basketText}>{languageState.t('view_basket', 'View Basket', activeLang)}</Text>
          </View>
          <Text style={styles.basketPrice}>{cartInfo.total.toLocaleString()} RWF</Text>
        </TouchableOpacity>
      )}

      {/* See All Categories Modal */}
      <Modal
        visible={isCategoriesModalVisible}
        animationType="slide"
        transparent={true}
        onRequestClose={() => setIsCategoriesModalVisible(false)}
      >
        <View style={styles.modalOverlay}>
          <View style={styles.modalContent}>
            <View style={styles.modalHeader}>
              <Text style={styles.modalTitle}>All Categories</Text>
              <TouchableOpacity onPress={() => setIsCategoriesModalVisible(false)}>
                <Ionicons name="close" size={24} color="#333" />
              </TouchableOpacity>
            </View>
            
            <ScrollView contentContainerStyle={styles.modalGrid}>
              {CATEGORIES.map((cat) => (
                <TouchableOpacity
                  key={cat.id}
                  style={styles.gridItem}
                  onPress={() => {
                    setIsCategoriesModalVisible(false);
                    router.push({ pathname: '/category/[name]', params: { name: cat.name } });
                  }}
                >
                  <View style={styles.gridIconContainer}>
                    {cat.iconType === 'image' ? (
                      <Image 
                        source={cat.icon as any} 
                        style={{ width: 50, height: 50, borderRadius: 25 }} 
                        resizeMode="contain"
                      />
                    ) : cat.iconType === 'material' ? (
                      <MaterialCommunityIcons 
                        name={cat.icon as any} 
                        size={32} 
                        color="#D31E00" 
                      />
                    ) : (
                      <Ionicons 
                        name={cat.icon as any} 
                        size={30} 
                        color="#D31E00" 
                      />
                    )}
                  </View>
                  <Text style={styles.gridText}>{cat.name}</Text>
                </TouchableOpacity>
              ))}
            </ScrollView>
          </View>
        </View>
      </Modal>
      {/* See All Popular Items Modal */}
      <Modal
        visible={isPopularModalVisible}
        animationType="slide"
        transparent={true}
        onRequestClose={() => setIsPopularModalVisible(false)}
      >
        <View style={styles.modalOverlay}>
          <View style={styles.modalContent}>
            <View style={styles.modalHeader}>
              <Text style={styles.modalTitle}>Most Popular Items</Text>
              <TouchableOpacity onPress={() => setIsPopularModalVisible(false)}>
                <Ionicons name="close" size={24} color="#333" />
              </TouchableOpacity>
            </View>
            
            <ScrollView contentContainerStyle={styles.popularModalList} showsVerticalScrollIndicator={false}>
              {POPULAR_ITEMS.map((item) => (
                <View key={item.id} style={styles.popModalCard}>
                  <Image source={typeof item.image === 'string' ? { uri: item.image } : item.image} style={styles.popModalImage} />
                  <View style={styles.popModalInfo}>
                    <View style={styles.popModalHeaderRow}>
                      <Text style={styles.popModalName}>{item.name}</Text>
                      <View style={styles.popModalRatingBadge}>
                        <Ionicons name="star" size={12} color="#FFB800" />
                        <Text style={styles.popModalRatingText}>{item.rating}</Text>
                      </View>
                    </View>
                    <Text style={styles.popModalDetails}>{item.time} • Delivery Fee: {item.fee}</Text>
                    <View style={styles.popModalFooter}>
                      <Text style={styles.popModalPrice}>{item.price}</Text>
                      <TouchableOpacity 
                        style={styles.popModalAddButton}
                        onPress={() => {
                          handleAddToCart(item);
                        }}
                      >
                        <Ionicons name="add" size={16} color="#fff" />
                        <Text style={styles.popModalAddText}>Add</Text>
                      </TouchableOpacity>
                    </View>
                  </View>
                </View>
              ))}
            </ScrollView>
          </View>
        </View>
      </Modal>

    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F8F9FA',
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 20,
    paddingTop: 10,
    paddingBottom: 15,
  },
  deliverySelector: {
    justifyContent: 'center',
  },
  deliveryLabel: {
    fontSize: 12,
    color: '#888888',
    marginBottom: 2,
  },
  deliveryLocationRow: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  deliveryLocationText: {
    fontWeight: 'bold',
    color: '#1A1A1A',
    fontSize: 15,
    marginHorizontal: 4,
  },
  servicesButton: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#fff',
    paddingHorizontal: 12,
    paddingVertical: 8,
    borderRadius: 20,
    borderWidth: 1,
    borderColor: '#EEEEEE',
  },
  servicesText: {
    marginLeft: 6,
    fontWeight: 'bold',
    color: '#000',
    fontSize: 14,
  },
  notificationButton: {
    padding: 4,
  },
  headerAuthContainer: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  loginHeaderButton: {
    paddingHorizontal: 12,
    paddingVertical: 8,
  },
  loginHeaderText: {
    color: '#666',
    fontWeight: 'bold',
    fontSize: 14,
  },
  registerHeaderButton: {
    backgroundColor: '#D31E00',
    paddingHorizontal: 16,
    paddingVertical: 8,
    borderRadius: 20,
    marginLeft: 5,
  },
  registerHeaderText: {
    color: '#fff',
    fontWeight: 'bold',
    fontSize: 14,
  },
  profileButton: {
    width: 40,
    height: 40,
    borderRadius: 20,
    overflow: 'hidden',
  },
  profileImage: {
    width: '100%',
    height: '100%',
  },
  scrollContent: {
    paddingBottom: 100, // Space for floating basket
  },
  searchContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#fff',
    marginHorizontal: 20,
    paddingHorizontal: 15,
    height: 50,
    borderRadius: 12,
    marginBottom: 20,
    borderWidth: 1,
    borderColor: '#EEEEEE',
  },
  searchIcon: {
    marginRight: 10,
  },
  searchInput: {
    flex: 1,
    fontSize: 15,
    color: '#333',
  },
  searchButtonSubmit: {
    backgroundColor: '#D31E00',
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 8,
    marginLeft: 8,
  },
  searchButtonSubmitText: {
    color: '#fff',
    fontSize: 14,
    fontWeight: 'bold',
  },
  promoBanner: {
    backgroundColor: '#A83B1E', // Dark orange/red
    marginHorizontal: 20,
    borderRadius: 16,
    padding: 20,
    flexDirection: 'row',
    alignItems: 'center',
    overflow: 'hidden',
    height: 150,
    marginBottom: 25,
  },
  promoContent: {
    flex: 1,
    zIndex: 2,
  },
  promoBadge: {
    backgroundColor: '#FFB800',
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: 8,
    alignSelf: 'flex-start',
    marginBottom: 10,
  },
  promoBadgeText: {
    fontSize: 10,
    fontWeight: 'bold',
    color: '#fff',
  },
  promoTitle: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#fff',
    lineHeight: 28,
    marginBottom: 12,
  },
  orderNowButton: {
    backgroundColor: '#fff',
    paddingHorizontal: 15,
    paddingVertical: 8,
    borderRadius: 20,
    alignSelf: 'flex-start',
  },
  orderNowText: {
    color: '#D31E00',
    fontWeight: 'bold',
    fontSize: 12,
  },
  promoImage: {
    width: 150,
    height: 150,
    position: 'absolute',
    right: -20,
    top: 0,
    borderRadius: 75,
  },
  registerBanner: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#E3F2FD', 
    marginHorizontal: 20,
    borderRadius: 16,
    padding: 15,
    marginBottom: 20,
    borderWidth: 1,
    borderColor: '#BBDEFB',
  },
  registerIconContainer: {
    backgroundColor: '#1E88E5',
    width: 44,
    height: 44,
    borderRadius: 22,
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 15,
  },
  registerTextContainer: {
    flex: 1,
  },
  registerTitle: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#000',
    marginBottom: 4,
  },
  registerSubtitle: {
    fontSize: 12,
    color: '#666',
  },
  sectionHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 20,
    marginBottom: 15,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#000',
  },
  seeAllText: {
    fontSize: 14,
    color: '#D31E00',
    fontWeight: '600',
  },
  categoriesList: {
    paddingHorizontal: 15,
    marginBottom: 25,
  },
  categoryItem: {
    alignItems: 'center',
    marginHorizontal: 5,
  },
  categoryIconContainer: {
    width: 65,
    height: 65,
    borderRadius: 16,
    backgroundColor: '#fff',
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 8,
    borderWidth: 1,
    borderColor: '#EEEEEE',
  },
  activeCategoryIconContainer: {
    backgroundColor: '#D31E00',
    borderColor: '#D31E00',
  },
  activeCategoryItem: {},
  categoryText: {
    fontSize: 12,
    color: '#666',
    fontWeight: '500',
  },
  activeCategoryText: {
    color: '#D31E00',
    fontWeight: 'bold',
  },
  popularList: {
    paddingHorizontal: 15,
    marginBottom: 25,
  },
  popularCard: {
    width: 200,
    backgroundColor: '#fff',
    borderRadius: 16,
    padding: 12,
    marginHorizontal: 5,
    borderWidth: 1,
    borderColor: '#EEEEEE',
  },
  popularImage: {
    width: '100%',
    height: 120,
    borderRadius: 12,
    marginBottom: 10,
  },
  ratingBadge: {
    position: 'absolute',
    top: 20,
    right: 20,
    backgroundColor: '#fff',
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 6,
    paddingVertical: 2,
    borderRadius: 8,
  },
  ratingText: {
    fontSize: 12,
    fontWeight: 'bold',
    marginLeft: 4,
    color: '#333',
  },
  popularName: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#000',
    marginBottom: 6,
  },
  popularDetails: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 10,
  },
  detailText: {
    fontSize: 12,
    color: '#666',
    marginLeft: 4,
  },
  popularFooter: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  popularPrice: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#D31E00',
  },
  addButton: {
    backgroundColor: '#D31E00',
    width: 28,
    height: 28,
    borderRadius: 8,
    justifyContent: 'center',
    alignItems: 'center',
  },
  menuTabs: {
    flexDirection: 'row',
    paddingHorizontal: 20,
    marginBottom: 15,
  },
  menuTab: {
    marginRight: 20,
    alignItems: 'center',
  },
  menuTabText: {
    fontSize: 14,
    color: '#666',
    marginBottom: 5,
  },
  activeMenuTabText: {
    color: '#D31E00',
    fontWeight: 'bold',
  },
  activeTabIndicator: {
    width: 15,
    height: 3,
    backgroundColor: '#D31E00',
    borderRadius: 2,
  },
  menuList: {
    paddingHorizontal: 20,
  },
  menuItemCard: {
    flexDirection: 'row',
    backgroundColor: '#fff',
    borderRadius: 16,
    padding: 12,
    marginBottom: 15,
    borderWidth: 1,
    borderColor: '#EEEEEE',
    alignItems: 'center',
  },
  menuItemImage: {
    width: 70,
    height: 70,
    borderRadius: 12,
  },
  menuItemContent: {
    flex: 1,
    marginLeft: 15,
  },
  menuItemName: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#000',
    marginBottom: 4,
  },
  menuItemDesc: {
    fontSize: 12,
    color: '#999',
    marginBottom: 6,
    lineHeight: 16,
  },
  menuItemPrice: {
    fontSize: 15,
    fontWeight: 'bold',
    color: '#D31E00',
  },
  menuItemAddBtn: {
    width: 35,
    height: 35,
    borderRadius: 17.5,
    backgroundColor: '#F5EAE9',
    justifyContent: 'center',
    alignItems: 'center',
  },
  loadMoreButton: {
    marginHorizontal: 20,
    marginTop: 10,
    marginBottom: 30,
    paddingVertical: 12,
    borderRadius: 12,
    borderWidth: 1,
    borderColor: '#D31E00',
    alignItems: 'center',
    justifyContent: 'center',
  },
  loadMoreText: {
    color: '#D31E00',
    fontSize: 16,
    fontWeight: '600',
  },
  floatingBasket: {
    position: 'absolute',
    bottom: 20,
    left: 20,
    right: 20,
    backgroundColor: '#111111',
    borderRadius: 28,
    height: 56,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 20,
    shadowColor: '#000000',
    shadowOffset: { width: 0, height: 6 },
    shadowOpacity: 0.3,
    shadowRadius: 10,
    elevation: 8,
  },
  basketLeft: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  basketIconBg: {
    width: 36,
    height: 36,
    borderRadius: 18,
    backgroundColor: '#FFFFFF',
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 10,
  },
  badgeCount: {
    position: 'absolute',
    top: -5,
    right: -5,
    backgroundColor: '#D31E00',
    borderRadius: 8,
    minWidth: 16,
    height: 16,
    justifyContent: 'center',
    alignItems: 'center',
    paddingHorizontal: 4,
  },
  badgeText: {
    color: '#FFFFFF',
    fontSize: 9,
    fontWeight: 'bold',
  },
  basketText: {
    color: '#FFFFFF',
    fontSize: 15,
    fontWeight: 'bold',
  },
  basketPrice: {
    color: '#FFFFFF',
    fontSize: 16,
    fontWeight: 'bold',
  },
  modalOverlay: {
    flex: 1,
    backgroundColor: 'rgba(0,0,0,0.5)',
    justifyContent: 'flex-end',
  },
  modalContent: {
    backgroundColor: '#FFFFFF',
    borderTopLeftRadius: 24,
    borderTopRightRadius: 24,
    maxHeight: '80%',
    padding: 20,
  },
  modalHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 20,
    borderBottomWidth: 1,
    borderBottomColor: '#EEEEEE',
    paddingBottom: 15,
  },
  modalTitle: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#1A1A1A',
  },
  modalGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'flex-start',
    paddingBottom: 40,
  },
  gridItem: {
    width: '30%',
    alignItems: 'center',
    marginBottom: 25,
    marginHorizontal: '1.6%',
  },
  gridIconContainer: {
    width: 70,
    height: 70,
    borderRadius: 20,
    backgroundColor: '#F8F9FA',
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 8,
    borderWidth: 1,
    borderColor: '#EEEEEE',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.05,
    shadowRadius: 4,
    elevation: 2,
  },
  gridText: {
    fontSize: 12,
    fontWeight: '600',
    color: '#333333',
    textAlign: 'center',
  },
  popularModalList: {
    paddingBottom: 40,
  },
  popModalCard: {
    flexDirection: 'row',
    backgroundColor: '#FFFFFF',
    borderRadius: 16,
    padding: 12,
    marginBottom: 15,
    borderWidth: 1,
    borderColor: '#EEEEEE',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.05,
    shadowRadius: 4,
    elevation: 2,
    alignItems: 'center',
  },
  popModalImage: {
    width: 80,
    height: 80,
    borderRadius: 12,
  },
  popModalInfo: {
    flex: 1,
    marginLeft: 15,
    justifyContent: 'space-between',
  },
  popModalHeaderRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 4,
  },
  popModalName: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#1A1A1A',
    flex: 1,
    marginRight: 5,
  },
  popModalRatingBadge: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#FFF8EB',
    paddingHorizontal: 6,
    paddingVertical: 2,
    borderRadius: 6,
  },
  popModalRatingText: {
    fontSize: 11,
    fontWeight: 'bold',
    color: '#B7791F',
    marginLeft: 3,
  },
  popModalDetails: {
    fontSize: 12,
    color: '#666666',
    marginBottom: 8,
  },
  popModalFooter: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  popModalPrice: {
    fontSize: 15,
    fontWeight: 'bold',
    color: '#D31E00',
  },
  popModalAddButton: {
    backgroundColor: '#D31E00',
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 10,
  },
  popModalAddText: {
    color: '#FFFFFF',
    fontSize: 12,
    fontWeight: 'bold',
    marginLeft: 4,
  },
});