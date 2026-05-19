import React, { useState, useEffect } from 'react';
import { StyleSheet, View, Text, Image, SafeAreaView, ScrollView, TouchableOpacity, StatusBar, TextInput } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { useRouter, useLocalSearchParams } from 'expo-router';

const BURGER_FILTERS = ['All Burgers', 'Beef', 'Chicken', 'Vegan'];
const SHAWARMA_FILTERS = ['All Wraps', 'Popular', 'Deals'];
const ALL_FILTERS = ['All Items', 'Burgers', 'Shawarmas', 'Trending'];

const BURGERS = [
  {
    id: 'b1',
    name: 'Chicken Burger',
    price: '6000 rwf',
    rating: '4.8 (120+)',
    description: 'Crispy fried chicken breast, fresh lettuce, tomato, and zesty mayo on a toasted bun.',
    image: 'https://images.unsplash.com/photo-1568901346375-23c9450c58cd?w=600&q=80',
    isVegan: false,
    type: 'burger'
  },
  {
    id: 'b2',
    name: 'Beef Burger',
    price: '6000 rwf',
    rating: '4.9 (240+)',
    description: 'Juicy gourmet beef patty with melted cheese, fresh lettuce, and onions on a brioche bun.',
    image: 'https://images.unsplash.com/photo-1550547660-d9450f859349?w=600&q=80',
    isVegan: false,
    type: 'burger'
  },
  {
    id: 'b3',
    name: 'Plain Vegetable Burger',
    price: '4500 rwf',
    rating: '4.7 (85+)',
    description: 'Plant-based patty served with fresh avocado, sprouts, and a light herb dressing.',
    image: 'https://images.unsplash.com/photo-1585238342024-78d387f4a707?w=600&q=80',
    isVegan: true,
    type: 'burger'
  },
];

const SHAWARMAS = [
  {
    id: 's1',
    name: 'Beef Shawarma',
    price: '6,500 RWF',
    rating: '4.8',
    description: 'Juicy gourmet beef shawarma with fresh vegetables and signature tahini sauce.',
    image: 'https://images.unsplash.com/photo-1648827560875-10eb31de9dd9?w=600&q=80',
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

const ALL_ITEMS = [...BURGERS, ...SHAWARMAS];

export default function SearchScreen() {
  const router = useRouter();
  const { query } = useLocalSearchParams();
  
  const [currentCategory, setCurrentCategory] = useState('All');
  const [activeFilter, setActiveFilter] = useState('All Items');
  const [localSearchText, setLocalSearchText] = useState('');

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

    if (lowerQuery.includes('burger')) {
      setCurrentCategory('Burgers');
      setActiveFilter('All Burgers');
    } else if (lowerQuery.includes('shawarma')) {
      setCurrentCategory('Shawarma');
      setActiveFilter('All Wraps');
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
  const isAll = currentCategory === 'All';
  
  const data = isAll ? ALL_ITEMS : (isShawarma ? SHAWARMAS : BURGERS);
  const filters = isAll ? ALL_FILTERS : (isShawarma ? SHAWARMA_FILTERS : BURGER_FILTERS);

  return (
    <SafeAreaView style={styles.container}>
      <StatusBar barStyle="dark-content" backgroundColor="#FDFDFD" />
      
      {/* Header */}
      <View style={styles.header}>
        <View style={styles.headerLeft}>
          <TouchableOpacity onPress={() => router.push('/(tabs)')} style={styles.iconButton}>
            <Ionicons name="arrow-back" size={24} color="#A83B1E" />
          </TouchableOpacity>
          <Text style={styles.headerTitle}>{isAll ? 'Search All' : currentCategory}</Text>
        </View>
        <View style={styles.headerRight}>
          <TouchableOpacity style={styles.iconButton}>
            <Ionicons name="notifications-outline" size={24} color="#A83B1E" />
          </TouchableOpacity>
        </View>
      </View>

      {/* Search Input */}
      <View style={styles.searchContainer}>
        <Ionicons name="search-outline" size={20} color="#999" style={styles.searchIcon} />
        <TextInput 
          style={styles.searchInput}
          placeholder="Search for food..."
          placeholderTextColor="#999"
          value={localSearchText}
          onChangeText={setLocalSearchText}
          onSubmitEditing={handleLocalSearch}
          returnKeyType="search"
        />
        <TouchableOpacity onPress={handleLocalSearch} style={styles.searchButtonSubmit}>
          <Text style={styles.searchButtonSubmitText}>Search</Text>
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
                  <Image source={{ uri: item.image }} style={styles.foodImage} resizeMode="cover" />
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
                  
                  {!isItemShawarma && (
                    <View style={styles.ratingRow}>
                      <Ionicons name="star" size={14} color="#FFB800" />
                      <Text style={styles.ratingText}>{item.rating}</Text>
                    </View>
                  )}
                  
                  <Text style={styles.description}>{item.description}</Text>
                  
                  <TouchableOpacity 
                    style={styles.addToCartButton}
                    onPress={() => router.push({
                      pathname: '/payment',
                      params: { itemName: encodeURIComponent(item.name), itemPrice: encodeURIComponent(item.price) }
                    })}
                  >
                    <Ionicons name="cart-outline" size={20} color="#fff" style={styles.cartIcon} />
                    <Text style={styles.addToCartText}>Add to Cart</Text>
                  </TouchableOpacity>
                </View>
              </View>
            );
          })}
        </View>

      </ScrollView>

      {/* Floating Basket */}
      <TouchableOpacity style={styles.floatingBasket}>
        <View style={styles.basketIconContainer}>
          <Text style={styles.basketBadge}>2</Text>
        </View>
        <Text style={styles.basketTextLeft}>View Basket</Text>
        <Text style={styles.basketTextRight}>12,000 RWF</Text>
      </TouchableOpacity>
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
    backgroundColor: '#1A1A1A', 
    borderRadius: 12,
    height: 60,
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 20,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.3,
    shadowRadius: 8,
    elevation: 8,
  },
  basketIconContainer: {
    backgroundColor: '#D31E00',
    width: 24,
    height: 24,
    borderRadius: 12,
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 10,
  },
  basketBadge: {
    color: '#fff',
    fontSize: 12,
    fontWeight: 'bold',
  },
  basketTextLeft: {
    color: '#fff',
    fontSize: 16,
    fontWeight: '600',
    flex: 1,
  },
  basketTextRight: {
    color: '#fff',
    fontSize: 16,
    fontWeight: 'bold',
  },
});
