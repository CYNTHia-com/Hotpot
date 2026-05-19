import React, { useState } from 'react';
import { StyleSheet, View, Text, SafeAreaView, TouchableOpacity, ScrollView, StatusBar, TextInput, Image, Keyboard } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { useRouter, useLocalSearchParams } from 'expo-router';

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
  const [selectedLocation, setSelectedLocation] = useState(LOCATIONS[0]);
  const [paymentMethod, setPaymentMethod] = useState<'momo' | 'card' | 'cash'>('momo');
  const [phoneNumber, setPhoneNumber] = useState('');
  const [cardNumber, setCardNumber] = useState('');
  const [expiry, setExpiry] = useState('');
  const [cvv, setCvv] = useState('');
  const [searchQuery, setSearchQuery] = useState('');
  const [isLocationSearched, setIsLocationSearched] = useState(false);

  const handleSearchLocation = () => {
    const query = searchQuery.trim().toLowerCase();
    if (!query) return;

    const matched = LOCATIONS.find(loc => loc.name.toLowerCase().includes(query));
    if (matched) {
      setSelectedLocation(matched);
    } else {
      const customLoc = {
        name: `${searchQuery.charAt(0).toUpperCase() + searchQuery.slice(1)}, Kigali`,
        coordinates: { top: '50%', left: '45%' }
      };
      setSelectedLocation(customLoc);
    }
    setIsLocationSearched(true);
    Keyboard.dismiss();
  };

  const handlePay = () => {
    alert(`Payment of ${price} for ${name} successful!`);
    router.replace({
      pathname: '/tracking',
      params: {
        itemName: encodeURIComponent(name),
        deliveryLocation: encodeURIComponent(selectedLocation.name)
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
          <View style={styles.mapWrapper}>
            {/* Search Neighborhood Input */}
            {!isLocationSearched && (
              <View style={styles.mapSearchContainer}>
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

            {/* High-fidelity Vector Map Image Mock representing Kigali, Rwanda */}
            <Image 
              source={{ uri: 'https://images.unsplash.com/photo-1524661135-423995f22d0b?w=800&q=80' }} // Beautiful textured abstract map background
              style={styles.mapImage}
            />
            {/* Overlay Simulated Road Networks / Zones */}
            <View style={styles.mapOverlay} />
            
            {/* Interactive Location Pins */}
            {LOCATIONS.map((loc) => {
              const isSelected = selectedLocation.name === loc.name;
              return (
                <TouchableOpacity
                  key={loc.name}
                  style={[styles.pinWrapper, { top: loc.coordinates.top, left: loc.coordinates.left }]}
                  onPress={() => setSelectedLocation(loc)}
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
                </TouchableOpacity>
              );
            })}
          </View>

          {/* Location Details Panel */}
          <View style={styles.locationPanel}>
            <Text style={styles.panelTitle}>Delivery Address</Text>
            <View style={styles.addressBox}>
              <Ionicons name="map-outline" size={24} color="#D31E00" />
              <View style={styles.addressTextContainer}>
                <Text style={styles.addressTitle}>{selectedLocation.name}</Text>
                <Text style={styles.addressSubtitle}>Tap other pins on the map to change location</Text>
              </View>
              {isLocationSearched && (
                <TouchableOpacity onPress={() => setIsLocationSearched(false)} style={styles.editLocationBtn}>
                  <Ionicons name="pencil" size={20} color="#D31E00" />
                </TouchableOpacity>
              )}
            </View>

            <TouchableOpacity style={styles.confirmLocationButton} onPress={() => setStep(2)}>
              <Text style={styles.confirmLocationText}>Confirm Location & Pay</Text>
            </TouchableOpacity>
          </View>
        </View>
      ) : (
        // STEP 2: PAYMENT METHOD
        <ScrollView contentContainerStyle={styles.scrollContent}>
          {/* Order Summary */}
          <View style={styles.section}>
            <Text style={styles.sectionTitle}>Order Summary</Text>
            <View style={styles.summaryCard}>
              <View style={styles.summaryRow}>
                <Text style={styles.itemName}>{name}</Text>
                <Text style={styles.itemPrice}>{price}</Text>
              </View>
              <View style={styles.summaryRow}>
                <Text style={styles.deliveryLabel}>Delivery to</Text>
                <Text style={styles.deliveryValue}>{selectedLocation.name}</Text>
              </View>
              <View style={styles.divider} />
              <View style={styles.summaryRow}>
                <Text style={styles.totalLabel}>Total</Text>
                <Text style={styles.totalPrice}>{price}</Text>
              </View>
            </View>
          </View>

          {/* Payment Methods */}
          <View style={styles.section}>
            <Text style={styles.sectionTitle}>Payment Method</Text>
            
            <TouchableOpacity 
              style={[styles.methodCard, paymentMethod === 'momo' && styles.activeMethodCard]} 
              onPress={() => setPaymentMethod('momo')}
            >
              <Ionicons name="phone-portrait-outline" size={24} color={paymentMethod === 'momo' ? '#D31E00' : '#666'} />
              <Text style={[styles.methodText, paymentMethod === 'momo' && styles.activeMethodText]}>Mobile Money (MTN / Airtel)</Text>
              <View style={[styles.radio, paymentMethod === 'momo' && styles.activeRadio]} />
            </TouchableOpacity>

            <TouchableOpacity 
              style={[styles.methodCard, paymentMethod === 'card' && styles.activeMethodCard]} 
              onPress={() => setPaymentMethod('card')}
            >
              <Ionicons name="card-outline" size={24} color={paymentMethod === 'card' ? '#D31E00' : '#666'} />
              <Text style={[styles.methodText, paymentMethod === 'card' && styles.activeMethodText]}>Credit / Debit Card</Text>
              <View style={[styles.radio, paymentMethod === 'card' && styles.activeRadio]} />
            </TouchableOpacity>

            <TouchableOpacity 
              style={[styles.methodCard, paymentMethod === 'cash' && styles.activeMethodCard]} 
              onPress={() => setPaymentMethod('cash')}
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

          {/* Pay Button */}
          <TouchableOpacity style={styles.payButton} onPress={handlePay}>
            <Text style={styles.payButtonText}>Pay Now ({price})</Text>
          </TouchableOpacity>
        </ScrollView>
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
    borderRadius: 12,
    height: 55,
    justifyContent: 'center',
    alignItems: 'center',
    marginTop: 10,
  },
  payButtonText: {
    color: '#fff',
    fontSize: 18,
    fontWeight: 'bold',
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
});
