import React, { useState, useEffect } from 'react';
import { StyleSheet, View, Text, Image, SafeAreaView, ScrollView, TouchableOpacity, StatusBar } from 'react-native';
import { useRouter, useLocalSearchParams } from 'expo-router';
import { Ionicons } from '@expo/vector-icons';
import { cartState, CartItem } from '../../utils/cartState';

// Mock Category Data
const CATEGORY_ITEMS: Record<string, any[]> = {
  Pizza: [
    { id: 'p1', name: 'Margherita Pizza', price: 9000, priceStr: '9,000 RWF', desc: 'House-made tomato sauce, fresh buffalo mozzarella, and aromatic basil.', rating: '4.8', image: 'https://images.unsplash.com/photo-1574071318508-1cdbab80d002?w=400&q=80', subcat: 'Cheesy' },
    { id: 'p2', name: 'Bolognese Pizza', price: 11000, priceStr: '11,000 RWF', desc: 'Rich bolognese beef ragu, mozzarella, green peppers, and onions.', rating: '4.7', image: 'https://images.unsplash.com/photo-1604382355076-af4b0eb60143?w=400&q=80', subcat: 'Meaty' },
    { id: 'p3', name: 'BBQ Chicken Pizza', price: 11000, priceStr: '11,000 RWF', desc: 'Grilled chicken breast, smoky BBQ sauce, red onion, and cilantro.', rating: '4.9', image: 'https://images.unsplash.com/photo-1565299624946-b28f40a0ae38?w=400&q=80', subcat: 'Meaty' },
    { id: 'p4', name: 'Pepperoni Pizza', price: 11000, priceStr: '11,000 RWF', desc: 'Classic double pepperoni, mozzarella cheese, and signature tomato sauce.', rating: '4.8', image: 'https://images.unsplash.com/photo-1628840042765-356cda07504e?w=400&q=80', subcat: 'Meaty' }
  ],
  Burger: [
    { id: 'b1', name: 'Chicken Burger', price: 6000, priceStr: '6,000 RWF', desc: 'Crispy fried chicken breast, fresh lettuce, tomato, and chef sauce.', rating: '4.8', image: 'https://images.unsplash.com/photo-1568901346375-23c9450c58cd?w=400&q=80', subcat: 'Chicken' },
    { id: 'b2', name: 'Beef Burger', price: 6000, priceStr: '6,000 RWF', desc: 'Juicy grilled beef patty, melted cheddar cheese, pickles, and burger sauce.', rating: '4.9', image: 'https://images.unsplash.com/photo-1550547660-d9450f859349?w=400&q=80', subcat: 'Beef' },
    { id: 'b3', name: 'Plain Vegetable Burger', price: 4500, priceStr: '4,500 RWF', desc: 'Delicious plant-based patty, lettuce, tomato, cucumber, and vegan spread.', rating: '4.6', image: 'https://images.unsplash.com/photo-1585238342024-78d387f4a707?w=400&q=80', subcat: 'Vege' }
  ],
  Shawarma: [
    { id: 's1', name: 'Beef Shawarma', price: 6500, priceStr: '6,500 RWF', desc: 'Shredded beef wrap with garlic spread, tahini, and pickles.', rating: '4.8', image: 'https://images.unsplash.com/photo-1648827560875-10eb31de9dd9?w=400&q=80' },
    { id: 's2', name: 'Chicken Shawarma', price: 7000, priceStr: '7,000 RWF', desc: 'Succulent grilled chicken wrapped in soft pita, garlic sauce, and fries inside.', rating: '4.9', image: 'https://images.unsplash.com/photo-1529042410759-befb1204b468?w=400&q=80' },
    { id: 's3', name: 'Vegetable Shawarma', price: 4500, priceStr: '4,500 RWF', desc: 'Grilled mixed vegetables, hummus, and tahini wrapped in fresh flatbread.', rating: '4.5', image: 'https://images.unsplash.com/photo-1561758033-d89a9ad46330?w=400&q=80' }
  ],
  'Fries & Side': [
    { id: 'f1', name: 'Plain Chips', price: 3000, priceStr: '3,000 RWF', desc: 'Thinly sliced, golden-fried potatoes seasoned with salt.', rating: '4.7', image: 'https://images.unsplash.com/photo-1573080496219-bb080dd4f877?w=400&q=80' },
    { id: 'f2', name: 'Fried Chips', price: 3500, priceStr: '3,500 RWF', desc: 'Crispy, double-fried rustic potato wedges with ketchup.', rating: '4.6', image: 'https://images.unsplash.com/photo-1576107248962-1262d96c97a5?w=400&q=80' },
    { id: 'f3', name: 'Chips Salad', price: 3500, priceStr: '3,500 RWF', desc: 'Golden fries combined with a fresh tomato, cucumber, and onion salad.', rating: '4.5', image: 'https://images.unsplash.com/photo-1540420773420-3366772f4999?w=400&q=80' },
    { id: 'f4', name: 'Cheese Potatoes', price: 3500, priceStr: '3,500 RWF', desc: 'Baked potato cubes loaded with melted mozzarella and cheddar cheese.', rating: '4.8', image: 'https://images.unsplash.com/photo-1518013006369-0b16f345511e?w=400&q=80' }
  ],
  Chicken: [
    { id: 'c1', name: 'Chicken & rice port', price: 7000, priceStr: '7,000 RWF', desc: 'Grilled chicken breast served with savory spiced rice and salad.', rating: '4.8', image: 'https://images.unsplash.com/photo-1565557623262-b51c2513a641?w=400&q=80' },
    { id: 'c2', name: 'Chicken & spaghetti', price: 7000, priceStr: '7,000 RWF', desc: 'Spaghetti bolognese with crispy chicken drumstick and parmesan.', rating: '4.7', image: 'https://images.unsplash.com/photo-1546549032-9571cd6b27df?w=400&q=80' }
  ],
  'Main Dishes': [
    { id: 'm1', name: 'Chicken Cheese Potatoes', price: 7000, priceStr: '7,000 RWF', desc: 'Diced chicken breast, melted cheddar cheese over golden fries.', rating: '4.8', image: 'https://images.unsplash.com/photo-1576107248962-1262d96c97a5?w=400&q=80' },
    { id: 'm2', name: 'Beef Cheese Potatoes', price: 7000, priceStr: '7,000 RWF', desc: 'Shredded beef sirloin and warm cheese sauce over crispy potato slices.', rating: '4.8', image: 'https://images.unsplash.com/photo-1600891964599-f61ba0e24092?w=400&q=80' },
    { id: 'm3', name: 'Chicken Leg', price: 7000, priceStr: '7,000 RWF', desc: 'Slow-roasted chicken leg marinated in local herbs and honey glaze.', rating: '4.9', image: 'https://images.unsplash.com/photo-1569058242253-92a9c755a0ec?w=400&q=80' },
    { id: 'm4', name: 'Beef Stew', price: 7500, priceStr: '7,500 RWF', desc: 'Tender beef chunks simmered with carrots, potatoes, and rich brown gravy.', rating: '4.7', image: 'https://images.unsplash.com/photo-1547592180-85f173990554?w=400&q=80' },
    { id: 'm5', name: 'Chicken Stew', price: 7500, priceStr: '7,500 RWF', desc: 'Traditional chicken stew cooked with bell peppers, tomatoes, and local spices.', rating: '4.8', image: 'https://images.unsplash.com/photo-1604908176997-125f25cc6f3d?w=400&q=80' }
  ]
};

// Subcategories mapping for header pills
const SUBCATEGORIES: Record<string, string[]> = {
  Pizza: ['All Pizza', 'Cheesy', 'Meaty'],
  Burger: ['All Burgers', 'Beef', 'Chicken', 'Vege'],
};

export default function CategoryScreen() {
  const router = useRouter();
  const { name } = useLocalSearchParams();
  
  // Normalize category name (e.g. mapping "Fries & Slider" to "Fries & Side", "Main Dishes" to "Main Dishes")
  const categoryName = (name as string) === 'Fries & Slider' ? 'Fries & Side' : 
                       (name as string) === 'Main Dishes' || (name as string) === 'Main Dish' ? 'Main Dishes' : 
                       (name as string);

  const [activeTab, setActiveTab] = useState('All');
  const [cartInfo, setCartInfo] = useState(cartState.get());

  useEffect(() => {
    const unsubscribe = cartState.subscribe((state) => {
      setCartInfo(state);
    });
    return unsubscribe;
  }, []);

  const items = CATEGORY_ITEMS[categoryName] || [];
  const tabs = SUBCATEGORIES[categoryName] || [];

  // Filter items if tabs are present
  const filteredItems = items.filter(item => {
    if (tabs.length === 0 || activeTab === 'All' || activeTab === 'All Pizza' || activeTab === 'All Burgers') {
      return true;
    }
    return item.subcat === activeTab;
  });

  const handleAddToCart = (item: any) => {
    cartState.addToCart({
      id: item.id,
      name: item.name,
      price: item.price,
      image: item.image,
    });
  };

  return (
    <SafeAreaView style={styles.container}>
      <StatusBar barStyle="dark-content" backgroundColor="#FFFFFF" />
      
      {/* Header */}
      <View style={styles.header}>
        <TouchableOpacity onPress={() => router.back()} style={styles.backButton}>
          <Ionicons name="arrow-back" size={24} color="#1A1A1A" />
        </TouchableOpacity>
        <Text style={styles.headerTitle}>{categoryName}</Text>
        <View style={{ width: 40 }} />
      </View>

      {/* Subcategory Tabs (if present) */}
      {tabs.length > 0 && (
        <View style={styles.tabsContainer}>
          <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={styles.tabsScroll}>
            {tabs.map((tab) => {
              const isActive = activeTab === tab;
              return (
                <TouchableOpacity
                  key={tab}
                  style={[styles.tabButton, isActive && styles.activeTabButton]}
                  onPress={() => setActiveTab(tab)}
                >
                  <Text style={[styles.tabText, isActive && styles.activeTabText]}>{tab}</Text>
                </TouchableOpacity>
              );
            })}
          </ScrollView>
        </View>
      )}

      {/* Special Banner for Chicken (as seen in Figma) */}
      {categoryName === 'Chicken' && (
        <View style={styles.specialBanner}>
          <View style={styles.bannerContent}>
            <Text style={styles.bannerTitle}>Fresh Grilled Selection</Text>
            <Text style={styles.bannerSubtitle}>The perfect companions for your meal</Text>
          </View>
          <View style={styles.bannerImageContainer}>
            <Ionicons name="nutrition-outline" size={32} color="#FFFFFF" />
          </View>
        </View>
      )}

      {/* Food Items List */}
      <ScrollView contentContainerStyle={[styles.listContent, cartInfo.items.length > 0 && { paddingBottom: 100 }]} showsVerticalScrollIndicator={false}>
        {filteredItems.map((item) => (
          <View key={item.id} style={styles.itemCard}>
            <Image source={{ uri: item.image }} style={styles.itemImage} />
            <View style={styles.itemInfo}>
              <View style={styles.itemHeaderRow}>
                <Text style={styles.itemName}>{item.name}</Text>
                <View style={styles.ratingBadge}>
                  <Ionicons name="star" size={12} color="#FFB800" />
                  <Text style={styles.ratingText}>{item.rating}</Text>
                </View>
              </View>
              <Text style={styles.itemDesc} numberOfLines={2}>{item.desc}</Text>
              <View style={styles.itemFooter}>
                <Text style={styles.itemPrice}>{item.priceStr}</Text>
                <TouchableOpacity 
                  style={styles.addButton}
                  onPress={() => handleAddToCart(item)}
                  activeOpacity={0.8}
                >
                  <Ionicons name="cart-outline" size={16} color="#FFFFFF" />
                  <Text style={styles.addButtonText}>Add to Cart</Text>
                </TouchableOpacity>
              </View>
            </View>
          </View>
        ))}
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
            <Text style={styles.basketText}>View Basket</Text>
          </View>
          <Text style={styles.basketPrice}>{cartInfo.total.toLocaleString()} RWF</Text>
        </TouchableOpacity>
      )}
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#FAFAFA',
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 15,
    height: 60,
    backgroundColor: '#FFFFFF',
    borderBottomWidth: 1,
    borderBottomColor: '#F0F0F0',
  },
  backButton: {
    width: 40,
    height: 40,
    justifyContent: 'center',
    alignItems: 'center',
  },
  headerTitle: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#1A1A1A',
  },
  tabsContainer: {
    backgroundColor: '#FFFFFF',
    paddingVertical: 12,
    borderBottomWidth: 1,
    borderBottomColor: '#F0F0F0',
  },
  tabsScroll: {
    paddingHorizontal: 15,
  },
  tabButton: {
    paddingHorizontal: 18,
    paddingVertical: 8,
    borderRadius: 20,
    backgroundColor: '#F5F5F5',
    marginRight: 10,
  },
  activeTabButton: {
    backgroundColor: '#D31E00',
  },
  tabText: {
    fontSize: 14,
    color: '#666666',
    fontWeight: '600',
  },
  activeTabText: {
    color: '#FFFFFF',
  },
  specialBanner: {
    backgroundColor: '#D31E00',
    marginHorizontal: 15,
    marginTop: 15,
    borderRadius: 16,
    padding: 16,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  bannerContent: {
    flex: 1,
  },
  bannerTitle: {
    color: '#FFFFFF',
    fontSize: 18,
    fontWeight: 'bold',
    marginBottom: 4,
  },
  bannerSubtitle: {
    color: 'rgba(255, 255, 255, 0.8)',
    fontSize: 12,
  },
  bannerImageContainer: {
    width: 48,
    height: 48,
    borderRadius: 24,
    backgroundColor: 'rgba(255, 255, 255, 0.2)',
    justifyContent: 'center',
    alignItems: 'center',
  },
  listContent: {
    padding: 15,
  },
  itemCard: {
    flexDirection: 'row',
    backgroundColor: '#FFFFFF',
    borderRadius: 16,
    marginBottom: 15,
    overflow: 'hidden',
    borderWidth: 1,
    borderColor: '#EEEEEE',
    elevation: 2,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.05,
    shadowRadius: 6,
  },
  itemImage: {
    width: 110,
    height: '100%',
    minHeight: 110,
  },
  itemInfo: {
    flex: 1,
    padding: 12,
    justifyContent: 'space-between',
  },
  itemHeaderRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 4,
  },
  itemName: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#1A1A1A',
    flex: 1,
    marginRight: 5,
  },
  ratingBadge: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#FFF8EB',
    paddingHorizontal: 6,
    paddingVertical: 2,
    borderRadius: 6,
  },
  ratingText: {
    fontSize: 11,
    fontWeight: 'bold',
    color: '#B7791F',
    marginLeft: 3,
  },
  itemDesc: {
    fontSize: 12,
    color: '#888888',
    lineHeight: 16,
    marginBottom: 10,
  },
  itemFooter: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  itemPrice: {
    fontSize: 15,
    fontWeight: 'bold',
    color: '#D31E00',
  },
  addButton: {
    backgroundColor: '#D31E00',
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 12,
  },
  addButtonText: {
    color: '#FFFFFF',
    fontSize: 12,
    fontWeight: 'bold',
    marginLeft: 4,
  },
  floatingBasket: {
    position: 'absolute',
    bottom: 20,
    left: 15,
    right: 15,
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
});
