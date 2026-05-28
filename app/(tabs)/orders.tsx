import React from 'react';
import { View, Text, StyleSheet, SafeAreaView, ScrollView, TouchableOpacity, Image, StatusBar } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { useRouter } from 'expo-router';

const ACTIVE_ORDERS = [
  {
    id: 'HP-9831',
    itemName: 'Chicken Burger',
    price: '6,000 RWF',
    status: 'Out for Delivery',
    date: 'Today, 1:40 PM',
    rider: 'Emmanuel',
    image: 'https://images.unsplash.com/photo-1568901346375-23c9450c58cd?w=400&q=80',
  }
];

const PAST_ORDERS = [
  {
    id: 'HP-8762',
    itemName: 'Pepperoni Pizza',
    price: '11,000 RWF',
    status: 'Delivered',
    date: 'Yesterday, 8:15 PM',
    image: 'https://images.unsplash.com/photo-1604382355076-af4b0eb60143?w=400&q=80',
  },
  {
    id: 'HP-7431',
    itemName: 'Beef Shawarma',
    price: '6,500 RWF',
    status: 'Delivered',
    date: '15 May 2026, 12:30 PM',
    image: require('../../assets/images/beefshawarma.png'),
  },
  {
    id: 'HP-6120',
    itemName: 'Plain Chips & Wings',
    price: '10,000 RWF',
    status: 'Cancelled',
    date: '10 May 2026, 6:45 PM',
    image: 'https://images.unsplash.com/photo-1573080496219-bb080dd4f877?w=400&q=80',
  }
];

export default function OrdersScreen() {
  const router = useRouter();

  return (
    <SafeAreaView style={styles.container}>
      <StatusBar barStyle="dark-content" backgroundColor="#FDFDFD" />
      
      {/* Header */}
      <View style={styles.header}>
        <Text style={styles.headerTitle}>My Orders</Text>
      </View>

      <ScrollView contentContainerStyle={styles.scrollContent} showsVerticalScrollIndicator={false}>
        
        {/* Active Orders Section */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Active Orders</Text>
          {ACTIVE_ORDERS.map((order) => (
            <View key={order.id} style={styles.activeCard}>
              <View style={styles.cardHeader}>
                <View style={styles.orderInfo}>
                  <Text style={styles.orderId}>Order #{order.id}</Text>
                  <Text style={styles.orderDate}>{order.date}</Text>
                </View>
                <View style={styles.statusBadge}>
                  <Text style={styles.statusText}>{order.status}</Text>
                </View>
              </View>

              <View style={styles.cardBody}>
                <Image source={typeof order.image === 'string' ? { uri: order.image } : order.image} style={styles.itemImage} />
                <View style={styles.itemDetails}>
                  <Text style={styles.itemName}>{order.itemName}</Text>
                  <Text style={styles.itemPrice}>{order.price}</Text>
                  <Text style={styles.riderText}>Rider: {order.rider}</Text>
                </View>
              </View>

              <TouchableOpacity 
                style={styles.trackButton} 
                onPress={() => router.push({
                  pathname: '/tracking',
                  params: {
                    itemName: encodeURIComponent(order.itemName),
                    deliveryLocation: encodeURIComponent('Kicukiro, Kigali')
                  }
                })}
              >
                <Ionicons name="map-outline" size={20} color="#fff" style={styles.trackIcon} />
                <Text style={styles.trackButtonText}>Track Live Order</Text>
              </TouchableOpacity>
            </View>
          ))}
        </View>

        {/* Past Orders Section */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Order History</Text>
          {PAST_ORDERS.map((order) => {
            const isCancelled = order.status === 'Cancelled';
            return (
              <View key={order.id} style={styles.historyCard}>
                 <Image source={typeof order.image === 'string' ? { uri: order.image } : order.image} style={styles.historyImage} />
                <View style={styles.historyDetails}>
                  <View style={styles.historyHeader}>
                    <Text style={styles.historyItemName}>{order.itemName}</Text>
                    <Text style={[
                      styles.historyStatusText, 
                      isCancelled ? styles.cancelledText : styles.deliveredText
                    ]}>
                      {order.status}
                    </Text>
                  </View>
                  <Text style={styles.historyDate}>{order.date}</Text>
                  
                  <View style={styles.historyFooter}>
                    <Text style={styles.historyPrice}>{order.price}</Text>
                    <TouchableOpacity 
                      style={[styles.reorderButton, isCancelled && styles.disabledReorder]}
                      disabled={isCancelled}
                      onPress={() => router.push({
                        pathname: '/payment',
                        params: { itemName: encodeURIComponent(order.itemName), itemPrice: encodeURIComponent(order.price) }
                      })}
                    >
                      <Text style={[styles.reorderText, isCancelled && styles.disabledReorderText]}>Reorder</Text>
                    </TouchableOpacity>
                  </View>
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
    paddingHorizontal: 20,
    paddingVertical: 15,
    borderBottomWidth: 1,
    borderColor: '#EEEEEE',
  },
  headerTitle: {
    fontSize: 22,
    fontWeight: 'bold',
    color: '#000',
  },
  scrollContent: {
    padding: 20,
  },
  section: {
    marginBottom: 30,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#333',
    marginBottom: 15,
  },
  activeCard: {
    backgroundColor: '#fff',
    borderRadius: 16,
    padding: 15,
    borderWidth: 1.5,
    borderColor: '#D31E00',
    shadowColor: '#D31E00',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.08,
    shadowRadius: 10,
    elevation: 4,
  },
  cardHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 15,
  },
  orderInfo: {},
  orderId: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#000',
  },
  orderDate: {
    fontSize: 12,
    color: '#666',
    marginTop: 2,
  },
  statusBadge: {
    backgroundColor: '#FDF5F5',
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 8,
  },
  statusText: {
    color: '#D31E00',
    fontWeight: 'bold',
    fontSize: 12,
  },
  cardBody: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 15,
  },
  itemImage: {
    width: 60,
    height: 60,
    borderRadius: 12,
  },
  itemDetails: {
    marginLeft: 15,
    flex: 1,
  },
  itemName: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#000',
  },
  itemPrice: {
    fontSize: 14,
    color: '#D31E00',
    fontWeight: '600',
    marginTop: 4,
  },
  riderText: {
    fontSize: 12,
    color: '#666',
    marginTop: 2,
  },
  trackButton: {
    backgroundColor: '#D31E00',
    borderRadius: 12,
    height: 48,
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
  },
  trackIcon: {
    marginRight: 8,
  },
  trackButtonText: {
    color: '#fff',
    fontSize: 15,
    fontWeight: 'bold',
  },
  historyCard: {
    flexDirection: 'row',
    backgroundColor: '#fff',
    borderRadius: 16,
    padding: 12,
    marginBottom: 15,
    borderWidth: 1,
    borderColor: '#EEEEEE',
    alignItems: 'center',
  },
  historyImage: {
    width: 65,
    height: 65,
    borderRadius: 12,
  },
  historyDetails: {
    flex: 1,
    marginLeft: 12,
  },
  historyHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  historyItemName: {
    fontSize: 15,
    fontWeight: 'bold',
    color: '#000',
  },
  historyStatusText: {
    fontSize: 12,
    fontWeight: 'bold',
  },
  deliveredText: {
    color: '#4CAF50',
  },
  cancelledText: {
    color: '#F44336',
  },
  historyDate: {
    fontSize: 11,
    color: '#888',
    marginTop: 2,
  },
  historyFooter: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginTop: 8,
  },
  historyPrice: {
    fontSize: 14,
    fontWeight: 'bold',
    color: '#333',
  },
  reorderButton: {
    backgroundColor: '#FDF5F5',
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 8,
    borderWidth: 1,
    borderColor: '#D31E00',
  },
  disabledReorder: {
    backgroundColor: '#FAFAFA',
    borderColor: '#EEEEEE',
  },
  reorderText: {
    color: '#D31E00',
    fontWeight: 'bold',
    fontSize: 12,
  },
  disabledReorderText: {
    color: '#999',
  },
});
