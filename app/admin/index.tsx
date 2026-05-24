import React, { useState } from 'react';
import { StyleSheet, View, Text, ScrollView, TouchableOpacity, Image, StatusBar, Dimensions, SafeAreaView, Switch, FlatList, Alert, Linking } from 'react-native';
import { Ionicons, MaterialCommunityIcons } from '@expo/vector-icons';
import { useRouter } from 'expo-router';

const { width } = Dimensions.get('window');

// Types & Interfaces
interface StaffMember {
  id: string;
  name: string;
  role: string;
  type: 'kitchen' | 'delivery';
  active: boolean;
  avatar: string;
}

interface OrderItem {
  id: string;
  timeAgo: string;
  items: { name: string; qty: number; notes?: string }[];
  status: 'New' | 'Preparing' | 'Ready' | 'Delayed';
  badgeStyle: 'peach' | 'gold' | 'pink';
}

export default function AdminPortal() {
  const router = useRouter();
  
  // Navigation Tabs State
  const [activeTab, setActiveTab] = useState<'home' | 'orders' | 'map'>('home');

  // --- GLOBAL REACTIVE STATES ---
  // Store status
  const [storeOpen, setStoreOpen] = useState(true);

  // Earnings and Deliveries Metrics (Map Tab)
  const [todaysPay, setTodaysPay] = useState(142.50);
  const [deliveriesCount, setDeliveriesCount] = useState(12);

  // Active Staff States
  const [staffRoster, setStaffRoster] = useState<StaffMember[]>([
    // Kitchen (5 members)
    { id: 'k1', name: 'Musa K.', role: 'Head Chef', type: 'kitchen', active: true, avatar: 'https://images.unsplash.com/photo-1577219491135-ce391730fb2c?w=150&q=80' },
    { id: 'k2', name: 'Alice U.', role: 'Sous Chef', type: 'kitchen', active: true, avatar: 'https://images.unsplash.com/photo-1607604276583-eef5d076aa5f?w=150&q=80' },
    { id: 'k3', name: 'Benoit L.', role: 'Line Cook', type: 'kitchen', active: true, avatar: 'https://images.unsplash.com/photo-1581092921461-eab62e97a780?w=150&q=80' },
    { id: 'k4', name: 'David M.', role: 'Prep Cook', type: 'kitchen', active: true, avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150&q=80' },
    { id: 'k5', name: 'Sarah P.', role: 'Baker', type: 'kitchen', active: false, avatar: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=150&q=80' },
    // Delivery (6 members)
    { id: 'd1', name: 'Jean P.', role: 'Rider', type: 'delivery', active: true, avatar: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=150&q=80' },
    { id: 'd2', name: 'Eric N.', role: 'Rider', type: 'delivery', active: false, avatar: 'https://images.unsplash.com/photo-1522075469751-3a6694fb2f61?w=150&q=80' },
    { id: 'd3', name: 'Marie C.', role: 'Rider', type: 'delivery', active: true, avatar: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=150&q=80' },
    { id: 'd4', name: 'Ken S.', role: 'Rider', type: 'delivery', active: true, avatar: 'https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?w=150&q=80' },
    { id: 'd5', name: 'Fabrice R.', role: 'Rider', type: 'delivery', active: true, avatar: 'https://images.unsplash.com/photo-1501196354995-cbb51c65aaea?w=150&q=80' },
    { id: 'd6', name: 'Angel G.', role: 'Rider', type: 'delivery', active: false, avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=150&q=80' },
  ]);

  // Dynamic calculations for active staff metrics
  const activeKitchenCount = staffRoster.filter(s => s.type === 'kitchen' && s.active).length;
  const totalKitchenCount = staffRoster.filter(s => s.type === 'kitchen').length;
  const activeDeliveryCount = staffRoster.filter(s => s.type === 'delivery' && s.active).length;
  const totalDeliveryCount = staffRoster.filter(s => s.type === 'delivery').length;
  const totalActiveStaff = activeKitchenCount + activeDeliveryCount;

  // Live Order Queue state (GustoOps Tab)
  const [orders, setOrders] = useState<OrderItem[]>([
    {
      id: '4021',
      timeAgo: '12m ago',
      badgeStyle: 'peach',
      status: 'New',
      items: [
        { name: 'Beef Shawarma Wrap', qty: 2, notes: 'Extra Tahini, No Onions' },
        { name: 'Pepperoni Pizza', qty: 1, notes: 'Large - No Olives' }
      ]
    },
    {
      id: '4019',
      timeAgo: '18m ago',
      badgeStyle: 'gold',
      status: 'Preparing',
      items: [
        { name: 'Falafel Platter', qty: 3, notes: 'Mixed Veggies' },
        { name: 'Mango Smoothie', qty: 2 }
      ]
    },
    {
      id: '4022',
      timeAgo: '4m ago',
      badgeStyle: 'peach',
      status: 'New',
      items: [
        { name: 'Zest & Dash Combo', qty: 1, notes: 'Spicy Level: 5' }
      ]
    },
    {
      id: '4015',
      timeAgo: '35m ago',
      badgeStyle: 'pink',
      status: 'Preparing', // Delayed in preparing state
      items: [
        { name: 'Family BBQ Bucket', qty: 4, notes: 'Extra Hot Wings' }
      ]
    }
  ]);

  // Ready for Pickup horizontal queue list (Map Tab)
  const [pickupOrders, setPickupOrders] = useState([
    { id: 'GD-8291', name: 'The Zesty Grill', address: '82 Central Plaza, North District', minsAgo: '4 mins ago', customerName: 'Alice Umutoni', customerPhone: '+250 788 234 567' },
    { id: 'GD-9042', name: 'Hotpot Central', address: 'Kicukiro Boulevard, Sector 4', minsAgo: '8 mins ago', customerName: 'Bob Keza', customerPhone: '+250 788 345 678' },
    { id: 'GD-3184', name: 'Shawarma Town', address: 'Kiyovu Heights, Downtown', minsAgo: '11 mins ago', customerName: 'David Mugisha', customerPhone: '+250 788 456 789' }
  ]);

  // Current active driver/delivery state
  const [currentDelivery, setCurrentDelivery] = useState({
    driverName: 'Marcus Thompson',
    driverPhone: '+250 788 987 654',
    address: '482 High Street, Apartment 4B\nEast Riverview, Downtown',
    status: 'IN TRANSIT',
    customerName: 'Cynthia Ngabire',
    customerPhone: '+250 788 123 456'
  });

  // GustoOps top sub-tab state (Orders Tab)
  const [ordersSubTab, setOrdersSubTab] = useState<'Active' | 'Preparing' | 'Ready'>('Active');

  // --- ACTIONS ---
  // Toggle duty state of a staff member
  const handleToggleStaff = (id: string) => {
    setStaffRoster(prev => prev.map(s => s.id === id ? { ...s, active: !s.active } : s));
  };

  // Move order state in GustoOps tab
  const handleStartPreparing = (orderId: string) => {
    setOrders(prev => prev.map(o => o.id === orderId ? { ...o, status: 'Preparing', badgeStyle: 'gold' } : o));
  };

  const handleMarkAsReady = (orderId: string) => {
    setOrders(prev => prev.map(o => o.id === orderId ? { ...o, status: 'Ready' } : o));
  };

  // Map Tab Delivery simulation
  const handleConfirmDelivery = () => {
    // Add pay and increment deliveries completed
    setTodaysPay(prev => prev + 15.75);
    setDeliveriesCount(prev => prev + 1);

    // If there is another order waiting in pickup queue, assign it next
    if (pickupOrders.length > 0) {
      const nextOrder = pickupOrders[0];
      setPickupOrders(prev => prev.slice(1));
      setCurrentDelivery({
        driverName: 'Marcus Thompson',
        driverPhone: '+250 788 987 654',
        address: nextOrder.address,
        status: 'IN TRANSIT',
        customerName: nextOrder.customerName || 'Alice Umutoni',
        customerPhone: nextOrder.customerPhone || '+250 788 234 567'
      });
    } else {
      // Complete state
      setCurrentDelivery({
        driverName: 'Marcus Thompson',
        driverPhone: '',
        address: 'No active deliveries remaining.',
        status: 'COMPLETED',
        customerName: '',
        customerPhone: ''
      });
    }
  };

  const handlePickUpOrder = (id: string) => {
    const picked = pickupOrders.find(o => o.id === id);
    if (picked) {
      // Move this picked up order to current delivery
      setCurrentDelivery({
        driverName: 'Marcus Thompson',
        driverPhone: '+250 788 987 654',
        address: picked.address,
        status: 'IN TRANSIT',
        customerName: picked.customerName || 'Bob Keza',
        customerPhone: picked.customerPhone || '+250 788 345 678'
      });
      // Remove it from the pickup queue
      setPickupOrders(prev => prev.filter(o => o.id !== id));
    }
  };

  const handleCall = (phoneNumber: string) => {
    const url = `tel:${phoneNumber}`;
    Linking.openURL(url).catch(() => {
      Alert.alert('Phone Call', `Dialing ${phoneNumber}...`);
    });
  };

  const handleMessage = (phoneNumber: string, name: string) => {
    const url = `sms:${phoneNumber}`;
    Linking.openURL(url).catch(() => {
      Alert.alert('SMS Message', `Opening SMS to ${name} (${phoneNumber})...`);
    });
  };

  const handleCallPress = () => {
    if (currentDelivery.status === 'COMPLETED') return;
    Alert.alert(
      'Contact Options',
      'Who would you like to call?',
      [
        {
          text: `Call Customer (${currentDelivery.customerName})`,
          onPress: () => handleCall(currentDelivery.customerPhone)
        },
        {
          text: `Call Courier (${currentDelivery.driverName})`,
          onPress: () => handleCall(currentDelivery.driverPhone)
        },
        {
          text: 'Cancel',
          style: 'cancel'
        }
      ]
    );
  };

  const handleMessagePress = () => {
    if (currentDelivery.status === 'COMPLETED') return;
    Alert.alert(
      'Contact Options',
      'Who would you like to message?',
      [
        {
          text: `Message Customer (${currentDelivery.customerName})`,
          onPress: () => handleMessage(currentDelivery.customerPhone, currentDelivery.customerName)
        },
        {
          text: `Message Courier (${currentDelivery.driverName})`,
          onPress: () => handleMessage(currentDelivery.driverPhone, currentDelivery.driverName)
        },
        {
          text: 'Cancel',
          style: 'cancel'
        }
      ]
    );
  };

  // Derived counts for Home tab "Live Order Status" widget
  const livePreparingCount = orders.filter(o => o.status === 'Preparing').length;
  const liveOutForDeliveryCount = currentDelivery.status === 'IN TRANSIT' ? 1 : 0;
  const liveCompletedCount = orders.filter(o => o.status === 'Ready').length + deliveriesCount;

  // Render Sub-Views
  const renderStoreOverview = () => {
    return (
      <ScrollView contentContainerStyle={styles.scrollContent} showsVerticalScrollIndicator={false}>
        
        {/* Header Block */}
        <View style={styles.storeHeaderRow}>
          <Text style={styles.adminTitle}>Store Overview</Text>
          <View style={styles.toggleSegmentContainer}>
            <TouchableOpacity 
              style={[styles.segmentBtn, storeOpen && styles.segmentBtnActive]} 
              onPress={() => setStoreOpen(true)}
            >
              <Text style={[styles.segmentText, storeOpen && styles.segmentTextActive]}>Open</Text>
            </TouchableOpacity>
            <TouchableOpacity 
              style={[styles.segmentBtn, !storeOpen && styles.segmentBtnActiveClosed]} 
              onPress={() => setStoreOpen(false)}
            >
              <Text style={[styles.segmentText, !storeOpen && styles.segmentTextActive]}>Closed</Text>
            </TouchableOpacity>
          </View>
        </View>

        {/* Dynamic Metric Cards */}
        <View style={styles.metricsContainer}>
          {/* Revenue */}
          <View style={styles.metricCard}>
            <View style={styles.metricHeader}>
              <Text style={styles.metricLabel}>Today's Revenue</Text>
              <View style={styles.metricIconBg}>
                <Ionicons name="cash-outline" size={18} color="#D31E00" />
              </View>
            </View>
            <Text style={styles.metricValue}>450,000 <Text style={styles.metricCurrency}>RWF</Text></Text>
            <View style={styles.trendRow}>
              <Ionicons name="trending-up" size={14} color="#2E7D32" />
              <Text style={styles.trendText}>+12.5% from yesterday</Text>
            </View>
          </View>

          {/* Total Orders */}
          <View style={styles.metricCard}>
            <View style={styles.metricHeader}>
              <Text style={styles.metricLabel}>Total Orders</Text>
              <View style={styles.metricIconBg}>
                <Ionicons name="receipt-outline" size={18} color="#D31E00" />
              </View>
            </View>
            <Text style={styles.metricValue}>{orders.length + deliveriesCount}</Text>
            <Text style={styles.metricSubtext}>
              {orders.filter(o => o.status === 'New' || o.status === 'Preparing').length} pending fulfillment
            </Text>
          </View>

          {/* Active Staff */}
          <View style={styles.metricCard}>
            <View style={styles.metricHeader}>
              <Text style={styles.metricLabel}>Active Staff</Text>
              <View style={styles.metricIconBg}>
                <Ionicons name="people-outline" size={18} color="#D31E00" />
              </View>
            </View>
            <Text style={styles.metricValue}>{totalActiveStaff}</Text>
            <View style={styles.staffAvatarRow}>
              {staffRoster.filter(s => s.active).slice(0, 3).map((staff, idx) => (
                <Image 
                  key={staff.id} 
                  source={{ uri: staff.avatar }} 
                  style={[styles.staffBadgeImage, { marginLeft: idx > 0 ? -12 : 0 }]} 
                />
              ))}
              {totalActiveStaff > 3 && (
                <View style={styles.staffMoreBadge}>
                  <Text style={styles.staffMoreText}>+{totalActiveStaff - 3}</Text>
                </View>
              )}
            </View>
          </View>
        </View>

        {/* Live Order Status Section */}
        <View style={styles.sectionContainer}>
          <View style={styles.sectionHeaderRow}>
            <Text style={styles.sectionTitle}>Live Order Status</Text>
            <TouchableOpacity onPress={() => setActiveTab('orders')}>
              <Text style={styles.viewAllLink}>View All <Ionicons name="chevron-forward" size={12} color="#D31E00" /></Text>
            </TouchableOpacity>
          </View>

          <View style={styles.liveStatusContainer}>
            {/* Preparing */}
            <TouchableOpacity 
              style={styles.liveStatusRow}
              activeOpacity={0.7}
              onPress={() => {
                setActiveTab('orders');
                setOrdersSubTab('Preparing');
              }}
            >
              <View style={[styles.statusIconBg, { backgroundColor: '#FFF2F0' }]}>
                <Ionicons name="sync" size={20} color="#D31E00" />
              </View>
              <View style={styles.statusTextCol}>
                <Text style={[styles.statusNumber, { color: '#D31E00' }]}>{livePreparingCount}</Text>
                <Text style={styles.statusLabel}>PREPARING</Text>
              </View>
              <Ionicons name="chevron-forward" size={16} color="#CCCCCC" />
            </TouchableOpacity>

            <View style={styles.statusLineDivider} />

            {/* Out for Delivery */}
            <TouchableOpacity 
              style={styles.liveStatusRow}
              activeOpacity={0.7}
              onPress={() => {
                setActiveTab('map');
              }}
            >
              <View style={[styles.statusIconBg, { backgroundColor: '#FFF8EB' }]}>
                <Ionicons name="bicycle" size={20} color="#E65100" />
              </View>
              <View style={styles.statusTextCol}>
                <Text style={[styles.statusNumber, { color: '#E65100' }]}>{liveOutForDeliveryCount}</Text>
                <Text style={styles.statusLabel}>OUT FOR DELIVERY</Text>
              </View>
              <Ionicons name="chevron-forward" size={16} color="#CCCCCC" />
            </TouchableOpacity>

            <View style={styles.statusLineDivider} />

            {/* Completed */}
            <TouchableOpacity 
              style={styles.liveStatusRow}
              activeOpacity={0.7}
              onPress={() => {
                setActiveTab('orders');
                setOrdersSubTab('Ready');
              }}
            >
              <View style={[styles.statusIconBg, { backgroundColor: '#E8F5E9' }]}>
                <Ionicons name="checkmark-circle" size={20} color="#2E7D32" />
              </View>
              <View style={styles.statusTextCol}>
                <Text style={[styles.statusNumber, { color: '#2E7D32' }]}>{liveCompletedCount}</Text>
                <Text style={styles.statusLabel}>COMPLETED</Text>
              </View>
              <Ionicons name="chevron-forward" size={16} color="#CCCCCC" />
            </TouchableOpacity>

            {/* Efficiency Progress Bar */}
            <View style={styles.efficiencyContainer}>
              <View style={styles.progressBarBg}>
                <View style={styles.progressBarFillRed} />
                <View style={styles.progressBarFillOrange} />
                <View style={styles.progressBarFillGreen} />
              </View>
              <View style={styles.efficiencyInfoRow}>
                <Text style={styles.efficiencySub}>Efficiency: 94%</Text>
                <Text style={styles.efficiencySub}>Est. Wait: 12m</Text>
              </View>
            </View>
          </View>
        </View>

        {/* Staff Availability Section */}
        <View style={styles.sectionContainer}>
          <View style={styles.sectionHeaderRow}>
            <Text style={styles.sectionTitle}>Staff Availability</Text>
            <View style={styles.staffRatioBadges}>
              <View style={styles.ratioBadge}>
                <Text style={styles.ratioBadgeText}>Kitchen: {activeKitchenCount}/{totalKitchenCount}</Text>
              </View>
              <View style={styles.ratioBadge}>
                <Text style={styles.ratioBadgeText}>Delivery: {activeDeliveryCount}/{totalDeliveryCount}</Text>
              </View>
            </View>
          </View>

          {/* Kitchen Team */}
          <View style={styles.teamContainer}>
            <View style={styles.teamHeaderRow}>
              <Ionicons name="restaurant-outline" size={18} color="#666" style={{ marginRight: 6 }} />
              <Text style={styles.teamTitle}>Kitchen Team</Text>
            </View>

            {staffRoster.filter(s => s.type === 'kitchen').slice(0, 2).map((staff) => (
              <View key={staff.id} style={styles.staffRow}>
                <View style={styles.staffProfileInfo}>
                  <Image source={{ uri: staff.avatar }} style={styles.staffAvatar} />
                  <View style={styles.staffNameCol}>
                    <Text style={styles.staffNameText}>{staff.name}</Text>
                    <Text style={styles.staffRoleText}>{staff.role}</Text>
                  </View>
                </View>
                <Switch
                  trackColor={{ false: '#767577', true: '#D31E00' }}
                  thumbColor={staff.active ? '#fff' : '#f4f3f4'}
                  ios_backgroundColor="#3e3e3e"
                  onValueChange={() => handleToggleStaff(staff.id)}
                  value={staff.active}
                />
              </View>
            ))}
          </View>

          {/* Delivery Team */}
          <View style={styles.teamContainer}>
            <View style={styles.teamHeaderRow}>
              <Ionicons name="bicycle-outline" size={18} color="#666" style={{ marginRight: 6 }} />
              <Text style={styles.teamTitle}>Delivery Team</Text>
            </View>

            {staffRoster.filter(s => s.type === 'delivery').slice(0, 2).map((staff) => (
              <View key={staff.id} style={styles.staffRow}>
                <View style={styles.staffProfileInfo}>
                  <Image source={{ uri: staff.avatar }} style={styles.staffAvatar} />
                  <View style={styles.staffNameCol}>
                    <Text style={styles.staffNameText}>{staff.name}</Text>
                    <Text style={[styles.staffRoleText, staff.active && { color: '#2E7D32', fontWeight: '600' }]}>
                      {staff.role} • {staff.active ? 'Active' : 'Off-duty'}
                    </Text>
                  </View>
                </View>
                <Switch
                  trackColor={{ false: '#E0E0E0', true: '#D31E00' }}
                  thumbColor={staff.active ? '#fff' : '#f4f3f4'}
                  ios_backgroundColor="#3e3e3e"
                  onValueChange={() => handleToggleStaff(staff.id)}
                  value={staff.active}
                />
              </View>
            ))}
          </View>
        </View>

      </ScrollView>
    );
  };

  const renderLiveQueue = () => {
    // Filter orders by tab
    const filteredOrders = orders.filter(o => {
      if (ordersSubTab === 'Active') return o.status === 'New';
      if (ordersSubTab === 'Preparing') return o.status === 'Preparing';
      return o.status === 'Ready';
    });

    return (
      <View style={{ flex: 1 }}>
        {/* Header Block */}
        <View style={styles.queueHeaderBlock}>
          <Text style={styles.opsTitle}>GustoOps</Text>
          <Image 
            source={{ uri: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=120&q=80' }} 
            style={styles.headerProfileImage} 
          />
        </View>

        {/* Segmented top tabs */}
        <View style={styles.segmentedTopContainer}>
          {/* Active / New */}
          <TouchableOpacity 
            style={[styles.topSegmentTab, ordersSubTab === 'Active' && styles.topSegmentActive]} 
            onPress={() => setOrdersSubTab('Active')}
          >
            <Text style={[styles.topSegmentText, ordersSubTab === 'Active' && styles.topSegmentTextActive]}>
              Active ({orders.filter(o => o.status === 'New').length + 10})
            </Text>
          </TouchableOpacity>

          {/* Preparing */}
          <TouchableOpacity 
            style={[styles.topSegmentTab, ordersSubTab === 'Preparing' && styles.topSegmentActive]} 
            onPress={() => setOrdersSubTab('Preparing')}
          >
            <Text style={[styles.topSegmentText, ordersSubTab === 'Preparing' && styles.topSegmentTextActive]}>
              Preparing ({orders.filter(o => o.status === 'Preparing').length + 3})
            </Text>
          </TouchableOpacity>

          {/* Ready */}
          <TouchableOpacity 
            style={[styles.topSegmentTab, ordersSubTab === 'Ready' && styles.topSegmentActive]} 
            onPress={() => setOrdersSubTab('Ready')}
          >
            <Text style={[styles.topSegmentText, ordersSubTab === 'Ready' && styles.topSegmentTextActive]}>
              Ready ({orders.filter(o => o.status === 'Ready').length + 22})
            </Text>
          </TouchableOpacity>
        </View>

        {/* Orders Scrollable List */}
        <ScrollView contentContainerStyle={styles.queueScrollContent} showsVerticalScrollIndicator={false}>
          {filteredOrders.length === 0 ? (
            <View style={styles.emptyContainer}>
              <Ionicons name="clipboard-outline" size={48} color="#CCCCCC" />
              <Text style={styles.emptyText}>No orders in this state currently</Text>
            </View>
          ) : (
            filteredOrders.map((order) => (
              <View key={order.id} style={styles.orderCard}>
                
                {/* Order Meta Header */}
                <View style={styles.orderCardHeader}>
                  <View>
                    <Text style={styles.orderCardNumber}>#{order.id}</Text>
                    <View style={styles.orderCardTimeRow}>
                      <Ionicons name="time-outline" size={14} color="#A83B1E" />
                      <Text style={styles.orderCardTimeText}>{order.timeAgo}</Text>
                    </View>
                  </View>
                  
                  {/* Status Badge */}
                  <View style={[
                    styles.statusBadge, 
                    order.badgeStyle === 'peach' && styles.badgePeach,
                    order.badgeStyle === 'gold' && styles.badgeGold,
                    order.badgeStyle === 'pink' && styles.badgePink,
                  ]}>
                    <Text style={[
                      styles.statusBadgeText,
                      order.badgeStyle === 'peach' && styles.textPeach,
                      order.badgeStyle === 'gold' && styles.textGold,
                      order.badgeStyle === 'pink' && styles.textPink,
                    ]}>
                      {order.badgeStyle === 'peach' ? 'NEW ORDER' : order.badgeStyle === 'gold' ? 'PREPARING' : 'DELAYED'}
                    </Text>
                  </View>
                </View>

                {/* Items List inside order */}
                <View style={styles.orderItemsContainer}>
                  {order.items.map((it, idx) => (
                    <View key={idx} style={styles.itemRow}>
                      <View style={styles.itemQtyBadge}>
                        <Text style={styles.itemQtyText}>{it.qty}x</Text>
                      </View>
                      <View style={styles.itemDetailsCol}>
                        <Text style={styles.itemDetailsName}>{it.name}</Text>
                        {it.notes && <Text style={styles.itemDetailsNotes}>• {it.notes}</Text>}
                      </View>
                    </View>
                  ))}
                </View>

                {/* Action Buttons */}
                <View style={styles.orderCardActionContainer}>
                  {order.status === 'New' && (
                    <TouchableOpacity 
                      style={styles.actionBtnSolid}
                      onPress={() => handleStartPreparing(order.id)}
                    >
                      <Text style={styles.actionBtnSolidText}>Start Preparing</Text>
                    </TouchableOpacity>
                  )}
                   {order.status === 'Preparing' && (
                    <TouchableOpacity 
                      style={order.badgeStyle === 'pink' ? styles.actionBtnSolid : styles.actionBtnOutline}
                      onPress={() => handleMarkAsReady(order.id)}
                    >
                      <Text style={order.badgeStyle === 'pink' ? styles.actionBtnSolidText : styles.actionBtnOutlineText}>Mark as Ready</Text>
                    </TouchableOpacity>
                  )}
                  {order.status === 'Ready' && (
                    <View style={styles.completedBadgeRow}>
                      <Ionicons name="checkmark-circle" size={18} color="#2E7D32" />
                      <Text style={styles.completedLabelText}>Ready & Notified</Text>
                    </View>
                  )}
                </View>

              </View>
            ))
          )}
        </ScrollView>

        {/* Floating Action Button */}
        <TouchableOpacity style={styles.fabBtn} activeOpacity={0.8}>
          <Ionicons name="add" size={28} color="#FFFFFF" />
        </TouchableOpacity>
      </View>
    );
  };

  const renderActiveDeliveries = () => {
    return (
      <ScrollView contentContainerStyle={styles.scrollContent} showsVerticalScrollIndicator={false}>
        
        {/* Title */}
        <Text style={styles.deliveriesMainTitle}>Active Deliveries</Text>

        {/* Section: Current Delivery */}
        <View style={styles.sectionHeaderRow}>
          <Text style={styles.deliveriesSectionTitle}>Current Delivery</Text>
          <View style={styles.transitBadge}>
            <Text style={styles.transitBadgeText}>{currentDelivery.status}</Text>
          </View>
        </View>

        {currentDelivery.status !== 'COMPLETED' ? (
          <View style={styles.deliveryCardContainer}>
            <View style={styles.riderHeaderRow}>
              <View style={styles.riderUserCircle}>
                <Ionicons name="person" size={20} color="#D31E00" />
              </View>
              <View style={styles.riderInfoCol}>
                <Text style={styles.riderNameMain}>{currentDelivery.driverName}</Text>
                <Text style={styles.riderAddressSub}>{currentDelivery.address}</Text>
              </View>
            </View>

            {/* In-app action buttons */}
            <View style={styles.riderActionsRow}>
              <TouchableOpacity style={styles.riderBtnSmall} onPress={handleCallPress}>
                <Ionicons name="call-outline" size={18} color="#1A1A1A" style={{ marginRight: 6 }} />
                <Text style={styles.riderBtnText}>Call</Text>
              </TouchableOpacity>
              <TouchableOpacity style={styles.riderBtnSmall} onPress={handleMessagePress}>
                <Ionicons name="chatbox-outline" size={18} color="#1A1A1A" style={{ marginRight: 6 }} />
                <Text style={styles.riderBtnText}>Message</Text>
              </TouchableOpacity>
            </View>

            {/* Navigate */}
            <TouchableOpacity style={styles.navigateButton} activeOpacity={0.85}>
              <View style={styles.navLeftRow}>
                <Ionicons name="map-outline" size={18} color="#1A1A1A" style={{ marginRight: 8 }} />
                <Text style={styles.navigateBtnText}>Navigate</Text>
              </View>
              <Ionicons name="chevron-forward" size={16} color="#1A1A1A" />
            </TouchableOpacity>

            {/* Confirm button */}
            <TouchableOpacity 
              style={styles.confirmDeliveryButton} 
              onPress={handleConfirmDelivery}
              activeOpacity={0.9}
            >
              <Text style={styles.confirmDeliveryText}>Confirm Delivery</Text>
            </TouchableOpacity>
          </View>
        ) : (
          <View style={styles.deliveryCompletedStateCard}>
            <Ionicons name="checkmark-done-circle" size={48} color="#2E7D32" style={{ marginBottom: 10 }} />
            <Text style={styles.completedDriverTitle}>All Deliveries Dispatched!</Text>
            <Text style={styles.completedDriverDesc}>All ready packages are out with their respective couriers.</Text>
          </View>
        )}

        {/* Section: Ready for Pickup */}
        {pickupOrders.length > 0 && (
          <View style={styles.pickupSectionContainer}>
            <View style={styles.sectionHeaderRow}>
              <Text style={styles.deliveriesSectionTitle}>Ready for Pickup</Text>
              <Text style={styles.availableBadgeText}>{pickupOrders.length} orders available</Text>
            </View>

            {/* Horizontal Scroll view */}
            <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={styles.pickupHorizontalScroll}>
              {pickupOrders.map((o) => (
                <View key={o.id} style={styles.pickupCard}>
                  <View style={styles.pickupHeaderRow}>
                    <View style={styles.pickupBadgeId}>
                      <Text style={styles.pickupBadgeIdText}>#{o.id}</Text>
                    </View>
                    <Text style={styles.pickupTimeSub}>{o.minsAgo}</Text>
                  </View>
                  <Text style={styles.pickupStoreName}>{o.name}</Text>
                  
                  <View style={styles.pickupLocRow}>
                    <Ionicons name="location-outline" size={14} color="#666" style={{ marginRight: 4 }} />
                    <Text style={styles.pickupAddress} numberOfLines={1}>{o.address}</Text>
                  </View>

                  <View style={styles.pickupActionsRow}>
                    <TouchableOpacity style={styles.pickupBtnDetails}>
                      <Text style={styles.pickupDetailsText}>Details</Text>
                    </TouchableOpacity>
                    <TouchableOpacity 
                      style={styles.pickupBtnPickup}
                      onPress={() => handlePickUpOrder(o.id)}
                    >
                      <Text style={styles.pickupTextAction}>Pick Up</Text>
                    </TouchableOpacity>
                  </View>
                </View>
              ))}
            </ScrollView>
          </View>
        )}

        {/* Operations Footer Stats */}
        <View style={styles.opsFooterStatsCard}>
          <View style={styles.opsFooterCol}>
            <Text style={styles.opsFooterLabel}>TODAY'S PAY</Text>
            <Text style={styles.opsFooterValue}>${todaysPay.toFixed(2)}</Text>
          </View>
          <View style={styles.opsFooterDivider} />
          <View style={styles.opsFooterCol}>
            <Text style={styles.opsFooterLabel}>DELIVERIES</Text>
            <Text style={styles.opsFooterValue}>{deliveriesCount}</Text>
          </View>
        </View>

      </ScrollView>
    );
  };

  return (
    <SafeAreaView style={styles.mainContainer}>
      <StatusBar barStyle="dark-content" backgroundColor="#FFFFFF" />

      {/* Main content switches reactively depending on active tab */}
      <View style={styles.contentBody}>
        {activeTab === 'home' && renderStoreOverview()}
        {activeTab === 'orders' && renderLiveQueue()}
        {activeTab === 'map' && renderActiveDeliveries()}
      </View>

      {/* Customized Bottom Tab Bar */}
      <View style={styles.bottomTabBar}>
        {/* Home Overview */}
        <TouchableOpacity 
          style={styles.tabBarBtn} 
          onPress={() => setActiveTab('home')}
        >
          <Ionicons 
            name={activeTab === 'home' ? "home" : "home-outline"} 
            size={22} 
            color={activeTab === 'home' ? '#D31E00' : '#888888'} 
          />
          <Text style={[styles.tabBarText, activeTab === 'home' && styles.tabActiveText]}>Home</Text>
        </TouchableOpacity>

        {/* Live Orders Queue */}
        <TouchableOpacity 
          style={styles.tabBarBtn} 
          onPress={() => setActiveTab('orders')}
        >
          <Ionicons 
            name={activeTab === 'orders' ? "list" : "list-outline"} 
            size={22} 
            color={activeTab === 'orders' ? '#D31E00' : '#888888'} 
          />
          <Text style={[styles.tabBarText, activeTab === 'orders' && styles.tabActiveText]}>Orders</Text>
          {orders.filter(o => o.status === 'New').length > 0 && (
            <View style={styles.tabIndicatorBadge}>
              <Text style={styles.tabBadgeText}>{orders.filter(o => o.status === 'New').length}</Text>
            </View>
          )}
        </TouchableOpacity>

        {/* Deliveries Map */}
        <TouchableOpacity 
          style={styles.tabBarBtn} 
          onPress={() => setActiveTab('map')}
        >
          <Ionicons 
            name={activeTab === 'map' ? "map" : "map-outline"} 
            size={22} 
            color={activeTab === 'map' ? '#D31E00' : '#888888'} 
          />
          <Text style={[styles.tabBarText, activeTab === 'map' && styles.tabActiveText]}>Map</Text>
        </TouchableOpacity>

        {/* Profile (Exits back to Client portal) */}
        <TouchableOpacity 
          style={styles.tabBarBtn} 
          onPress={() => router.replace('/(tabs)/profile')}
        >
          <Ionicons 
            name="person-outline" 
            size={22} 
            color="#888888" 
          />
          <Text style={styles.tabBarText}>Profile</Text>
        </TouchableOpacity>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  mainContainer: {
    flex: 1,
    backgroundColor: '#FFFFFF',
  },
  contentBody: {
    flex: 1,
  },
  scrollContent: {
    paddingBottom: 40,
    paddingTop: 10,
  },

  // --- HOME TAB STORE OVERVIEW STYLING ---
  storeHeaderRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 20,
    marginBottom: 20,
    marginTop: 10,
  },
  adminTitle: {
    fontSize: 24,
    fontWeight: '800',
    color: '#1A1A1A',
  },
  toggleSegmentContainer: {
    flexDirection: 'row',
    backgroundColor: '#F5F5F5',
    borderRadius: 24,
    padding: 3,
  },
  segmentBtn: {
    paddingHorizontal: 16,
    paddingVertical: 7,
    borderRadius: 20,
  },
  segmentBtnActive: {
    backgroundColor: '#FFFFFF',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.08,
    shadowRadius: 3,
    elevation: 2,
  },
  segmentBtnActiveClosed: {
    backgroundColor: '#CE181B',
  },
  segmentText: {
    fontSize: 13,
    fontWeight: '700',
    color: '#888888',
  },
  segmentTextActive: {
    color: '#D31E00',
  },

  metricsContainer: {
    paddingHorizontal: 20,
    marginBottom: 25,
  },
  metricCard: {
    backgroundColor: '#FFFFFF',
    borderRadius: 20,
    padding: 18,
    marginBottom: 16,
    borderWidth: 1,
    borderColor: '#EEEEEE',
    shadowColor: '#000000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.03,
    shadowRadius: 8,
    elevation: 2,
  },
  metricHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 10,
  },
  metricLabel: {
    fontSize: 13,
    color: '#888888',
    fontWeight: '500',
  },
  metricIconBg: {
    width: 32,
    height: 32,
    borderRadius: 16,
    backgroundColor: '#FFF2F0',
    justifyContent: 'center',
    alignItems: 'center',
  },
  metricValue: {
    fontSize: 28,
    fontWeight: 'bold',
    color: '#1A1A1A',
    marginBottom: 4,
  },
  metricCurrency: {
    fontSize: 16,
    fontWeight: '600',
    color: '#555555',
  },
  trendRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginTop: 4,
  },
  trendText: {
    fontSize: 12,
    color: '#2E7D32',
    fontWeight: '600',
    marginLeft: 4,
  },
  metricSubtext: {
    fontSize: 12,
    color: '#888888',
    marginTop: 4,
  },
  staffAvatarRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginTop: 8,
  },
  staffBadgeImage: {
    width: 28,
    height: 28,
    borderRadius: 14,
    borderWidth: 2,
    borderColor: '#FFFFFF',
  },
  staffMoreBadge: {
    width: 28,
    height: 28,
    borderRadius: 14,
    backgroundColor: '#E0E0E0',
    justifyContent: 'center',
    alignItems: 'center',
    marginLeft: -10,
    borderWidth: 2,
    borderColor: '#FFFFFF',
  },
  staffMoreText: {
    fontSize: 10,
    fontWeight: 'bold',
    color: '#666666',
  },

  sectionContainer: {
    paddingHorizontal: 20,
    marginBottom: 25,
  },
  sectionHeaderRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 16,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: '800',
    color: '#1A1A1A',
  },
  viewAllLink: {
    fontSize: 13,
    color: '#D31E00',
    fontWeight: '600',
    flexDirection: 'row',
    alignItems: 'center',
  },

  liveStatusContainer: {
    backgroundColor: '#FFFFFF',
    borderRadius: 24,
    paddingVertical: 20,
    paddingHorizontal: 15,
    borderWidth: 1,
    borderColor: '#EEEEEE',
    shadowColor: '#000000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.03,
    shadowRadius: 8,
    elevation: 2,
  },
  liveStatusRow: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 12,
    paddingHorizontal: 10,
  },
  statusIconBg: {
    width: 44,
    height: 44,
    borderRadius: 22,
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 16,
  },
  statusTextCol: {
    flex: 1,
    justifyContent: 'center',
  },
  statusNumber: {
    fontSize: 22,
    fontWeight: 'bold',
    marginBottom: 2,
  },
  statusLabel: {
    fontSize: 11,
    color: '#888888',
    fontWeight: '800',
    letterSpacing: 0.8,
  },
  statusLineDivider: {
    height: 1,
    backgroundColor: '#F5F5F5',
    marginHorizontal: 10,
  },

  efficiencyContainer: {
    marginTop: 20,
    paddingHorizontal: 10,
  },
  progressBarBg: {
    height: 6,
    borderRadius: 3,
    backgroundColor: '#F0F0F0',
    flexDirection: 'row',
    overflow: 'hidden',
    marginBottom: 8,
  },
  progressBarFillRed: {
    flex: 0.15,
    backgroundColor: '#D31E00',
  },
  progressBarFillOrange: {
    flex: 0.2,
    backgroundColor: '#FFA000',
  },
  progressBarFillGreen: {
    flex: 0.65,
    backgroundColor: '#2E7D32',
  },
  efficiencyInfoRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  efficiencySub: {
    fontSize: 12,
    color: '#666666',
    fontWeight: '500',
  },

  staffRatioBadges: {
    flexDirection: 'row',
  },
  ratioBadge: {
    backgroundColor: '#F5F5F5',
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: 8,
    marginLeft: 8,
  },
  ratioBadgeText: {
    fontSize: 11,
    fontWeight: 'bold',
    color: '#555555',
  },

  teamContainer: {
    backgroundColor: '#FFFFFF',
    borderRadius: 20,
    padding: 16,
    marginBottom: 16,
    borderWidth: 1,
    borderColor: '#EEEEEE',
  },
  teamHeaderRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 12,
    borderBottomWidth: 1,
    borderBottomColor: '#F5F5F5',
    paddingBottom: 8,
  },
  teamTitle: {
    fontSize: 14,
    fontWeight: 'bold',
    color: '#333333',
  },
  staffRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingVertical: 10,
  },
  staffProfileInfo: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  staffAvatar: {
    width: 38,
    height: 38,
    borderRadius: 19,
    marginRight: 12,
  },
  staffNameCol: {
    justifyContent: 'center',
  },
  staffNameText: {
    fontSize: 14,
    fontWeight: 'bold',
    color: '#1A1A1A',
  },
  staffRoleText: {
    fontSize: 12,
    color: '#888888',
    marginTop: 2,
  },

  // --- ORDERS TAB LIVE QUEUE STYLING ---
  queueHeaderBlock: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 20,
    height: 60,
    borderBottomWidth: 1,
    borderBottomColor: '#F5F5F5',
    marginTop: 10,
  },
  opsTitle: {
    fontSize: 22,
    fontWeight: '800',
    color: '#D31E00',
  },
  headerProfileImage: {
    width: 36,
    height: 36,
    borderRadius: 18,
    borderWidth: 2,
    borderColor: '#D31E00',
  },
  segmentedTopContainer: {
    flexDirection: 'row',
    paddingHorizontal: 15,
    paddingVertical: 12,
    backgroundColor: '#FFFFFF',
    borderBottomWidth: 1,
    borderBottomColor: '#F5F5F5',
  },
  topSegmentTab: {
    flex: 1,
    height: 38,
    backgroundColor: '#F5F5F5',
    borderRadius: 19,
    justifyContent: 'center',
    alignItems: 'center',
    marginHorizontal: 4,
  },
  topSegmentActive: {
    backgroundColor: '#CE181B',
  },
  topSegmentText: {
    fontSize: 12,
    fontWeight: 'bold',
    color: '#555555',
  },
  topSegmentTextActive: {
    color: '#FFFFFF',
  },
  queueScrollContent: {
    padding: 15,
    paddingBottom: 80,
  },
  orderCard: {
    backgroundColor: '#FFFFFF',
    borderRadius: 20,
    borderWidth: 1,
    borderColor: '#EEEEEE',
    marginBottom: 16,
    overflow: 'hidden',
    shadowColor: '#000000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.02,
    shadowRadius: 6,
    elevation: 2,
  },
  orderCardHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 18,
    paddingTop: 16,
    paddingBottom: 12,
    borderBottomWidth: 1,
    borderBottomColor: '#F8F8F8',
  },
  orderCardNumber: {
    fontSize: 26,
    fontWeight: 'bold',
    color: '#1A1A1A',
    marginBottom: 4,
  },
  orderCardTimeRow: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  orderCardTimeText: {
    fontSize: 12,
    color: '#A83B1E',
    fontWeight: '600',
    marginLeft: 4,
  },
  statusBadge: {
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: 8,
  },
  badgePeach: {
    backgroundColor: '#FFF2F0',
  },
  badgeGold: {
    backgroundColor: '#FFF8EB',
  },
  badgePink: {
    backgroundColor: '#FFEBE8',
  },
  statusBadgeText: {
    fontSize: 10,
    fontWeight: 'bold',
  },
  textPeach: {
    color: '#D31E00',
  },
  textGold: {
    color: '#E65100',
  },
  textPink: {
    color: '#C62828',
  },
  orderItemsContainer: {
    paddingHorizontal: 18,
    paddingVertical: 12,
  },
  itemRow: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    marginVertical: 6,
  },
  itemQtyBadge: {
    backgroundColor: '#F5F5F5',
    paddingHorizontal: 6,
    paddingVertical: 2,
    borderRadius: 6,
    marginRight: 10,
    marginTop: 2,
  },
  itemQtyText: {
    fontSize: 12,
    fontWeight: 'bold',
    color: '#555555',
  },
  itemDetailsCol: {
    flex: 1,
  },
  itemDetailsName: {
    fontSize: 15,
    fontWeight: '700',
    color: '#1A1A1A',
  },
  itemDetailsNotes: {
    fontSize: 12,
    color: '#888888',
    marginTop: 2,
    fontStyle: 'italic',
  },
  orderCardActionContainer: {
    paddingHorizontal: 18,
    paddingBottom: 18,
    paddingTop: 6,
  },
  actionBtnSolid: {
    backgroundColor: '#D31E00',
    height: 48,
    borderRadius: 14,
    justifyContent: 'center',
    alignItems: 'center',
  },
  actionBtnSolidText: {
    color: '#FFFFFF',
    fontSize: 14,
    fontWeight: 'bold',
  },
  actionBtnOutline: {
    backgroundColor: '#FFFFFF',
    borderWidth: 1,
    borderColor: '#E0E0E0',
    height: 48,
    borderRadius: 14,
    justifyContent: 'center',
    alignItems: 'center',
    shadowColor: '#000000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.03,
    shadowRadius: 3,
  },
  actionBtnOutlineText: {
    color: '#E65100',
    fontSize: 14,
    fontWeight: 'bold',
  },
  completedBadgeRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 6,
  },
  completedLabelText: {
    fontSize: 13,
    color: '#2E7D32',
    fontWeight: '700',
    marginLeft: 6,
  },
  fabBtn: {
    position: 'absolute',
    bottom: 20,
    right: 20,
    backgroundColor: '#FF5722',
    width: 56,
    height: 56,
    borderRadius: 28,
    justifyContent: 'center',
    alignItems: 'center',
    shadowColor: '#FF5722',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.3,
    shadowRadius: 6,
    elevation: 5,
  },

  // --- MAP DELIVERIES STYLING ---
  deliveriesMainTitle: {
    fontSize: 24,
    fontWeight: '800',
    color: '#1A1A1A',
    paddingHorizontal: 20,
    marginTop: 15,
    marginBottom: 20,
  },
  deliveriesSectionTitle: {
    fontSize: 16,
    fontWeight: '800',
    color: '#1A1A1A',
  },
  transitBadge: {
    backgroundColor: '#E8F5E9',
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 8,
  },
  transitBadgeText: {
    fontSize: 10,
    fontWeight: 'bold',
    color: '#2E7D32',
  },
  deliveryCardContainer: {
    backgroundColor: '#FFFFFF',
    borderWidth: 1,
    borderColor: '#FFEBE8',
    borderRadius: 20,
    padding: 18,
    marginHorizontal: 20,
    marginBottom: 25,
    shadowColor: '#D31E00',
    shadowOffset: { width: 0, height: 6 },
    shadowOpacity: 0.02,
    shadowRadius: 10,
  },
  riderHeaderRow: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    marginBottom: 16,
  },
  riderUserCircle: {
    width: 38,
    height: 38,
    borderRadius: 19,
    backgroundColor: '#FFF2F0',
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 14,
  },
  riderInfoCol: {
    flex: 1,
  },
  riderNameMain: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#1A1A1A',
    marginBottom: 4,
  },
  riderAddressSub: {
    fontSize: 13,
    color: '#555555',
    lineHeight: 18,
  },
  riderActionsRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 14,
  },
  riderBtnSmall: {
    flex: 1,
    height: 42,
    borderRadius: 10,
    borderWidth: 1,
    borderColor: '#E0E0E0',
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    marginHorizontal: 4,
    backgroundColor: '#FFFFFF',
  },
  riderBtnText: {
    fontSize: 13,
    fontWeight: '600',
    color: '#1A1A1A',
  },
  navigateButton: {
    backgroundColor: '#FFC107',
    height: 48,
    borderRadius: 14,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 16,
    marginBottom: 12,
  },
  navLeftRow: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  navigateBtnText: {
    color: '#1A1A1A',
    fontWeight: 'bold',
    fontSize: 14,
  },
  confirmDeliveryButton: {
    backgroundColor: '#FF5722',
    height: 52,
    borderRadius: 14,
    justifyContent: 'center',
    alignItems: 'center',
    shadowColor: '#FF5722',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.2,
    shadowRadius: 6,
  },
  confirmDeliveryText: {
    color: '#FFFFFF',
    fontWeight: 'bold',
    fontSize: 15,
  },
  deliveryCompletedStateCard: {
    backgroundColor: '#FAFAFA',
    borderWidth: 1,
    borderColor: '#EEEEEE',
    borderRadius: 20,
    padding: 30,
    marginHorizontal: 20,
    marginBottom: 25,
    alignItems: 'center',
  },
  completedDriverTitle: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#1A1A1A',
    marginBottom: 6,
  },
  completedDriverDesc: {
    fontSize: 13,
    color: '#666666',
    textAlign: 'center',
    lineHeight: 18,
  },
  pickupSectionContainer: {
    marginBottom: 25,
  },
  availableBadgeText: {
    fontSize: 12,
    color: '#666666',
    fontWeight: '600',
  },
  pickupHorizontalScroll: {
    paddingHorizontal: 15,
    paddingVertical: 5,
  },
  pickupCard: {
    backgroundColor: '#FFFFFF',
    borderWidth: 1,
    borderColor: '#EEEEEE',
    borderRadius: 16,
    padding: 14,
    width: 250,
    marginHorizontal: 5,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.02,
    shadowRadius: 4,
  },
  pickupHeaderRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 10,
  },
  pickupBadgeId: {
    backgroundColor: '#FFEBE8',
    paddingHorizontal: 8,
    paddingVertical: 3,
    borderRadius: 6,
  },
  pickupBadgeIdText: {
    fontSize: 11,
    fontWeight: 'bold',
    color: '#C62828',
  },
  pickupTimeSub: {
    fontSize: 11,
    color: '#888888',
    fontWeight: '500',
  },
  pickupStoreName: {
    fontSize: 15,
    fontWeight: 'bold',
    color: '#1A1A1A',
    marginBottom: 4,
  },
  pickupLocRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 12,
  },
  pickupAddress: {
    fontSize: 12,
    color: '#666666',
    flex: 1,
  },
  pickupActionsRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  pickupBtnDetails: {
    flex: 0.45,
    height: 36,
    borderRadius: 8,
    backgroundColor: '#EEEEEE',
    justifyContent: 'center',
    alignItems: 'center',
  },
  pickupDetailsText: {
    fontSize: 12,
    fontWeight: 'bold',
    color: '#444444',
  },
  pickupBtnPickup: {
    flex: 0.5,
    height: 36,
    borderRadius: 8,
    backgroundColor: '#A83B1E',
    justifyContent: 'center',
    alignItems: 'center',
  },
  pickupTextAction: {
    fontSize: 12,
    fontWeight: 'bold',
    color: '#FFFFFF',
  },
  opsFooterStatsCard: {
    backgroundColor: '#F9F6F5',
    borderRadius: 16,
    flexDirection: 'row',
    paddingVertical: 18,
    marginHorizontal: 20,
    marginTop: 5,
    borderWidth: 1,
    borderColor: '#F0E6E4',
  },
  opsFooterCol: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
  },
  opsFooterLabel: {
    fontSize: 10,
    color: '#888888',
    fontWeight: 'bold',
    letterSpacing: 0.8,
    marginBottom: 6,
  },
  opsFooterValue: {
    fontSize: 22,
    fontWeight: '800',
    color: '#1A1A1A',
  },
  opsFooterDivider: {
    width: 1,
    backgroundColor: '#E5D5D2',
  },

  // --- CUSTOM BOTTOM TAB BAR ---
  bottomTabBar: {
    flexDirection: 'row',
    height: 60,
    borderTopWidth: 1,
    borderTopColor: '#F0F0F0',
    backgroundColor: '#FFFFFF',
    paddingBottom: 5,
  },
  tabBarBtn: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    position: 'relative',
  },
  tabBarText: {
    fontSize: 10,
    color: '#888888',
    marginTop: 4,
    fontWeight: '500',
  },
  tabActiveText: {
    color: '#D31E00',
    fontWeight: 'bold',
  },
  tabIndicatorBadge: {
    position: 'absolute',
    top: 5,
    right: width * 0.08,
    backgroundColor: '#CE181B',
    borderRadius: 8,
    minWidth: 16,
    height: 16,
    justifyContent: 'center',
    alignItems: 'center',
    paddingHorizontal: 4,
  },
  tabBadgeText: {
    color: '#FFFFFF',
    fontSize: 9,
    fontWeight: 'bold',
  },
  emptyContainer: {
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 60,
  },
  emptyText: {
    fontSize: 14,
    color: '#888888',
    marginTop: 10,
  },
});
