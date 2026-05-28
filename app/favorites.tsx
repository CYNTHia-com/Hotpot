import React, { useState } from 'react';
import { View, Text, StyleSheet, SafeAreaView, TouchableOpacity, FlatList, Image, Alert } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { useRouter } from 'expo-router';

interface FavoriteItem {
  id: string;
  name: string;
  category: string;
  price: string;
  rating: string;
  deliveryTime: string;
  image: string;
}

export default function FavoritesScreen() {
  const router = useRouter();
  
  const [favorites, setFavorites] = useState<FavoriteItem[]>([
    {
      id: 'fav-1',
      name: 'Super Beef Shawarma Wrap',
      category: 'Shawarma',
      price: '4,500 RWF',
      rating: '4.9',
      deliveryTime: '20-30 min',
      image: require('../assets/images/beefshawarma.png'),
    },
    {
      id: 'fav-2',
      name: 'Double Pepperoni Pizza Large',
      category: 'Pizza',
      price: '8,500 RWF',
      rating: '4.8',
      deliveryTime: '25-35 min',
      image: 'https://images.unsplash.com/photo-1513104890138-7c749659a591?w=300&q=80',
    },
    {
      id: 'fav-3',
      name: 'Crispy Chicken Burger',
      category: 'Burger',
      price: '3,800 RWF',
      rating: '4.7',
      deliveryTime: '15-25 min',
      image: 'https://images.unsplash.com/photo-1568901346375-23c9450c58cd?w=300&q=80',
    },
    {
      id: 'fav-4',
      name: 'Spicy Cheese Fries',
      category: 'Fries & Sides',
      price: '2,200 RWF',
      rating: '4.6',
      deliveryTime: '10-20 min',
      image: 'https://images.unsplash.com/photo-1576107232684-1279f390859f?w=300&q=80',
    }
  ]);

  const toggleFavorite = (id: string, name: string) => {
    Alert.alert(
      'Remove Favorite',
      `Are you sure you want to remove ${name} from your favorites?`,
      [
        { text: 'Cancel', style: 'cancel' },
        { 
          text: 'Remove', 
          style: 'destructive',
          onPress: () => {
            setFavorites(favorites.filter(item => item.id !== id));
          } 
        }
      ]
    );
  };

  const handleOrderAgain = (item: FavoriteItem) => {
    Alert.alert(
      'Add to Cart',
      `Would you like to add 1x ${item.name} (${item.price}) to your cart?`,
      [
        { text: 'Cancel', style: 'cancel' },
        { 
          text: 'Add & Checkout', 
          onPress: () => {
            router.push('/(tabs)/cart');
          } 
        }
      ]
    );
  };

  const renderFavoriteCard = ({ item }: { item: FavoriteItem }) => (
    <View style={styles.card}>
      <Image source={typeof item.image === 'string' ? { uri: item.image } : item.image} style={{ width: '100%', height: 160, backgroundColor: '#F5F5F5' }} />
      
      {/* Heart Toggle */}
      <TouchableOpacity 
        style={styles.heartButton} 
        onPress={() => toggleFavorite(item.id, item.name)}
      >
        <Ionicons name="heart" size={20} color="#D31E00" />
      </TouchableOpacity>

      <View style={styles.detailsContainer}>
        <View style={styles.categoryRow}>
          <Text style={styles.categoryText}>{item.category}</Text>
          <View style={styles.ratingRow}>
            <Ionicons name="star" size={13} color="#FFB800" />
            <Text style={styles.ratingText}>{item.rating}</Text>
          </View>
        </View>

        <Text style={styles.foodName} numberOfLines={1}>{item.name}</Text>
        
        <View style={styles.priceRow}>
          <View>
            <Text style={styles.priceText}>{item.price}</Text>
            <Text style={styles.deliveryText}>{item.deliveryTime}</Text>
          </View>

          <TouchableOpacity style={styles.orderButton} onPress={() => handleOrderAgain(item)}>
            <Text style={styles.orderButtonText}>Order Again</Text>
          </TouchableOpacity>
        </View>
      </View>
    </View>
  );

  return (
    <SafeAreaView style={styles.container}>
      {/* Header */}
      <View style={styles.header}>
        <TouchableOpacity style={styles.backButton} onPress={() => router.back()}>
          <Ionicons name="arrow-back" size={24} color="#1A1A1A" />
        </TouchableOpacity>
        <Text style={styles.headerTitle}>My Favorites</Text>
        <View style={{ width: 32 }} />
      </View>

      {favorites.length > 0 ? (
        <FlatList
          data={favorites}
          renderItem={renderFavoriteCard}
          keyExtractor={(item) => item.id}
          contentContainerStyle={styles.listContent}
          showsVerticalScrollIndicator={false}
        />
      ) : (
        <View style={styles.emptyContainer}>
          <Ionicons name="heart-dislike-outline" size={80} color="#E0E0E0" />
          <Text style={styles.emptyTitle}>No Favorites Yet</Text>
          <Text style={styles.emptySubtitle}>Explore foods on the home page and tap the heart icon to save your favorites!</Text>
          <TouchableOpacity style={styles.exploreButton} onPress={() => router.push('/(tabs)')}>
            <Text style={styles.exploreButtonText}>Explore Menu</Text>
          </TouchableOpacity>
        </View>
      )}
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#FCFCFC',
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 20,
    paddingVertical: 15,
    borderBottomWidth: 1,
    borderBottomColor: '#F0F0F0',
  },
  backButton: {
    padding: 4,
  },
  headerTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#1A1A1A',
  },
  listContent: {
    padding: 20,
  },
  card: {
    backgroundColor: '#FFFFFF',
    borderRadius: 20,
    borderWidth: 1,
    borderColor: '#F2F2F2',
    marginBottom: 20,
    overflow: 'hidden',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.03,
    shadowRadius: 8,
    elevation: 2,
  },
  foodImage: {
    width: '100%',
    height: 160,
    backgroundColor: '#F5F5F5',
  },
  heartButton: {
    position: 'absolute',
    top: 15,
    right: 15,
    backgroundColor: '#FFFFFF',
    width: 36,
    height: 36,
    borderRadius: 18,
    justifyContent: 'center',
    alignItems: 'center',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  detailsContainer: {
    padding: 16,
  },
  categoryRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 6,
  },
  categoryText: {
    fontSize: 12,
    fontWeight: '600',
    color: '#D31E00',
    textTransform: 'uppercase',
  },
  ratingRow: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  ratingText: {
    fontSize: 12,
    fontWeight: '700',
    color: '#1A1A1A',
    marginLeft: 3,
  },
  foodName: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#1A1A1A',
    marginBottom: 12,
  },
  priceRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  priceText: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#D31E00',
  },
  deliveryText: {
    fontSize: 11,
    color: '#888888',
    marginTop: 2,
  },
  orderButton: {
    backgroundColor: '#FFF2F0',
    borderWidth: 1,
    borderColor: '#FFC8BF',
    paddingHorizontal: 16,
    paddingVertical: 8,
    borderRadius: 12,
  },
  orderButtonText: {
    fontSize: 13,
    fontWeight: '700',
    color: '#D31E00',
  },
  emptyContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    paddingHorizontal: 40,
  },
  emptyTitle: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#1A1A1A',
    marginTop: 20,
    marginBottom: 10,
  },
  emptySubtitle: {
    fontSize: 14,
    color: '#666666',
    textAlign: 'center',
    lineHeight: 20,
    marginBottom: 30,
  },
  exploreButton: {
    backgroundColor: '#D31E00',
    paddingHorizontal: 24,
    paddingVertical: 12,
    borderRadius: 14,
  },
  exploreButtonText: {
    color: '#FFFFFF',
    fontWeight: 'bold',
    fontSize: 15,
  },
});
