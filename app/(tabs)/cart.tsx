import React, { useState, useEffect } from 'react';
import { StyleSheet, View, Text, Image, SafeAreaView, ScrollView, TouchableOpacity, TextInput, StatusBar } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { useRouter } from 'expo-router';
import { cartState, CartItem } from '../../utils/cartState';
import { locationState } from '../../utils/locationState';
import { languageState, LanguageCode } from '../../utils/languageState';

export default function CartScreen() {
  const router = useRouter();
  const [cartInfo, setCartInfo] = useState(cartState.get());
  const [location, setLocation] = useState(locationState.get());
  const [couponCode, setCouponCode] = useState('');
  const [couponApplied, setCouponApplied] = useState(false);
  const [discount, setDiscount] = useState(0);
  const [activeLang, setActiveLang] = useState<LanguageCode>(languageState.get().language);

  useEffect(() => {
    const unsubscribeCart = cartState.subscribe((state) => {
      setCartInfo(state);
    });
    const unsubscribeLoc = locationState.subscribe((loc) => {
      setLocation(loc);
    });
    const unsubscribeLang = languageState.subscribe((state) => {
      setActiveLang(state.language);
    });
    return () => {
      unsubscribeCart();
      unsubscribeLoc();
      unsubscribeLang();
    };
  }, []);

  const handleApplyCoupon = () => {
    if (couponCode.trim().toLowerCase() === 'hotpot10') {
      setCouponApplied(true);
      setDiscount(Math.round(cartInfo.subtotal * 0.1)); // 10% discount
      alert('Promo code applied successfully! 10% discount added.');
    } else if (couponCode.trim() !== '') {
      alert('Invalid promo code. Try "HOTPOT10"');
    }
  };

  const handleProceedToPayment = () => {
    if (cartInfo.items.length === 0) return;
    
    // Pass the calculated total (including discount if applicable)
    const finalTotal = cartInfo.total - discount;
    
    router.push({
      pathname: '/payment',
      params: { 
        itemName: encodeURIComponent(cartInfo.items.map(i => `${i.quantity}x ${i.name}`).join(', ')), 
        itemPrice: encodeURIComponent(`${finalTotal.toLocaleString()} RWF`) 
      }
    });
  };

  const finalTotal = cartInfo.total - discount;

  if (cartInfo.items.length === 0) {
    return (
      <SafeAreaView style={styles.emptyContainer}>
        <StatusBar barStyle="dark-content" backgroundColor="#FFFFFF" />
        <View style={styles.emptyContent}>
          <View style={styles.emptyIconContainer}>
            <Ionicons name="cart-outline" size={80} color="#D31E00" />
          </View>
          <Text style={styles.emptyTitle}>{languageState.t('cart_empty', 'Your Cart is Empty', activeLang)}</Text>
          <Text style={styles.emptySubtitle}>
            {languageState.t('cart_empty_sub', 'Add delicious meals from the home screen or categories to start your order.', activeLang)}
          </Text>
          <TouchableOpacity 
            style={styles.browseButton} 
            onPress={() => router.push('/(tabs)')}
          >
            <Text style={styles.browseButtonText}>{languageState.t('browse_menu', 'Browse Menu', activeLang)}</Text>
          </TouchableOpacity>
        </View>
      </SafeAreaView>
    );
  }

  return (
    <SafeAreaView style={styles.container}>
      <StatusBar barStyle="dark-content" backgroundColor="#FFFFFF" />
      
      {/* Header */}
      <View style={styles.header}>
        <Text style={styles.headerTitle}>{languageState.t('your_cart', 'Your Cart', activeLang)}</Text>
        <TouchableOpacity onPress={() => cartState.clearCart()} style={styles.clearAllBtn}>
          <Text style={styles.clearAllText}>{languageState.t('clear_all', 'Clear All', activeLang)}</Text>
        </TouchableOpacity>
      </View>

      <ScrollView contentContainerStyle={styles.scrollContent} showsVerticalScrollIndicator={false}>
        {/* Cart Items List */}
        <View style={styles.itemsSection}>
            {cartInfo.items.map((item) => (
            <View key={item.id} style={styles.itemCard}>
              <Image source={typeof item.image === 'string' ? { uri: item.image } : item.image} style={styles.itemImage} />
              
              <View style={styles.itemDetails}>
                <Text style={styles.itemName}>{item.name}</Text>
                <Text style={styles.itemOption}>{languageState.t('standard', 'Standard', activeLang)}</Text>
                <Text style={styles.itemPrice}>{item.priceStr}</Text>
              </View>

              {/* Quantity Selector */}
              <View style={styles.quantityContainer}>
                <TouchableOpacity 
                  style={styles.quantityBtn} 
                  onPress={() => cartState.updateQuantity(item.id, item.quantity - 1)}
                >
                  <Ionicons name="remove" size={16} color="#333" />
                </TouchableOpacity>
                <Text style={styles.quantityText}>{item.quantity}</Text>
                <TouchableOpacity 
                  style={styles.quantityBtn} 
                  onPress={() => cartState.updateQuantity(item.id, item.quantity + 1)}
                >
                  <Ionicons name="add" size={16} color="#333" />
                </TouchableOpacity>
              </View>
            </View>
          ))}
        </View>

        {/* Promo Code Coupon Section */}
        <View style={styles.couponSection}>
          <TextInput
            style={styles.couponInput}
            placeholder={languageState.t('coupon_placeholder', 'Apply Coupon (e.g. HOTPOT10)', activeLang)}
            placeholderTextColor="#999"
            value={couponCode}
            onChangeText={setCouponCode}
            editable={!couponApplied}
          />
          <TouchableOpacity 
            style={[styles.couponBtn, couponApplied && styles.couponBtnApplied]} 
            onPress={handleApplyCoupon}
            disabled={couponApplied}
          >
            <Text style={styles.couponBtnText}>
              {couponApplied ? languageState.t('applied', 'Applied', activeLang) : languageState.t('apply_coupon', 'Apply', activeLang)}
            </Text>
          </TouchableOpacity>
        </View>

        {/* Delivery Details */}
        <View style={styles.deliverySection}>
          <View style={styles.sectionHeader}>
            <Ionicons name="location-outline" size={18} color="#D31E00" />
            <Text style={styles.sectionTitle}>{languageState.t('delivery_location', 'Delivery Location', activeLang)}</Text>
          </View>
          
          <View style={styles.deliveryCard}>
            <View style={styles.deliveryInfo}>
              <Text style={styles.deliveryAddressTitle}>{location}</Text>
              <Text style={styles.deliveryTimeText}>{languageState.t('est_delivery', 'Estimated delivery in 25 mins', activeLang)}</Text>
            </View>
            <TouchableOpacity onPress={() => router.push('/welcome')} style={styles.changeAddressBtn}>
              <Text style={styles.changeAddressText}>{languageState.t('change', 'Change', activeLang)}</Text>
            </TouchableOpacity>
          </View>
        </View>

        {/* Order Summary Calculations */}
        <View style={styles.summarySection}>
          <Text style={styles.summaryTitle}>{languageState.t('bill_summary', 'Bill Summary', activeLang)}</Text>
          
          <View style={styles.summaryRow}>
            <Text style={styles.summaryLabel}>{languageState.t('subtotal', 'Subtotal', activeLang)}</Text>
            <Text style={styles.summaryValue}>{cartInfo.subtotal.toLocaleString()} RWF</Text>
          </View>
          
          {discount > 0 && (
            <View style={styles.summaryRow}>
              <Text style={styles.summaryLabelDiscount}>{languageState.t('promo_discount', 'Promo Discount (10%)', activeLang)}</Text>
              <Text style={styles.summaryValueDiscount}>-{discount.toLocaleString()} RWF</Text>
            </View>
          )}

          <View style={styles.summaryRow}>
            <Text style={styles.summaryLabel}>{languageState.t('delivery_fee', 'Delivery Fee', activeLang)}</Text>
            <Text style={styles.summaryValue}>{cartInfo.deliveryFee.toLocaleString()} RWF</Text>
          </View>

          <View style={styles.summaryRow}>
            <Text style={styles.summaryLabel}>{languageState.t('taxes', 'Taxes (18% VAT)', activeLang)}</Text>
            <Text style={styles.summaryValue}>{cartInfo.taxes.toLocaleString()} RWF</Text>
          </View>

          <View style={styles.summaryDivider} />

          <View style={styles.summaryRow}>
            <Text style={styles.totalLabel}>{languageState.t('total_amount', 'Total Amount', activeLang)}</Text>
            <Text style={styles.totalValue}>{finalTotal.toLocaleString()} RWF</Text>
          </View>
        </View>

      </ScrollView>

      {/* Action Button */}
      <View style={styles.footerButtonContainer}>
        <TouchableOpacity 
          style={styles.checkoutButton}
          onPress={handleProceedToPayment}
          activeOpacity={0.8}
        >
          <Text style={styles.checkoutButtonText}>{languageState.t('proceed_payment', 'Proceed to Payment', activeLang)}</Text>
          <Ionicons name="arrow-forward" size={18} color="#FFFFFF" />
        </TouchableOpacity>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#FAFAFA',
  },
  emptyContainer: {
    flex: 1,
    backgroundColor: '#FFFFFF',
    justifyContent: 'center',
    alignItems: 'center',
  },
  emptyContent: {
    paddingHorizontal: 40,
    alignItems: 'center',
  },
  emptyIconContainer: {
    width: 140,
    height: 140,
    borderRadius: 70,
    backgroundColor: '#FFF2F0',
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 25,
  },
  emptyTitle: {
    fontSize: 22,
    fontWeight: 'bold',
    color: '#1A1A1A',
    marginBottom: 10,
  },
  emptySubtitle: {
    fontSize: 14,
    color: '#666666',
    textAlign: 'center',
    lineHeight: 20,
    marginBottom: 30,
  },
  browseButton: {
    backgroundColor: '#D31E00',
    paddingHorizontal: 30,
    paddingVertical: 14,
    borderRadius: 25,
    elevation: 3,
    shadowColor: '#D31E00',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.2,
    shadowRadius: 6,
  },
  browseButtonText: {
    color: '#FFFFFF',
    fontSize: 15,
    fontWeight: 'bold',
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 20,
    height: 60,
    backgroundColor: '#FFFFFF',
    borderBottomWidth: 1,
    borderBottomColor: '#F0F0F0',
  },
  headerTitle: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#1A1A1A',
  },
  clearAllBtn: {
    padding: 5,
  },
  clearAllText: {
    color: '#D31E00',
    fontSize: 14,
    fontWeight: '600',
  },
  scrollContent: {
    padding: 15,
  },
  itemsSection: {
    marginBottom: 20,
  },
  itemCard: {
    flexDirection: 'row',
    backgroundColor: '#FFFFFF',
    borderRadius: 16,
    padding: 12,
    alignItems: 'center',
    marginBottom: 12,
    borderWidth: 1,
    borderColor: '#EEEEEE',
  },
  itemImage: {
    width: 65,
    height: 65,
    borderRadius: 12,
  },
  itemDetails: {
    flex: 1,
    marginLeft: 12,
  },
  itemName: {
    fontSize: 15,
    fontWeight: 'bold',
    color: '#1A1A1A',
    marginBottom: 2,
  },
  itemOption: {
    fontSize: 12,
    color: '#888888',
    marginBottom: 4,
  },
  itemPrice: {
    fontSize: 14,
    fontWeight: 'bold',
    color: '#D31E00',
  },
  quantityContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#F5F5F5',
    borderRadius: 10,
    padding: 4,
  },
  quantityBtn: {
    width: 28,
    height: 28,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: '#FFFFFF',
    borderRadius: 8,
  },
  quantityText: {
    fontSize: 14,
    fontWeight: 'bold',
    color: '#1A1A1A',
    marginHorizontal: 12,
  },
  couponSection: {
    flexDirection: 'row',
    backgroundColor: '#FFFFFF',
    borderRadius: 12,
    borderWidth: 1,
    borderColor: '#EEEEEE',
    padding: 6,
    marginBottom: 20,
    alignItems: 'center',
  },
  couponInput: {
    flex: 1,
    height: 44,
    paddingHorizontal: 12,
    fontSize: 14,
    color: '#333333',
  },
  couponBtn: {
    backgroundColor: '#D31E00',
    paddingHorizontal: 16,
    height: 40,
    borderRadius: 8,
    justifyContent: 'center',
    alignItems: 'center',
  },
  couponBtnApplied: {
    backgroundColor: '#2E7D32',
  },
  couponBtnText: {
    color: '#FFFFFF',
    fontSize: 13,
    fontWeight: 'bold',
  },
  deliverySection: {
    marginBottom: 20,
  },
  sectionHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 10,
    paddingHorizontal: 5,
  },
  sectionTitle: {
    fontSize: 14,
    fontWeight: 'bold',
    color: '#666666',
    marginLeft: 6,
  },
  deliveryCard: {
    flexDirection: 'row',
    backgroundColor: '#FFFFFF',
    borderRadius: 16,
    padding: 15,
    alignItems: 'center',
    borderWidth: 1,
    borderColor: '#EEEEEE',
  },
  deliveryInfo: {
    flex: 1,
  },
  deliveryAddressTitle: {
    fontSize: 15,
    fontWeight: 'bold',
    color: '#1A1A1A',
    marginBottom: 2,
  },
  deliveryTimeText: {
    fontSize: 12,
    color: '#888888',
  },
  changeAddressBtn: {
    paddingVertical: 6,
    paddingHorizontal: 12,
    borderRadius: 8,
    backgroundColor: '#FFF2F0',
  },
  changeAddressText: {
    color: '#D31E00',
    fontSize: 12,
    fontWeight: 'bold',
  },
  summarySection: {
    backgroundColor: '#FFFFFF',
    borderRadius: 16,
    padding: 15,
    borderWidth: 1,
    borderColor: '#EEEEEE',
    marginBottom: 30,
  },
  summaryTitle: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#1A1A1A',
    marginBottom: 12,
  },
  summaryRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginVertical: 6,
  },
  summaryLabel: {
    fontSize: 14,
    color: '#666666',
  },
  summaryValue: {
    fontSize: 14,
    fontWeight: '600',
    color: '#1A1A1A',
  },
  summaryLabelDiscount: {
    fontSize: 14,
    color: '#2E7D32',
    fontWeight: '600',
  },
  summaryValueDiscount: {
    fontSize: 14,
    fontWeight: 'bold',
    color: '#2E7D32',
  },
  summaryDivider: {
    height: 1,
    backgroundColor: '#F0F0F0',
    marginVertical: 10,
  },
  totalLabel: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#1A1A1A',
  },
  totalValue: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#D31E00',
  },
  footerButtonContainer: {
    backgroundColor: '#FFFFFF',
    borderTopWidth: 1,
    borderTopColor: '#F0F0F0',
    padding: 15,
    paddingBottom: 25,
  },
  checkoutButton: {
    backgroundColor: '#D31E00',
    height: 54,
    borderRadius: 27,
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
  },
  checkoutButtonText: {
    color: '#FFFFFF',
    fontSize: 16,
    fontWeight: 'bold',
    marginRight: 6,
  },
});
