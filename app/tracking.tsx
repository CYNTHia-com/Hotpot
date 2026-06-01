import React, { useEffect, useRef, useState } from 'react';
import { StyleSheet, View, Text, SafeAreaView, TouchableOpacity, Image, Animated, StatusBar, Platform, ActivityIndicator, ScrollView, Alert, Linking } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { useRouter, useLocalSearchParams } from 'expo-router';
import { WebView } from 'react-native-webview';
import { authState } from '../utils/authState';

const STATUS_STEPS = [
  { label: 'Order Confirmed', desc: 'We have received your order' },
  { label: 'Preparing Food', desc: 'The kitchen is cooking your meal' },
  { label: 'Out for Delivery', desc: 'Rider is carrying your food' },
  { label: 'Arrived', desc: 'Enjoy your Hotpot!' },
];

export default function TrackingScreen() {
  const router = useRouter();
  const { itemName, deliveryLocation, orderPrice } = useLocalSearchParams();

  const name = itemName ? decodeURIComponent(itemName as string) : 'Chicken Burger';
  const location = deliveryLocation ? decodeURIComponent(deliveryLocation as string) : 'Kicukiro, Kigali';
  const finalPrice = orderPrice ? decodeURIComponent(orderPrice as string) : '12,900 RWF';

  const [currentStep, setCurrentStep] = useState(0);
  const [eta, setEta] = useState(25);

  const handleCallRider = (phone: string = '+250 788 999 888', name: string = 'Emmanuel') => {
    const url = `tel:${phone}`;
    Linking.openURL(url).catch(() => {
      Alert.alert('Calling Rider', `Dialing ${name} (${phone})...`);
    });
  };

  const handleMessageRider = (phone: string = '+250 788 999 888', name: string = 'Emmanuel') => {
    const url = `sms:${phone}`;
    Linking.openURL(url).catch(() => {
      Alert.alert('Messaging Rider', `Opening SMS to ${name} (${phone})...`);
    });
  };

  // Animation values for rider position on the map
  const riderX = useRef(new Animated.Value(30)).current;
  const riderY = useRef(new Animated.Value(150)).current;

  useEffect(() => {
    // Stage 1: Preparing Food (after 4s)
    const timer1 = setTimeout(() => {
      setCurrentStep(1);
      setEta(20);
    }, 4000);

    // Stage 2: Out for Delivery (after 8s) + Start Rider Animation
    const timer2 = setTimeout(() => {
      setCurrentStep(2);
      setEta(12);
      
      // Animate rider movement from restaurant to destination
      Animated.parallel([
        Animated.timing(riderX, {
          toValue: 240,
          duration: 8000,
          useNativeDriver: false,
        }),
        Animated.timing(riderY, {
          toValue: 80,
          duration: 8000,
          useNativeDriver: false,
        }),
      ]).start();
    }, 8000);

    // Stage 3: Arrived (after 16s)
    const timer3 = setTimeout(() => {
      setCurrentStep(3);
      setEta(0);
    }, 16000);

    return () => {
      clearTimeout(timer1);
      clearTimeout(timer2);
      clearTimeout(timer3);
    };
  }, []);

  return (
    <SafeAreaView style={styles.container}>
      <StatusBar barStyle="dark-content" backgroundColor="#FDFDFD" />

      {/* Header */}
      <View style={styles.header}>
        <TouchableOpacity onPress={() => router.replace('/(tabs)')} style={styles.backButton}>
          <Ionicons name="arrow-back" size={24} color="#000" />
        </TouchableOpacity>
        <View style={styles.headerTextContainer}>
          <Text style={styles.headerTitle}>Live Tracking</Text>
          <Text style={styles.headerSubtitle}>Order #HP-9831</Text>
        </View>
      </View>

      {/* Interactive Google Map Area */}
      <View style={styles.mapContainer}>
        {Platform.OS === 'web' ? (
          /* Real, Interactive Google Map iframe for Web */
          <View style={{ width: '100%', height: '100%', position: 'absolute' }}>
            <iframe
              title="Google Maps"
              src={`https://maps.google.com/maps?q=${encodeURIComponent(location + ', Rwanda')}&t=&z=15&ie=UTF8&iwloc=&output=embed`}
              style={{ width: '100%', height: '100%', border: 'none' }}
              allowFullScreen
              loading="lazy"
            />
          </View>
        ) : (
          /* Real, Interactive Google Map WebView for Native Mobile */
          <WebView
            style={styles.mapImage}
            source={{ uri: `https://maps.google.com/maps?q=${encodeURIComponent(location + ', Rwanda')}&t=&z=15&ie=UTF8&iwloc=&output=embed` }}
            javaScriptEnabled={true}
            domStorageEnabled={true}
            startInLoadingState={true}
            renderLoading={() => (
              <View style={styles.webviewLoading}>
                <ActivityIndicator size="small" color="#D31E00" />
              </View>
            )}
          />
        )}

        {/* Restaurant Pin */}
        <View style={[styles.pin, { top: 160, left: 20 }]}>
          <View style={styles.pinDot} />
          <View style={styles.labelContainer}>
            <Text style={styles.labelText}>Hotpot Kitchen</Text>
          </View>
        </View>

        {/* Destination Pin */}
        <View style={[styles.pin, { top: 70, left: 250 }]}>
          <Ionicons name="location" size={30} color="#D31E00" />
          <View style={styles.labelContainer}>
            <Text style={styles.labelText}>{location.split(',')[0]}</Text>
          </View>
        </View>

        {/* Animated Rider */}
        <Animated.View style={[styles.riderContainer, { left: riderX, top: riderY }]}>
          <View style={styles.riderCircle}>
            <Ionicons name="bicycle" size={22} color="#fff" />
          </View>
          <View style={styles.pulseRing} />
        </Animated.View>
      </View>

      {/* Delivery Details & Status Card */}
      <View style={styles.bottomCard}>
        <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={{ paddingBottom: 20 }}>
          {/* Estimated Arrival Banner */}
          <View style={styles.etaRow}>
            <View>
              <Text style={styles.etaLabel}>Estimated Arrival</Text>
              <Text style={styles.etaValue}>{eta > 0 ? `${eta} mins` : 'Food Arrived!'}</Text>
            </View>
            <View style={styles.itemBadge}>
              <Text style={styles.itemBadgeText}>Active Delivery</Text>
            </View>
          </View>

          {/* Status Timeline */}
          <View style={styles.statusTimeline}>
            {STATUS_STEPS.map((step, index) => {
              const isCompleted = index <= currentStep;
              const isCurrent = index === currentStep;

              return (
                <View key={step.label} style={styles.timelineStep}>
                  <View style={styles.timelineIndicators}>
                    <View style={[
                      styles.timelineDot,
                      isCompleted && styles.completedDot,
                      isCurrent && styles.currentDot
                    ]} />
                    {index < STATUS_STEPS.length - 1 && (
                      <View style={[styles.timelineLine, index < currentStep && styles.completedLine]} />
                    )}
                  </View>
                  <View style={styles.timelineContent}>
                    <Text style={[styles.stepLabel, isCompleted && styles.completedStepLabel]}>{step.label}</Text>
                    <Text style={styles.stepDesc}>{step.desc}</Text>
                  </View>
                </View>
              );
            })}
          </View>

          {/* Rider Profile Card */}
          <View style={styles.riderProfileCard}>
            <Image
              source={{ uri: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=100&q=80' }}
              style={styles.riderAvatar}
            />
            <View style={styles.riderDetails}>
              <Text style={styles.riderName}>Emmanuel</Text>
              <View style={styles.riderRatingRow}>
                <Ionicons name="star" size={14} color="#FFB800" />
                <Text style={styles.riderRatingText}>4.9 (Rider)</Text>
              </View>
            </View>
            <View style={styles.riderActions}>
              <TouchableOpacity style={styles.actionButton} onPress={() => handleCallRider()}>
                <Ionicons name="call" size={20} color="#D31E00" />
              </TouchableOpacity>
              <TouchableOpacity style={styles.actionButton} onPress={() => handleMessageRider()}>
                <Ionicons name="chatbubble" size={20} color="#D31E00" />
              </TouchableOpacity>
            </View>
          </View>

          {/* Order Summary section matching Figma */}
          <View style={styles.orderSummarySection}>
            <Text style={styles.orderSummaryTitle}>Order Summary</Text>
            {name.split(', ').filter(i => i.trim() !== '').map((itemStr, index) => (
              <View key={index} style={styles.orderSummaryItemRow}>
                <Ionicons name="fast-food-outline" size={16} color="#666" style={{ marginRight: 6 }} />
                <Text style={styles.orderSummaryItemText}>{itemStr}</Text>
              </View>
            ))}
            <View style={styles.orderSummaryDivider} />
            <View style={styles.orderSummaryTotalRow}>
              <Text style={styles.orderSummaryTotalLabel}>Total Paid</Text>
              <Text style={styles.orderSummaryTotalValue}>{finalPrice}</Text>
            </View>
          </View>

          {/* Return Button */}
          {currentStep === 3 && (
            <TouchableOpacity 
              style={styles.doneButton} 
              onPress={() => {
                // Return to home page
                router.replace('/(tabs)');
              }}
            >
              <Text style={styles.doneButtonText}>Done</Text>
            </TouchableOpacity>
          )}
        </ScrollView>
      </View>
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
    alignItems: 'center',
    paddingHorizontal: 20,
    paddingVertical: 15,
    borderBottomWidth: 1,
    borderColor: '#EEEEEE',
  },
  backButton: {
    marginRight: 15,
    padding: 4,
  },
  headerTextContainer: {
    flex: 1,
  },
  headerTitle: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#000',
  },
  headerSubtitle: {
    fontSize: 12,
    color: '#666',
    marginTop: 2,
  },
  mapContainer: {
    flex: 1,
    position: 'relative',
    backgroundColor: '#E8F5E9',
  },
  mapImage: {
    width: '100%',
    height: '100%',
    opacity: 0.7,
  },
  mapOverlay: {
    ...StyleSheet.absoluteFillObject,
    backgroundColor: 'rgba(211, 30, 0, 0.03)',
  },
  pin: {
    position: 'absolute',
    alignItems: 'center',
  },
  pinDot: {
    width: 14,
    height: 14,
    borderRadius: 7,
    backgroundColor: '#FFB800',
    borderWidth: 2,
    borderColor: '#fff',
  },
  labelContainer: {
    backgroundColor: '#fff',
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 6,
    borderWidth: 1,
    borderColor: '#EEEEEE',
    marginTop: 4,
  },
  labelText: {
    fontSize: 10,
    fontWeight: 'bold',
    color: '#333',
  },
  riderContainer: {
    position: 'absolute',
    alignItems: 'center',
    justifyContent: 'center',
  },
  riderCircle: {
    backgroundColor: '#D31E00',
    width: 38,
    height: 38,
    borderRadius: 19,
    justifyContent: 'center',
    alignItems: 'center',
    zIndex: 10,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.2,
    shadowRadius: 4,
    elevation: 5,
  },
  pulseRing: {
    position: 'absolute',
    width: 50,
    height: 50,
    borderRadius: 25,
    backgroundColor: 'rgba(211, 30, 0, 0.2)',
    zIndex: 1,
  },
  bottomCard: {
    backgroundColor: '#fff',
    borderTopLeftRadius: 24,
    borderTopRightRadius: 24,
    padding: 20,
    maxHeight: '55%',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: -4 },
    shadowOpacity: 0.08,
    shadowRadius: 10,
    elevation: 8,
  },
  etaRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 20,
  },
  etaLabel: {
    fontSize: 14,
    color: '#666',
  },
  etaValue: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#000',
    marginTop: 4,
  },
  itemBadge: {
    backgroundColor: '#F5EAE9',
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 8,
  },
  itemBadgeText: {
    color: '#D31E00',
    fontWeight: 'bold',
    fontSize: 12,
  },
  statusTimeline: {
    marginBottom: 20,
  },
  timelineStep: {
    flexDirection: 'row',
    marginBottom: 15,
  },
  timelineIndicators: {
    alignItems: 'center',
    marginRight: 15,
    width: 20,
  },
  timelineDot: {
    width: 12,
    height: 12,
    borderRadius: 6,
    backgroundColor: '#E0E0E0',
  },
  completedDot: {
    backgroundColor: '#D31E00',
  },
  currentDot: {
    backgroundColor: '#D31E00',
    borderWidth: 2,
    borderColor: '#F5EAE9',
    transform: [{ scale: 1.2 }],
  },
  timelineLine: {
    width: 2,
    flex: 1,
    backgroundColor: '#E0E0E0',
    marginVertical: 4,
  },
  completedLine: {
    backgroundColor: '#D31E00',
  },
  timelineContent: {
    flex: 1,
  },
  stepLabel: {
    fontSize: 14,
    fontWeight: '600',
    color: '#888',
  },
  completedStepLabel: {
    color: '#000',
  },
  stepDesc: {
    fontSize: 12,
    color: '#888',
    marginTop: 2,
  },
  riderProfileCard: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#FAFAFA',
    padding: 12,
    borderRadius: 16,
    borderWidth: 1,
    borderColor: '#EEEEEE',
  },
  riderAvatar: {
    width: 44,
    height: 44,
    borderRadius: 22,
  },
  riderDetails: {
    flex: 1,
    marginLeft: 12,
  },
  riderName: {
    fontSize: 15,
    fontWeight: 'bold',
    color: '#000',
  },
  riderRatingRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginTop: 4,
  },
  riderRatingText: {
    fontSize: 12,
    color: '#666',
    marginLeft: 4,
  },
  riderActions: {
    flexDirection: 'row',
  },
  actionButton: {
    backgroundColor: '#fff',
    borderWidth: 1,
    borderColor: '#EEEEEE',
    width: 40,
    height: 40,
    borderRadius: 20,
    justifyContent: 'center',
    alignItems: 'center',
    marginLeft: 8,
  },
  doneButton: {
    backgroundColor: '#D31E00',
    borderRadius: 12,
    height: 50,
    justifyContent: 'center',
    alignItems: 'center',
    marginTop: 15,
  },
  doneButtonText: {
    color: '#fff',
    fontSize: 16,
    fontWeight: 'bold',
  },
  orderSummarySection: {
    backgroundColor: '#FAFAFA',
    borderRadius: 12,
    padding: 12,
    borderWidth: 1,
    borderColor: '#EEEEEE',
    marginTop: 15,
  },
  orderSummaryTitle: {
    fontSize: 14,
    fontWeight: 'bold',
    color: '#333333',
    marginBottom: 8,
  },
  orderSummaryItemRow: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 4,
  },
  orderSummaryItemText: {
    fontSize: 13,
    color: '#555555',
  },
  orderSummaryDivider: {
    height: 1,
    backgroundColor: '#EEEEEE',
    marginVertical: 8,
  },
  orderSummaryTotalRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  orderSummaryTotalLabel: {
    fontSize: 13,
    fontWeight: 'bold',
    color: '#333333',
  },
  orderSummaryTotalValue: {
    fontSize: 14,
    fontWeight: 'bold',
    color: '#D31E00',
  },
  webviewLoading: {
    position: 'absolute',
    left: 0,
    right: 0,
    top: 0,
    bottom: 0,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: '#FFFFFF',
  },
});
