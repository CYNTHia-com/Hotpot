import React, { useState, useEffect } from 'react';
import { StyleSheet, View, Text, SafeAreaView, TouchableOpacity, ScrollView, StatusBar, TextInput, Keyboard, Platform, ActivityIndicator } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { useRouter, useLocalSearchParams } from 'expo-router';
import { WebView } from 'react-native-webview';
import { locationState } from '../utils/locationState';
import { cartState } from '../utils/cartState';

interface DeliveryLocation {
  name: string;
  coordinates: {
    top: any;
    left: any;
  };
}

const LOCATIONS: DeliveryLocation[] = [
  { name: 'Kicukiro, Kigali', coordinates: { top: '65%', left: '55%' } },
  { name: 'Kiyovu, Kigali', coordinates: { top: '45%', left: '35%' } },
  { name: 'Kimihurura, Kigali', coordinates: { top: '35%', left: '50%' } },
  { name: 'Nyarutarama, Kigali', coordinates: { top: '25%', left: '60%' } },
];

export default function PaymentScreen() {
  const router = useRouter();
  const { itemName, itemPrice } = useLocalSearchParams();

  const name = itemName ? decodeURIComponent(itemName as string) : 'Chicken Burger';
  const price = itemPrice ? decodeURIComponent(itemPrice as string) : '6,000 RWF';

  const [step, setStep] = useState<1 | 2>(1); // Step 1: Location Map, Step 2: Payment
  
  // Find location matching the global state
  const initialLocName = locationState.get();
  const initialLoc = LOCATIONS.find(loc => loc.name === initialLocName) || LOCATIONS[0];
  const [selectedLocation, setSelectedLocation] = useState(initialLoc);
  
  const [paymentMethod, setPaymentMethod] = useState<'momo' | 'card' | 'cash'>('momo');
  const [phoneNumber, setPhoneNumber] = useState('');
  const [cardNumber, setCardNumber] = useState('');
  const [expiry, setExpiry] = useState('');
  const [cvv, setCvv] = useState('');
  const [searchQuery, setSearchQuery] = useState('');
  const [isLocationSearched, setIsLocationSearched] = useState(false);

  // Helper to calculate dynamic distance in km based on neighborhood name in Rwanda
  const getDistanceKm = (locationName: string) => {
    const name = locationName.toLowerCase();
    if (name.includes('kiyovu')) return 0.8;
    if (name.includes('kimihurura')) return 3.5;
    if (name.includes('kicukiro')) return 6.2;
    if (name.includes('nyarutarama')) return 7.8;
    
    // Hash function for custom searched locations to give realistic distances in Rwanda
    let hash = 0;
    for (let i = 0; i < name.length; i++) {
      hash = name.charCodeAt(i) + ((hash << 5) - hash);
    }
    const minKm = 2.0;
    const maxKm = 12.0;
    const km = minKm + (Math.abs(hash) % Math.round((maxKm - minKm) * 10)) / 10;
    return parseFloat(km.toFixed(1));
  };

  const distanceKm = getDistanceKm(selectedLocation.name);
  const deliveryFee = Math.round(500 + distanceKm * 300); // 500 RWF base + 300 RWF per km
  
  const numericPrice = parseInt(price.replace(/[^0-9]/g, ''), 10) || 6000;
  const totalRwf = numericPrice + deliveryFee;
  const formattedTotal = `${totalRwf.toLocaleString()} RWF`;
  const formattedFee = `${deliveryFee.toLocaleString()} RWF`;

  // Sync selected location back to global state
  const handleSelectLocation = (loc: DeliveryLocation) => {
    setSelectedLocation(loc);
    locationState.set(loc.name);
  };

  const handleSearchLocation = () => {
    const query = searchQuery.trim().toLowerCase();
    if (!query) return;

    const matched = LOCATIONS.find(loc => loc.name.toLowerCase().includes(query));
    if (matched) {
      handleSelectLocation(matched);
    } else {
      const customLoc = {
        name: `${searchQuery.charAt(0).toUpperCase() + searchQuery.slice(1)}, Kigali`,
        coordinates: { top: '50%', left: '45%' }
      };
      handleSelectLocation(customLoc);
    }
    setIsLocationSearched(true);
    Keyboard.dismiss();
  };

  const handlePay = () => {
    cartState.clearCart();
    router.replace({
      pathname: '/tracking',
      params: {
        itemName: encodeURIComponent(name),
        deliveryLocation: encodeURIComponent(selectedLocation.name),
        orderPrice: encodeURIComponent(formattedTotal)
      }
    });
  };

  return (
    <SafeAreaView style={styles.container}>
      <StatusBar barStyle="dark-content" backgroundColor="#FDFDFD" />
      
      {/* Header */}
      <View style={styles.header}>
        <TouchableOpacity onPress={() => step === 2 ? setStep(1) : router.back()} style={styles.backButton}>
          <Ionicons name="arrow-back" size={24} color="#000" />
        </TouchableOpacity>
        <Text style={styles.headerTitle}>{step === 1 ? 'Select Delivery Location' : 'Checkout & Payment'}</Text>
        <View style={{ width: 24 }} />
      </View>

      {step === 1 ? (
        // STEP 1: MAP OF RWANDA / KIGALI
        <View style={styles.mapContainer}>
          {/* Search Neighborhood Input - Now rendered as a clean block sibling outside/above the map to avoid native touch conflicts */}
          {!isLocationSearched && (
            <View style={styles.mapSearchContainerBlock}>
              <Ionicons name="search" size={18} color="#D31E00" style={styles.mapSearchIcon} />
              <TextInput
                style={styles.mapSearchInput}
                placeholder="Enter neighborhood (e.g. Kiyovu)..."
                placeholderTextColor="#999"
                value={searchQuery}
                onChangeText={setSearchQuery}
                onSubmitEditing={handleSearchLocation}
                returnKeyType="search"
              />
              <TouchableOpacity onPress={handleSearchLocation} style={styles.mapSearchButton}>
                <Text style={styles.mapSearchButtonText}>Search</Text>
              </TouchableOpacity>
            </View>
          )}

          <View style={styles.mapWrapper}>
            {Platform.OS === 'web' ? (
              /* Real, Interactive Google Map iframe for Web */
              <View style={{ width: '100%', height: '100%', position: 'absolute' }}>
                <iframe
                  title="Google Maps"
                  src={`https://maps.google.com/maps?q=${encodeURIComponent(selectedLocation.name + ', Rwanda')}&t=&z=15&ie=UTF8&iwloc=&output=embed`}
                  style={{ width: '100%', height: '100%', border: 'none' }}
                  allowFullScreen
                  loading="lazy"
                />
              </View>
            ) : (
              /* Real, Interactive Google Map WebView for Native Mobile */
              <WebView
                style={styles.mapImage}
                source={{ uri: `https://maps.google.com/maps?q=${encodeURIComponent(selectedLocation.name + ', Rwanda')}&t=&z=15&ie=UTF8&iwloc=&output=embed` }}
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
            
            {/* Interactive Location Pins - Now touch-transparent on native mobile to allow seamless map panning */}
            <View 
              pointerEvents="none" 
              style={{ ...StyleSheet.absoluteFillObject, zIndex: 10 }}
            >
              {LOCATIONS.map((loc) => {
                const isSelected = selectedLocation.name === loc.name;
                return (
                  <View
                    key={loc.name}
                    style={[styles.pinWrapper, { top: loc.coordinates.top, left: loc.coordinates.left }]}
                  >
                    <Ionicons 
                      name="location" 
                      size={isSelected ? 40 : 28} 
                      color={isSelected ? '#D31E00' : '#888'} 
                    />
                    {isSelected && (
                      <View style={styles.pinLabel}>
                        <Text style={styles.pinLabelText}>{loc.name.split(',')[0]}</Text>
                      </View>
                    )}
                  </View>
                );
              })}
            </View>
          </View>

          {/* Location Details Panel */}
          <View style={styles.locationPanel}>
            <Text style={styles.panelTitle}>Delivery Address</Text>
            
            {/* Horizontal Neighborhood Selector Carousel */}
            <View style={{ marginBottom: 15 }}>
              <Text style={styles.neighborhoodLabel}>QUICK SELECT AREA</Text>
              <ScrollView 
                horizontal 
                showsHorizontalScrollIndicator={false}
                contentContainerStyle={styles.neighborhoodScroll}
              >
                {LOCATIONS.map((loc) => {
                  const isSelected = selectedLocation.name === loc.name;
                  return (
                    <TouchableOpacity
                      key={loc.name}
                      style={[
                        styles.neighborhoodPill,
                        isSelected && styles.neighborhoodPillSelected
                      ]}
                      onPress={() => handleSelectLocation(loc)}
                      activeOpacity={0.7}
                    >
                      <Ionicons 
                        name={isSelected ? "checkmark-circle" : "location-outline"} 
                        size={16} 
                        color={isSelected ? "#FFFFFF" : "#D31E00"} 
                        style={{ marginRight: 6 }} 
                      />
                      <Text style={[
                        styles.neighborhoodPillText,
                        isSelected && styles.neighborhoodPillTextSelected
                      ]}>
                        {loc.name.split(',')[0]}
                      </Text>
                    </TouchableOpacity>
                  );
                })}
              </ScrollView>
            </View>

            <View style={styles.addressBox}>
              <Ionicons name="map-outline" size={24} color="#D31E00" />
              <View style={styles.addressTextContainer}>
                <Text style={styles.addressTitle}>{selectedLocation.name}</Text>
                <Text style={styles.addressSubtitle}>Choose quick area or search above to update Map</Text>
              </View>
              {isLocationSearched && (
                <TouchableOpacity onPress={() => setIsLocationSearched(false)} style={styles.editLocationBtn}>
                  <Ionicons name="pencil" size={20} color="#D31E00" />
                </TouchableOpacity>
              )}
            </View>

            {/* Kilometer-based Delivery Fee Guidance Card */}
            <View style={styles.distanceGuideCard}>
              <View style={styles.guideRow}>
                <Ionicons name="navigate" size={16} color="#D31E00" />
                <Text style={styles.guideLabel}>Distance:</Text>
                <Text style={styles.guideValue}>{distanceKm} km</Text>
              </View>
              <View style={styles.guideDivider} />
              <View style={styles.guideRow}>
                <Ionicons name="bicycle" size={16} color="#2E7D32" />
                <Text style={styles.guideLabel}>Delivery Fee:</Text>
                <Text style={styles.guideValueGreen}>{formattedFee}</Text>
              </View>
            </View>

            <TouchableOpacity style={styles.confirmLocationButton} onPress={() => setStep(2)}>
              <Text style={styles.confirmLocationText}>Confirm Location & Pay</Text>
            </TouchableOpacity>
          </View>
        </View>
      ) : (
        // STEP 2: PAYMENT METHOD
        <View style={styles.step2Container}>
          <ScrollView style={styles.step2Scroll} contentContainerStyle={styles.scrollContent} showsVerticalScrollIndicator={false}>
            {/* Order Summary */}
            <View style={styles.section}>
              <Text style={styles.sectionTitle}>Order Summary</Text>
              <View style={styles.summaryCard}>
                <View style={styles.summaryRow}>
                  <Text style={styles.itemName}>{name}</Text>
                  <Text style={styles.itemPrice}>{price}</Text>
                </View>
                <View style={styles.summaryRow}>
                  <Text style={styles.deliveryLabel}>Delivery Area</Text>
                  <Text style={styles.deliveryValue}>{selectedLocation.name}</Text>
                </View>
                <View style={styles.summaryRow}>
                  <Text style={styles.deliveryLabel}>Distance</Text>
                  <Text style={styles.deliveryValue}>{distanceKm} km</Text>
                </View>
                <View style={styles.summaryRow}>
                  <Text style={styles.deliveryLabel}>Delivery Fee</Text>
                  <Text style={styles.deliveryValue}>+ {formattedFee}</Text>
                </View>
                <View style={styles.divider} />
                <View style={styles.summaryRow}>
                  <Text style={styles.totalLabel}>Total Amount</Text>
                  <Text style={styles.totalPrice}>{formattedTotal}</Text>
                </View>
              </View>
            </View>

            {/* Payment Methods */}
            <View style={styles.section}>
              <Text style={styles.sectionTitle}>Payment Method</Text>
              
              <TouchableOpacity 
                style={[styles.methodCard, paymentMethod === 'momo' && styles.activeMethodCard]} 
                onPress={() => setPaymentMethod('momo')}
                activeOpacity={0.7}
              >
                <Ionicons name="phone-portrait-outline" size={24} color={paymentMethod === 'momo' ? '#D31E00' : '#666'} />
                <Text style={[styles.methodText, paymentMethod === 'momo' && styles.activeMethodText]}>Mobile Money (MTN / Airtel)</Text>
                <View style={[styles.radio, paymentMethod === 'momo' && styles.activeRadio]} />
              </TouchableOpacity>

              <TouchableOpacity 
                style={[styles.methodCard, paymentMethod === 'card' && styles.activeMethodCard]} 
                onPress={() => setPaymentMethod('card')}
                activeOpacity={0.7}
              >
                <Ionicons name="card-outline" size={24} color={paymentMethod === 'card' ? '#D31E00' : '#666'} />
                <Text style={[styles.methodText, paymentMethod === 'card' && styles.activeMethodText]}>Credit / Debit Card</Text>
                <View style={[styles.radio, paymentMethod === 'card' && styles.activeRadio]} />
              </TouchableOpacity>

              <TouchableOpacity 
                style={[styles.methodCard, paymentMethod === 'cash' && styles.activeMethodCard]} 
                onPress={() => setPaymentMethod('cash')}
                activeOpacity={0.7}
              >
                <Ionicons name="cash-outline" size={24} color={paymentMethod === 'cash' ? '#D31E00' : '#666'} />
                <Text style={[styles.methodText, paymentMethod === 'cash' && styles.activeMethodText]}>Cash on Delivery</Text>
                <View style={[styles.radio, paymentMethod === 'cash' && styles.activeRadio]} />
              </TouchableOpacity>
            </View>

            {/* Input Details based on Method */}
            {paymentMethod === 'momo' && (
              <View style={styles.section}>
                <Text style={styles.inputLabel}>Mobile Money Number</Text>
                <TextInput
                  style={styles.input}
                  placeholder="e.g. 078XXXXXXX"
                  keyboardType="phone-pad"
                  value={phoneNumber}
                  onChangeText={setPhoneNumber}
                />
              </View>
            )}

            {paymentMethod === 'card' && (
              <View style={styles.section}>
                <Text style={styles.inputLabel}>Card Number</Text>
                <TextInput
                  style={styles.input}
                  placeholder="XXXX XXXX XXXX XXXX"
                  keyboardType="numeric"
                  value={cardNumber}
                  onChangeText={setCardNumber}
                />
                <View style={styles.row}>
                  <View style={{ flex: 1, marginRight: 10 }}>
                    <Text style={styles.inputLabel}>Expiry Date</Text>
                    <TextInput
                      style={styles.input}
                      placeholder="MM/YY"
                      keyboardType="numeric"
                      value={expiry}
                      onChangeText={setExpiry}
                    />
                  </View>
                  <View style={{ flex: 1 }}>
                    <Text style={styles.inputLabel}>CVV</Text>
                    <TextInput
                      style={styles.input}
                      placeholder="XXX"
                      keyboardType="numeric"
                      secureTextEntry
                      value={cvv}
                      onChangeText={setCvv}
                    />
                  </View>
                </View>
              </View>
            )}
            {/* Bottom padding so content is not hidden behind sticky button */}
            <View style={{ height: 20 }} />
          </ScrollView>

          {/* ✅ STICKY PAY BUTTON — always visible, always tappable */}
          <View style={styles.payButtonContainer}>
            <TouchableOpacity
              style={styles.payButton}
              onPress={handlePay}
              activeOpacity={0.85}
            >
              <Ionicons name="lock-closed" size={18} color="#fff" style={{ marginRight: 8 }} />
              <Text style={styles.payButtonText}>Pay Now · {formattedTotal}</Text>
            </TouchableOpacity>
          </View>
        </View>
      )}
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
    borderBottomWidth: 1,
    borderColor: '#EEEEEE',
  },
  backButton: {
    padding: 5,
  },
  headerTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#000',
  },
  mapContainer: {
    flex: 1,
  },
  mapWrapper: {
    flex: 1,
    position: 'relative',
    backgroundColor: '#E0F2F1',
  },
  mapImage: {
    width: '100%',
    height: '100%',
    opacity: 0.8,
  },
  mapOverlay: {
    ...StyleSheet.absoluteFillObject,
    backgroundColor: 'rgba(211, 30, 0, 0.05)', // Tint to match Hotpot brand style
  },
  pinWrapper: {
    position: 'absolute',
    alignItems: 'center',
    justifyContent: 'center',
    transform: [{ translateX: -20 }, { translateY: -40 }], // Offset pin position correctly
    zIndex: 100,
    elevation: 10,
  },
  pinLabel: {
    backgroundColor: '#fff',
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 8,
    borderWidth: 1,
    borderColor: '#EEEEEE',
    marginTop: 4,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  pinLabelText: {
    fontSize: 10,
    fontWeight: 'bold',
    color: '#333',
  },
  locationPanel: {
    backgroundColor: '#fff',
    borderTopLeftRadius: 24,
    borderTopRightRadius: 24,
    padding: 20,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: -4 },
    shadowOpacity: 0.1,
    shadowRadius: 10,
    elevation: 10,
  },
  panelTitle: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#333',
    marginBottom: 12,
  },
  addressBox: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#FAFAFA',
    padding: 15,
    borderRadius: 12,
    borderWidth: 1,
    borderColor: '#EEEEEE',
    marginBottom: 20,
  },
  addressTextContainer: {
    marginLeft: 15,
    flex: 1,
  },
  addressTitle: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#000',
  },
  addressSubtitle: {
    fontSize: 12,
    color: '#888',
    marginTop: 2,
  },
  confirmLocationButton: {
    backgroundColor: '#D31E00',
    borderRadius: 12,
    height: 55,
    justifyContent: 'center',
    alignItems: 'center',
  },
  confirmLocationText: {
    color: '#fff',
    fontSize: 16,
    fontWeight: 'bold',
  },
  scrollContent: {
    padding: 20,
  },
  step2Container: {
    flex: 1,
    flexDirection: 'column',
  },
  step2Scroll: {
    flex: 1,
  },
  payButtonContainer: {
    backgroundColor: '#FDFDFD',
    paddingHorizontal: 20,
    paddingVertical: 14,
    borderTopWidth: 1,
    borderTopColor: '#EEEEEE',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: -3 },
    shadowOpacity: 0.06,
    shadowRadius: 6,
    elevation: 8,
  },
  section: {
    marginBottom: 25,
  },
  sectionTitle: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#333',
    marginBottom: 12,
  },
  summaryCard: {
    backgroundColor: '#FAFAFA',
    borderRadius: 12,
    padding: 15,
    borderWidth: 1,
    borderColor: '#EEEEEE',
  },
  summaryRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 8,
  },
  itemName: {
    fontSize: 16,
    color: '#333',
  },
  itemPrice: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#333',
  },
  deliveryLabel: {
    fontSize: 14,
    color: '#666',
  },
  deliveryValue: {
    fontSize: 14,
    fontWeight: '600',
    color: '#333',
  },
  divider: {
    height: 1,
    backgroundColor: '#EEEEEE',
    marginVertical: 12,
  },
  totalLabel: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#000',
  },
  totalPrice: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#D31E00',
  },
  methodCard: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#fff',
    borderWidth: 1,
    borderColor: '#EEEEEE',
    borderRadius: 12,
    padding: 15,
    marginBottom: 12,
  },
  activeMethodCard: {
    borderColor: '#D31E00',
    backgroundColor: '#FDF5F5',
  },
  methodText: {
    flex: 1,
    marginLeft: 15,
    fontSize: 15,
    color: '#333',
  },
  activeMethodText: {
    color: '#D31E00',
    fontWeight: '600',
  },
  radio: {
    width: 20,
    height: 20,
    borderRadius: 10,
    borderWidth: 2,
    borderColor: '#CCC',
  },
  activeRadio: {
    borderColor: '#D31E00',
    backgroundColor: '#D31E00',
  },
  inputLabel: {
    fontSize: 14,
    color: '#666',
    marginBottom: 8,
  },
  input: {
    backgroundColor: '#FAFAFA',
    borderWidth: 1,
    borderColor: '#EEEEEE',
    borderRadius: 8,
    padding: 12,
    fontSize: 16,
    color: '#333',
    marginBottom: 15,
  },
  row: {
    flexDirection: 'row',
  },
  payButton: {
    backgroundColor: '#D31E00',
    borderRadius: 14,
    height: 56,
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    width: '100%',
    shadowColor: '#D31E00',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.35,
    shadowRadius: 8,
    elevation: 6,
  },
  payButtonText: {
    color: '#fff',
    fontSize: 17,
    fontWeight: 'bold',
    letterSpacing: 0.3,
  },
  mapSearchContainer: {
    position: 'absolute',
    top: 15,
    left: 15,
    right: 15,
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#fff',
    borderRadius: 12,
    paddingHorizontal: 15,
    height: 50,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.15,
    shadowRadius: 5,
    elevation: 5,
    zIndex: 100,
  },
  mapSearchIcon: {
    marginRight: 10,
  },
  mapSearchInput: {
    flex: 1,
    height: '100%',
    fontSize: 14,
    color: '#000',
  },
  mapSearchButton: {
    backgroundColor: '#D31E00',
    paddingHorizontal: 12,
    height: 36,
    borderRadius: 8,
    justifyContent: 'center',
    alignItems: 'center',
    marginLeft: 5,
  },
  mapSearchButtonText: {
    color: '#fff',
    fontSize: 12,
    fontWeight: 'bold',
  },
  editLocationBtn: {
    padding: 5,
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
  distanceGuideCard: {
    backgroundColor: '#FAFAFA',
    borderRadius: 12,
    padding: 12,
    borderWidth: 1,
    borderColor: '#EEEEEE',
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: 20,
  },
  guideRow: {
    flexDirection: 'row',
    alignItems: 'center',
    flex: 1,
    justifyContent: 'center',
  },
  guideLabel: {
    fontSize: 13,
    color: '#666666',
    marginLeft: 6,
    marginRight: 4,
    fontWeight: '500',
  },
  guideValue: {
    fontSize: 14,
    fontWeight: 'bold',
    color: '#1A1A1A',
  },
  guideValueGreen: {
    fontSize: 14,
    fontWeight: 'bold',
    color: '#2E7D32',
  },
  guideDivider: {
    width: 1,
    height: 24,
    backgroundColor: '#E0E0E0',
    marginHorizontal: 12,
  },
  mapSearchContainerBlock: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#fff',
    borderRadius: 12,
    paddingHorizontal: 15,
    height: 50,
    marginHorizontal: 15,
    marginVertical: 10,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
    borderWidth: 1,
    borderColor: '#EEEEEE',
  },
  neighborhoodLabel: {
    fontSize: 10,
    fontWeight: 'bold',
    color: '#888888',
    letterSpacing: 1,
    marginBottom: 8,
    textTransform: 'uppercase',
  },
  neighborhoodScroll: {
    paddingVertical: 5,
  },
  neighborhoodPill: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#FAFAFA',
    paddingHorizontal: 16,
    paddingVertical: 8,
    borderRadius: 20,
    marginRight: 10,
    borderWidth: 1,
    borderColor: '#EEEEEE',
  },
  neighborhoodPillSelected: {
    backgroundColor: '#D31E00',
    borderColor: '#D31E00',
  },
  neighborhoodPillText: {
    fontSize: 13,
    fontWeight: '600',
    color: '#666666',
  },
  neighborhoodPillTextSelected: {
    color: '#FFFFFF',
    fontWeight: 'bold',
  },
});
