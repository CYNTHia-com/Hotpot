import React, { useState, useEffect } from 'react';
import { StyleSheet, View, Text, Image, SafeAreaView, ScrollView, Dimensions, TouchableOpacity, TextInput, StatusBar, ActivityIndicator } from 'react-native';
import { Ionicons, MaterialCommunityIcons } from '@expo/vector-icons';
import { useRouter } from 'expo-router';
import { authState } from '../../utils/authState';

const { width } = Dimensions.get('window');

// Mock Data
const CATEGORIES = [
  { id: '1', name: 'Pizza', icon: 'pizza-outline' },
  { id: '2', name: 'Burger', icon: 'fast-food-outline' },
  { id: '3', name: 'Shawarma', icon: 'restaurant-outline' },
  { id: '4', name: 'Fries & Slider', icon: 'cafe-outline' },
  { id: '5', name: 'Chicken', icon: 'nutrition-outline' },
];

const POPULAR_ITEMS = [
  {
    id: '1',
    name: 'Pepperoni Pizza',
    rating: '4.8',
    time: '25 min',
    fee: '1k RWF',
    price: '11,000rwf',
    image: 'https://images.unsplash.com/photo-1604382355076-af4b0eb60143?w=400&q=80',
  },
  {
    id: '2',
    name: 'Chicken Shawarma',
    rating: '4.9',
    time: '15 min',
    fee: '1k RWF',
    price: '7,000rwf',
    image: 'https://images.unsplash.com/photo-1648827560875-10eb31de9dd9?w=400&q=80',
  },
];

const INITIAL_MENU_ITEMS = [
  {
    id: '1',
    name: 'Chicken Burger',
    description: 'Crispy fried chicken breast, fresh lettuce, tomato, and...',
    price: '6,500rwf',
    image: 'https://images.unsplash.com/photo-1568901346375-23c9450c58cd?w=400&q=80',
  },
  {
    id: '2',
    name: 'Beef Cheese Potatoes',
    description: 'Golden fries topped with juicy, savory roast beef, and...',
    price: '7,000rwf',
    image: 'https://images.unsplash.com/photo-1576107248962-1262d96c97a5?w=400&q=80',
  },
  {
    id: '3',
    name: 'Plain Chips',
    description: 'Thinly sliced, golden-fried potatoes seasoned with s...',
    price: '2,000rwf',
    image: 'https://images.unsplash.com/photo-1573080496219-bb080dd4f877?w=400&q=80',
  },
];

const MORE_MENU_ITEMS = [
  {
    id: '4',
    name: 'Veggie Pizza',
    description: 'Fresh vegetables on a crispy crust with melted cheese.',
    price: '9,500rwf',
    image: 'https://images.unsplash.com/photo-1574071318508-1cdbab80d002?w=400&q=80',
  },
  {
    id: '5',
    name: 'BBQ Chicken Wings',
    description: 'Spicy and sweet BBQ wings served with ranch dip.',
    price: '8,000rwf',
    image: 'https://images.unsplash.com/photo-1524114664604-cd8133cd67ad?w=400&q=80',
  },
];

export default function HomeScreen() {
  const router = useRouter();
  const [activeCategory, setActiveCategory] = useState('Pizza');
  const [activeTab, setActiveTab] = useState('All');
  const [menuItems, setMenuItems] = useState(INITIAL_MENU_ITEMS);
  const [isLoadingMore, setIsLoadingMore] = useState(false);
  const [hasMore, setHasMore] = useState(true);
  const [searchText, setSearchText] = useState('');
  const [session, setSession] = useState(authState.get());

  useEffect(() => {
    const unsubscribe = authState.subscribe((state) => {
      setSession(state);
    });
    return unsubscribe;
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

  return (
    <SafeAreaView style={styles.container}>
      <StatusBar barStyle="dark-content" backgroundColor="#F8F9FA" />
      
      {/* Top Bar */}
      <View style={styles.header}>
        {/* Left Side: Services */}
        <TouchableOpacity style={styles.servicesButton}>
          <Ionicons name="grid-outline" size={20} color="#D31E00" />
          <Text style={styles.servicesText}>Services</Text>
        </TouchableOpacity>

        {/* Right Side: Auth or Profile */}
        <View style={styles.headerAuthContainer}>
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

      <ScrollView contentContainerStyle={styles.scrollContent} showsVerticalScrollIndicator={false}>
        
        {/* Search Bar */}
        <View style={styles.searchContainer}>
          <Ionicons name="search-outline" size={20} color="#999" style={styles.searchIcon} />
          <TextInput 
            style={styles.searchInput}
            placeholder="What would you like to eat today?"
            placeholderTextColor="#999"
            value={searchText}
            onChangeText={setSearchText}
            onSubmitEditing={handleSearchSubmit}
            returnKeyType="search"
          />
          <TouchableOpacity onPress={handleSearchSubmit} style={styles.searchButtonSubmit}>
            <Text style={styles.searchButtonSubmitText}>Search</Text>
          </TouchableOpacity>
        </View>

        {/* Promo Banner */}
        <View style={styles.promoBanner}>
          <View style={styles.promoContent}>
            <View style={styles.promoBadge}>
              <Text style={styles.promoBadgeText}>Limited Offer</Text>
            </View>
            <Text style={styles.promoTitle}>Buy 1 Get 1{'\n'}Free Pizza</Text>
            <TouchableOpacity style={styles.orderNowButton}>
              <Text style={styles.orderNowText}>Order Now</Text>
            </TouchableOpacity>
          </View>
          <Image 
            source={{ uri: 'https://images.unsplash.com/photo-1565299624946-b28f40a0ae38?w=400&q=80' }} 
            style={styles.promoImage} 
          />
        </View>


        {/* Categories */}
        <View style={styles.sectionHeader}>
          <Text style={styles.sectionTitle}>Categories</Text>
          <TouchableOpacity><Text style={styles.seeAllText}>See All</Text></TouchableOpacity>
        </View>
        <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={styles.categoriesList}>
          {CATEGORIES.map((cat) => {
            const isActive = activeCategory === cat.name;
            return (
              <TouchableOpacity 
                key={cat.id} 
                style={[styles.categoryItem, isActive && styles.activeCategoryItem]}
                onPress={() => setActiveCategory(cat.name)}
              >
                <View style={[styles.categoryIconContainer, isActive && styles.activeCategoryIconContainer]}>
                  <Ionicons name={cat.icon as any} size={24} color={isActive ? '#fff' : '#666'} />
                </View>
                <Text style={[styles.categoryText, isActive && styles.activeCategoryText]}>{cat.name}</Text>
              </TouchableOpacity>
            );
          })}
        </ScrollView>

        {/* Most Popular */}
        <View style={styles.sectionHeader}>
          <Text style={styles.sectionTitle}>Most Popular</Text>
          <TouchableOpacity><Text style={styles.seeAllText}>See All</Text></TouchableOpacity>
        </View>
        <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={styles.popularList}>
          {POPULAR_ITEMS.map((item) => (
            <View key={item.id} style={styles.popularCard}>
              <Image source={{ uri: item.image }} style={styles.popularImage} />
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
                  onPress={() => router.push({
                    pathname: '/payment',
                    params: { itemName: encodeURIComponent(item.name), itemPrice: encodeURIComponent(item.price) }
                  })}
                >
                  <Ionicons name="add" size={20} color="#fff" />
                </TouchableOpacity>
              </View>
            </View>
          ))}
        </ScrollView>

        {/* Full Menu */}
        <View style={styles.sectionHeader}>
          <Text style={styles.sectionTitle}>Full Menu</Text>
        </View>
        <View style={styles.menuTabs}>
          {['All', 'Pizza', 'Burger', 'Main Dishes'].map((tab) => (
            <TouchableOpacity key={tab} onPress={() => setActiveTab(tab)} style={styles.menuTab}>
              <Text style={[styles.menuTabText, activeTab === tab && styles.activeMenuTabText]}>{tab}</Text>
              {activeTab === tab && <View style={styles.activeTabIndicator} />}
            </TouchableOpacity>
          ))}
        </View>

        <View style={styles.menuList}>
          {menuItems.map((item) => (
            <View key={item.id} style={styles.menuItemCard}>
              <Image source={{ uri: item.image }} style={styles.menuItemImage} />
              <View style={styles.menuItemContent}>
                <Text style={styles.menuItemName}>{item.name}</Text>
                <Text style={styles.menuItemDesc} numberOfLines={2}>{item.description}</Text>
                <Text style={styles.menuItemPrice}>{item.price}</Text>
              </View>
              <TouchableOpacity 
                style={styles.menuItemAddBtn}
                onPress={() => router.push({
                  pathname: '/payment',
                  params: { itemName: encodeURIComponent(item.name), itemPrice: encodeURIComponent(item.price) }
                })}
              >
                <Ionicons name="add" size={20} color="#D31E00" />
              </TouchableOpacity>
            </View>
          ))}
        </View>

        {/* Load More Button */}
        {hasMore && (
          <TouchableOpacity 
            style={styles.loadMoreButton} 
            onPress={handleLoadMore}
            disabled={isLoadingMore}
          >
            {isLoadingMore ? (
              <ActivityIndicator color="#D31E00" />
            ) : (
              <Text style={styles.loadMoreText}>Load More</Text>
            )}
          </TouchableOpacity>
        )}

      </ScrollView>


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
    bottom: 20, // adjust based on tab bar if needed
    left: 20,
    right: 20,
    backgroundColor: '#D31E00',
    borderRadius: 16,
    height: 60,
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    shadowColor: '#D31E00',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.3,
    shadowRadius: 8,
    elevation: 8,
  },
  basketIconContainer: {
    marginRight: 10,
  },
  basketText: {
    color: '#fff',
    fontSize: 16,
    fontWeight: 'bold',
  },
});
