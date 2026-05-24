import { Ionicons } from '@expo/vector-icons';
import { useRouter } from 'expo-router';
import React, { useState } from 'react';
import { Alert, FlatList, SafeAreaView, StyleSheet, Text, TouchableOpacity, View } from 'react-native';

interface NotificationItem {
  id: string;
  title: string;
  body: string;
  time: string;
  isRead: boolean;
  type: 'order' | 'discount' | 'system';
}

export default function NotificationsScreen() {
  const router = useRouter();

  const [notifications, setNotifications] = useState<NotificationItem[]>([
    {
      id: 'notif-1',
      title: 'Order Out for Delivery! 🛵',
      body: 'Your Super Beef Shawarma Wrap (Order #4021) has been picked up by the delivery partner and is on the way.',
      time: '12 min ago',
      isRead: false,
      type: 'order'
    },
    {
      id: 'notif-2',
      title: 'Zesty Pizzas 20% Off! 🍕',
      body: 'Weekend special: Get 20% off all large pepperoni pizzas from "The Zesty Grill". Use promo code ZESTY20.',
      time: '1 hour ago',
      isRead: false,
      type: 'discount'
    },
    {
      id: 'notif-3',
      title: 'Order Confirmed! Bag Sealed.',
      body: 'We have received your payment of 4,500 RWF. "The Zesty Grill" is now cooking your Shawarma!',
      time: '32 min ago',
      isRead: true,
      type: 'order'
    },
    {
      id: 'notif-4',
      title: 'Welcome to Hotpot App! 🎉',
      body: 'Welcome ! We are thrilled to have you here. Ready for your first shawarma order? Grab $5 off on sign-up!',
      time: 'Yesterday',
      isRead: true,
      type: 'system'
    }
  ]);

  const markAllAsRead = () => {
    setNotifications(notifications.map(n => ({ ...n, isRead: true })));
    Alert.alert('Notifications', 'All notifications marked as read.');
  };

  const deleteNotification = (id: string) => {
    setNotifications(notifications.filter(n => n.id !== id));
  };

  const toggleReadStatus = (id: string) => {
    setNotifications(notifications.map(n => n.id === id ? { ...n, isRead: !n.isRead } : n));
  };

  const getIconColorAndBG = (type: NotificationItem['type']) => {
    switch (type) {
      case 'order':
        return { bg: '#FFF2F0', color: '#D31E00', icon: 'bicycle-outline' };
      case 'discount':
        return { bg: '#FFFDEB', color: '#8C7D50', icon: 'gift-outline' };
      case 'system':
      default:
        return { bg: '#F5F5F5', color: '#555555', icon: 'star-outline' };
    }
  };

  const renderNotificationItem = ({ item }: { item: NotificationItem }) => {
    const styling = getIconColorAndBG(item.type);

    return (
      <TouchableOpacity 
        style={[styles.card, !item.isRead && styles.unreadCard]} 
        onPress={() => toggleReadStatus(item.id)}
      >
        <View style={[styles.iconBadge, { backgroundColor: styling.bg }]}>
          <Ionicons name={styling.icon as any} size={20} color={styling.color} />
        </View>

        <View style={styles.textContainer}>
          <View style={styles.cardHeader}>
            <Text style={[styles.title, !item.isRead && styles.unreadTitle]}>{item.title}</Text>
            {!item.isRead && <View style={styles.unreadDot} />}
          </View>
          <Text style={styles.body}>{item.body}</Text>
          <Text style={styles.time}>{item.time}</Text>
        </View>

        <TouchableOpacity style={styles.deleteButton} onPress={() => deleteNotification(item.id)}>
          <Ionicons name="trash-outline" size={16} color="#CCCCCC" />
        </TouchableOpacity>
      </TouchableOpacity>
    );
  };

  return (
    <SafeAreaView style={styles.container}>
      {/* Header */}
      <View style={styles.header}>
        <TouchableOpacity style={styles.backButton} onPress={() => router.back()}>
          <Ionicons name="arrow-back" size={24} color="#1A1A1A" />
        </TouchableOpacity>
        <Text style={styles.headerTitle}>Notifications</Text>
        
        {notifications.length > 0 ? (
          <TouchableOpacity style={styles.headerAction} onPress={markAllAsRead}>
            <Ionicons name="checkmark-done" size={22} color="#D31E00" />
          </TouchableOpacity>
        ) : (
          <View style={{ width: 32 }} />
        )}
      </View>

      {notifications.length > 0 ? (
        <FlatList
          data={notifications}
          renderItem={renderNotificationItem}
          keyExtractor={(item) => item.id}
          contentContainerStyle={styles.listContent}
          showsVerticalScrollIndicator={false}
        />
      ) : (
        <View style={styles.emptyContainer}>
          <Ionicons name="notifications-off-outline" size={80} color="#E0E0E0" />
          <Text style={styles.emptyTitle}>All caught up!</Text>
          <Text style={styles.emptySubtitle}>You have no notifications. Keep placing delicious orders to receive updates!</Text>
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
  headerAction: {
    padding: 4,
  },
  listContent: {
    paddingHorizontal: 20,
    paddingTop: 10,
    paddingBottom: 30,
  },
  card: {
    flexDirection: 'row',
    backgroundColor: '#FFFFFF',
    borderRadius: 16,
    borderWidth: 1,
    borderColor: '#F2F2F2',
    padding: 16,
    marginBottom: 12,
    alignItems: 'flex-start',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.01,
    shadowRadius: 4,
    elevation: 1,
  },
  unreadCard: {
    backgroundColor: '#FAFDFD',
    borderColor: '#EBF4F5',
  },
  iconBadge: {
    width: 40,
    height: 40,
    borderRadius: 12,
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 12,
  },
  textContainer: {
    flex: 1,
    paddingRight: 8,
  },
  cardHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 4,
  },
  title: {
    fontSize: 14,
    fontWeight: '600',
    color: '#444444',
  },
  unreadTitle: {
    fontWeight: '700',
    color: '#1A1A1A',
  },
  unreadDot: {
    width: 8,
    height: 8,
    borderRadius: 4,
    backgroundColor: '#D31E00',
    marginLeft: 6,
  },
  body: {
    fontSize: 13,
    color: '#666666',
    lineHeight: 18,
    marginBottom: 6,
  },
  time: {
    fontSize: 11,
    color: '#999999',
    fontWeight: '500',
  },
  deleteButton: {
    padding: 4,
    alignSelf: 'center',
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
  },
});
