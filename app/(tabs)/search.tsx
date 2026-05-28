import React, { useState, useEffect } from 'react';
import { StyleSheet, View, Text, Image, SafeAreaView, ScrollView, TouchableOpacity, StatusBar, TextInput } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { useRouter, useLocalSearchParams } from 'expo-router';
import { cartState } from '../../utils/cartState';
import { languageState, LanguageCode } from '../../utils/languageState';

const BURGER_FILTERS = ['All Burgers', 'Beef', 'Chicken', 'Vegan'];
const SHAWARMA_FILTERS = ['All Wraps', 'Popular', 'Deals'];
const PIZZA_FILTERS = ['All Pizzas', 'Meaty', 'Cheesy', 'Vegetarian'];
const ALL_FILTERS = ['All Items', 'Burgers', 'Shawarmas', 'Pizzas', 'Trending'];

const BURGERS = [
  {
    id: 'b1',
    name: 'Chicken Burger',
    price: '6,000 rwf',
    rating: '4.8 (120+)',
    description: 'Crispy fried chicken breast, fresh lettuce, tomato, and zesty mayo on a toasted bun.',
    image: 'https://images.unsplash.com/photo-1568901346375-23c9450c58cd?w=600&q=80',
    isVegan: false,
    type: 'burger',
    buttonColor: '#D31E00'
  },
  {
    id: 'b2',
    name: 'Beef Burger',
    price: '6,000 rwf',
    rating: '4.9 (240+)',
    description: 'Juicy gourmet beef patty with melted cheese, fresh lettuce, and onions on a brioche bun.',
    image: 'https://images.unsplash.com/photo-1550547660-d9450f859349?w=600&q=80',
    isVegan: false,
    type: 'burger',
    buttonColor: '#A83B1E'
  },
  {
    id: 'b3',
    name: 'Plain Vegetable Burger',
    price: '4,500 rwf',
    rating: '4.7 (85+)',
    description: 'Plant-based patty served with fresh avocado, sprouts, and a light herb dressing.',
    image: 'https://images.unsplash.com/photo-1585238342024-78d387f4a707?w=600&q=80',
    isVegan: true,
    type: 'burger',
    buttonColor: '#A83B1E'
  },
];

const SHAWARMAS = [
  {
    id: 's1',
    name: 'Beef Shawarma',
    price: '6,500 RWF',
    rating: '4.8',
    description: 'Juicy gourmet beef shawarma with fresh vegetables and signature tahini sauce.',
    image: require('../../assets/images/beefshawarma.png'),
    isVegan: false,
    type: 'shawarma'
  },
  {
    id: 's2',
    name: 'Chicken Shawarma',
    price: '7,000 RWF',
    rating: '4.9',
    description: 'Tender grilled chicken shawarma with garlic sauce, pickles, and crisp lettuce.',
    image: 'https://images.unsplash.com/photo-1529006557810-274b9b2fc783?w=600&q=80',
    isVegan: false,
    type: 'shawarma'
  },
  {
    id: 's3',
    name: 'Vegetable Shawarma',
    price: '4,500 RWF',
    rating: '4.7',
    description: 'Fresh Mediterranean vegetable shawarma with falafel, hummus, and crunchy greens.',
    image: 'https://images.unsplash.com/photo-1541614101331-1a5a3a194e92?w=600&q=80',
    isVegan: true,
    type: 'shawarma'
  }
];

const PIZZAS = [
  {
    id: 'p1',
    name: 'Margherita Pizza',
    price: '9,000 RWF',
    rating: '4.8 (150+)',
    description: 'A timeless classic featuring our house-made tomato sauce, fresh buffalo mozzarella, and aromatic basil leaves.',
    image: 'https://images.unsplash.com/photo-1604068549290-dea0e4a305ca?w=600&q=80',
    isVegan: false,
    type: 'pizza',
    isCheesy: true,
    isVegetarian: true,
    isMeaty: false,
    tags: ['Cheese', 'Tomatoes']
  },
  {
    id: 'p2',
    name: 'Bolognese Pizza',
    price: '11,000 RWF',
    rating: '4.7 (95+)',
    description: 'Hearty and satisfying, topped with slow-cooked beef ragu, rich tomato sauce, and a generous layer of melted cheese.',
    image: 'https://images.unsplash.com/photo-1593560708920-61dd98c46a4e?w=600&q=80',
    isVegan: false,
    type: 'pizza',
    isCheesy: true,
    isVegetarian: false,
    isMeaty: true,
    tags: ['Cheese', 'Beef']
  },
  {
    id: 'p3',
    name: 'BBQ Chicken Pizza',
    price: '11,000 RWF',
    rating: '4.9 (180+)',
    description: 'Tender grilled chicken tossed in smoky BBQ sauce, paired with red onions and premium mozzarella cheese.',
    image: 'https://images.unsplash.com/photo-1513104890138-7c749659a591?w=600&q=80',
    isVegan: false,
    type: 'pizza',
    isCheesy: true,
    isVegetarian: false,
    isMeaty: true,
    tags: ['Cheese', 'Chicken']
  },
  {
    id: 'p4',
    name: 'Vegetable Pizza',
    price: '11,000 RWF',
    rating: '4.6 (70+)',
    description: 'A garden-fresh medley of crisp bell peppers, black olives, sliced mushrooms, and farm-fresh garden vegetables.',
    image: 'https://images.unsplash.com/photo-1571407970349-bc81e7e96d47?w=600&q=80',
    isVegan: false,
    type: 'pizza',
    isCheesy: true,
    isVegetarian: true,
    isMeaty: false,
    tags: ['Cheese', 'Vegetables']
  },
  {
    id: 'p5',
    name: 'Four Seasons Pizza',
    price: '11,000 RWF',
    rating: '4.8 (110+)',
    description: 'The ultimate feast: a delicious quartering of beef, spicy sausage, tender chicken, and savory mushrooms.',
    image: 'https://images.unsplash.com/photo-1574071318508-1cdbab80d002?w=600&q=80',
    isVegan: false,
    type: 'pizza',
    isCheesy: false,
    isVegetarian: false,
    isMeaty: true,
    tags: ['Beef', 'Sausage', 'Chicken']
  },
  {
    id: 'p6',
    name: 'Pepperoni Pizza',
    price: '11,000 RWF',
    rating: '4.8 (210+)',
    description: 'Generous layers of premium spicy pepperoni slices on top of our signature gooey cheese blend.',
    image: 'https://images.unsplash.com/photo-1628840042765-356cda07504e?w=600&q=80',
    isVegan: false,
    type: 'pizza',
    isCheesy: true,
    isVegetarian: false,
    isMeaty: true,
    tags: ['Cheese', 'Pepperoni']
  }
];

const ALL_ITEMS = [...BURGERS, ...SHAWARMAS, ...PIZZAS];

export default function SearchScreen() {
  const router = useRouter();
  const { query } = useLocalSearchParams();
  
  const [currentCategory, setCurrentCategory] = useState('All');
  const [activeFilter, setActiveFilter] = useState('All Items');
  const [localSearchText, setLocalSearchText] = useState('');
  const [cartInfo, setCartInfo] = useState(cartState.get());
  const [activeLang, setActiveLang] = useState<LanguageCode>(languageState.get().language);

  useEffect(() => {
    const unsubscribeCart = cartState.subscribe((state) => {
      setCartInfo(state);
    });
    const unsubscribeLang = languageState.subscribe((state) => {
      setActiveLang(state.language);
    });
    return () => {
      unsubscribeCart();
      unsubscribeLang();
    };
  }, []);

  const handleAddToCart = (item: any) => {
    cartState.addToCart({
      id: item.id,
      name: item.name,
      price: item.price,
      image: item.image
    });
    router.push('/(tabs)/cart');
  };

  useEffect(() => {
    if (query && typeof query === 'string') {
      handleSearchLogic(query);
    } else {
      setCurrentCategory('All');
      setActiveFilter('All Items');
      setLocalSearchText('');
    }
  }, [query]);

  const handleSearchLogic = (text: string) => {
    const lowerQuery = text.toLowerCase();
    setLocalSearchText(text);

    const isBurgerQuery = lowerQuery.includes('burger') || 
                          ['burger', 'chicken burger', 'beef burger', 'vegetable burger'].some(kw => lowerQuery.includes(kw));
    const isShawarmaQuery = lowerQuery.includes('shawarma') || 
                            ['shawarma', 'wrap', 'chicken shawarma', 'beef shawarma', 'vegetable shawarma'].some(kw => lowerQuery.includes(kw));
    const isPizzaQuery = lowerQuery.includes('pizza') || 
                         ['pizza', 'margherita', 'bolognese', 'bbq', 'seasons', 'pepperoni', 'four seasons'].some(kw => lowerQuery.includes(kw));

    if (isBurgerQuery) {
      setCurrentCategory('Burgers');
      setActiveFilter('All Burgers');
    } else if (isShawarmaQuery) {
      setCurrentCategory('Shawarma');
      setActiveFilter('All Wraps');
    } else if (isPizzaQuery) {
      setCurrentCategory('Pizzas');
      setActiveFilter('All Pizzas');
    } else if (lowerQuery.trim() === '') {
      setCurrentCategory('All');
      setActiveFilter('All Items');
    } else {
      // Default to showing everything if we don't have a specific category match
      setCurrentCategory('All');
      setActiveFilter('All Items');
    }
  };

  const handleLocalSearch = () => {
    handleSearchLogic(localSearchText);
  };

  const isShawarma = currentCategory === 'Shawarma';
  const isPizza = currentCategory === 'Pizzas';
  const isAll = currentCategory === 'All';
  
  // 1. Get raw category data
  const categoryData = isAll 
    ? ALL_ITEMS 
    : (isShawarma ? SHAWARMAS : (isPizza ? PIZZAS : BURGERS));
    
  // 2. Filter by search text query
  const queriedData = categoryData.filter(item => {
    if (!localSearchText || localSearchText.trim() === '') return true;
    const searchLower = localSearchText.toLowerCase();
    
    const nameMatch = item.name.toLowerCase().includes(searchLower);
    const descMatch = item.description.toLowerCase().includes(searchLower);
    const typeMatch = item.type.toLowerCase().includes(searchLower);
    
    return nameMatch || descMatch || typeMatch;
  });

  // 3. Filter by active filter chip
  const data = queriedData.filter(item => {
    if (activeFilter === 'All Items' || activeFilter === 'All Burgers' || activeFilter === 'All Wraps' || activeFilter === 'All Pizzas') {
      return true;
    }
    
    if (isAll) {
      if (activeFilter === 'Burgers') return item.type === 'burger';
      if (activeFilter === 'Shawarmas') return item.type === 'shawarma';
      if (activeFilter === 'Pizzas') return item.type === 'pizza';
      if (activeFilter === 'Trending') {
        const ratingNum = parseFloat(item.rating);
        return ratingNum >= 4.8;
      }
    } else if (isShawarma) {
      if (activeFilter === 'Popular') {
        const ratingNum = parseFloat(item.rating);
        return ratingNum >= 4.8;
      }
      if (activeFilter === 'Deals') {
        const priceNum = parseInt(item.price.replace(/[^0-9]/g, ''));
        return priceNum <= 6500;
      }
    } else if (isPizza) {
      const p = item as any;
      if (activeFilter === 'Meaty') return p.isMeaty;
      if (activeFilter === 'Cheesy') return p.isCheesy;
      if (activeFilter === 'Vegetarian') return p.isVegetarian;
    } else { // Burgers
      if (activeFilter === 'Beef') return item.name.toLowerCase().includes('beef');
      if (activeFilter === 'Chicken') return item.name.toLowerCase().includes('chicken');
      if (activeFilter === 'Vegan') return item.isVegan;
    }
    
    return true;
  });

  const filters = isAll 
    ? ALL_FILTERS 
    : (isShawarma ? SHAWARMA_FILTERS : (isPizza ? PIZZA_FILTERS : BURGER_FILTERS));

  return (
    <SafeAreaView style={styles.container}>
      <StatusBar barStyle="dark-content" backgroundColor="#FDFDFD" />
      
      {/* Header */}
      <View style={styles.header}>
        <View style={styles.headerLeft}>
          <TouchableOpacity onPress={() => router.push('/(tabs)')} style={styles.iconButton}>
            <Ionicons name="arrow-back" size={24} color="#A83B1E" />
          </TouchableOpacity>
          <Text style={styles.headerTitle}>{isAll ? languageState.t('search_all', 'Search All', activeLang) : currentCategory}</Text>
        </View>
        <View style={styles.headerRight}>
          <TouchableOpacity style={styles.iconButton}>
            <Ionicons name="notifications-outline" size={24} color="#A83B1E" />
          </TouchableOpacity>
        </View>
      </View>

      <View style={styles.searchContainer}>
        <Ionicons name="search-outline" size={20} color="#999" style={styles.searchIcon} />
        <TextInput 
          style={styles.searchInput}
          placeholder={languageState.t('search_for_food', 'Search for food...', activeLang)}
          placeholderTextColor="#999"
          value={localSearchText}
          onChangeText={setLocalSearchText}
          onSubmitEditing={handleLocalSearch}
          returnKeyType="search"
        />
        <TouchableOpacity onPress={handleLocalSearch} style={styles.searchButtonSubmit}>
          <Text style={styles.searchButtonSubmitText}>{languageState.t('search', 'Search', activeLang)}</Text>
        </TouchableOpacity>
      </View>

      <ScrollView contentContainerStyle={styles.scrollContent} showsVerticalScrollIndicator={false}>
        
        {/* Filter Chips */}
        <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={styles.filterList}>
          {filters.map((filter) => (
            <TouchableOpacity 
              key={filter} 
              style={[styles.filterChip, activeFilter === filter && styles.activeFilterChip]}
              onPress={() => setActiveFilter(filter)}
            >
              <Text style={[styles.filterText, activeFilter === filter && styles.activeFilterText]}>
                {filter}
              </Text>
            </TouchableOpacity>
          ))}
        </ScrollView>

        {/* Food List */}
        <View style={styles.foodList}>
          {data.map((item) => {
            const isItemShawarma = item.type === 'shawarma';

            return (
              <View key={item.id} style={styles.foodCard}>
                <View style={styles.imageContainer}>
                  <Image source={typeof item.image === 'string' ? { uri: item.image } : item.image} style={styles.foodImage} resizeMode="cover" />
                  {!isItemShawarma && (
                    <TouchableOpacity style={styles.favoriteButton}>
                      <Ionicons name="heart" size={20} color="#A83B1E" />
                    </TouchableOpacity>
                  )}
                  {isItemShawarma && (
                    <View style={styles.shawarmaRatingBadge}>
                      <Ionicons name="star" size={14} color="#FFB800" />
                      <Text style={styles.ratingTextBadge}>{item.rating}</Text>
                    </View>
                  )}
                </View>
                
                <View style={styles.cardContent}>
                  <View style={styles.titleRow}>
                    <Text style={styles.foodName}>{item.name}</Text>
                    <Text style={styles.foodPrice}>{item.price}</Text>
                  </View>

                  {item.isVegan && (
                    <View style={styles.veganBadge}>
                      <Ionicons name="leaf" size={12} color="#4CAF50" />
                      <Text style={styles.veganText}>Vegan Friendly</Text>
                    </View>
                  )}
                  
                  {!isItemShawarma && !item.isVegan && (
                    <View style={styles.ratingRow}>
                      <Ionicons name="star" size={14} color="#FFB800" />
                      <Text style={styles.ratingText}>{item.rating}</Text>
                    </View>
                  )}
                  
                  <Text style={styles.description}>{item.description}</Text>

                  {(item as any).tags && (
                    <View style={styles.tagsContainer}>
                      {(item as any).tags.map((tag: string) => (
                        <View key={tag} style={styles.tagChip}>
                          <Text style={styles.tagText}>{tag.toUpperCase()}</Text>
                        </View>
                      ))}
                    </View>
                  )}
                  
                  <TouchableOpacity 
                    style={[
                      styles.addToCartButton, 
                      (item as any).buttonColor ? { backgroundColor: (item as any).buttonColor } : null
                    ]}
                    onPress={() => handleAddToCart(item)}
                  >
                    <Ionicons name="cart-outline" size={20} color="#fff" style={styles.cartIcon} />
                    <Text style={styles.addToCartText}>{languageState.t('add_to_cart', 'Add to Cart', activeLang)}</Text>
                  </TouchableOpacity>
                </View>
              </View>
            );
          })}
        </View>

      </ScrollView>

    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#FDFDFD', 
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 20,
    paddingVertical: 15,
  },
  headerLeft: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  iconButton: {
    padding: 5,
  },
  headerTitle: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#A83B1E',
    marginLeft: 15,
  },
  headerRight: {
    flexDirection: 'row',
  },
  searchContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#fff',
    marginHorizontal: 20,
    paddingHorizontal: 15,
    height: 50,
    borderRadius: 12,
    marginBottom: 15,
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
  scrollContent: {
    paddingBottom: 100, 
  },
  filterList: {
    paddingHorizontal: 20,
    marginBottom: 20,
    paddingVertical: 10,
  },
  filterChip: {
    paddingHorizontal: 20,
    paddingVertical: 8,
    borderRadius: 20,
    backgroundColor: '#FAFAFA',
    borderWidth: 1,
    borderColor: '#EEEEEE',
    marginRight: 10,
  },
  activeFilterChip: {
    backgroundColor: '#D31E00',
    borderColor: '#D31E00',
  },
  filterText: {
    color: '#666',
    fontWeight: '500',
  },
  activeFilterText: {
    color: '#fff',
    fontWeight: 'bold',
  },
  foodList: {
    paddingHorizontal: 20,
  },
  foodCard: {
    backgroundColor: '#fff',
    borderRadius: 20,
    marginBottom: 25,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 6 },
    shadowOpacity: 0.08,
    shadowRadius: 10,
    elevation: 5,
    overflow: 'hidden',
    borderWidth: 1,
    borderColor: '#FAFAFA',
  },
  imageContainer: {
    height: 200,
    width: '100%',
    backgroundColor: '#F5F5F5',
  },
  foodImage: {
    width: '100%',
    height: '100%',
  },
  favoriteButton: {
    position: 'absolute',
    top: 15,
    right: 15,
    backgroundColor: '#fff',
    width: 32,
    height: 32,
    borderRadius: 16,
    justifyContent: 'center',
    alignItems: 'center',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  shawarmaRatingBadge: {
    position: 'absolute',
    top: 15,
    right: 15,
    backgroundColor: '#fff',
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 12,
  },
  ratingTextBadge: {
    fontSize: 12,
    fontWeight: 'bold',
    marginLeft: 4,
    color: '#333',
  },
  cardContent: {
    padding: 15,
  },
  titleRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 8,
  },
  foodName: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#000',
  },
  foodPrice: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#A83B1E',
  },
  ratingRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 8,
  },
  ratingText: {
    fontSize: 12,
    color: '#666',
    marginLeft: 5,
  },
  veganBadge: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 8,
    backgroundColor: '#4CAF50',
    alignSelf: 'flex-start',
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 12,
  },
  veganText: {
    fontSize: 10,
    color: '#fff',
    fontWeight: 'bold',
    marginLeft: 4,
  },
  description: {
    fontSize: 13,
    color: '#666',
    lineHeight: 18,
    marginBottom: 15,
  },
  addToCartButton: {
    backgroundColor: '#D31E00', 
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    height: 48,
    borderRadius: 12,
  },
  cartIcon: {
    marginRight: 8,
  },
  addToCartText: {
    color: '#fff',
    fontSize: 16,
    fontWeight: 'bold',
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
  tagsContainer: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    marginTop: 6,
    marginBottom: 12,
  },
  tagChip: {
    backgroundColor: '#F5F5F5',
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 4,
    marginRight: 6,
    marginBottom: 4,
  },
  tagText: {
    fontSize: 10,
    fontWeight: 'bold',
    color: '#777777',
  },
});
