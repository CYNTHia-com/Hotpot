import React, { useState, useEffect } from 'react';
import { View, Text, StyleSheet, SafeAreaView, TouchableOpacity, Image, StatusBar, ScrollView, Dimensions, Alert } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { useRouter } from 'expo-router';
import { authState } from '../../utils/authState';
import { languageState, LanguageCode } from '../../utils/languageState';
import { LinearGradient } from 'expo-linear-gradient';
import * as ImagePicker from 'expo-image-picker';

const { width } = Dimensions.get('window');

export default function ProfileScreen() {
  const router = useRouter();
  const [session, setSession] = useState(authState.get());
  const [activeLang, setActiveLang] = useState<LanguageCode>(languageState.get().language);

  useEffect(() => {
    const unsubscribeAuth = authState.subscribe((state) => {
      setSession(state);
    });
    const unsubscribeLang = languageState.subscribe((state) => {
      setActiveLang(state.language);
    });
    return () => {
      unsubscribeAuth();
      unsubscribeLang();
    };
  }, []);

  const handleChooseAvatarImage = () => {
    Alert.alert(
      'Profile Picture',
      'Choose your profile picture:',
      [
        {
          text: 'Take Photo with Camera 📸',
          onPress: async () => {
            const { status } = await ImagePicker.requestCameraPermissionsAsync();
            if (status !== 'granted') {
              Alert.alert('Permission Denied', 'Camera permission is required to take photos.');
              return;
            }
            try {
              let result = await ImagePicker.launchCameraAsync({
                allowsEditing: true,
                aspect: [1, 1],
                quality: 0.8,
              });
              if (!result.canceled && result.assets && result.assets.length > 0) {
                authState.set({
                  user: {
                    ...session.user,
                    avatar: result.assets[0].uri
                  }
                });
              }
            } catch (err) {
              Alert.alert('Error', 'Failed to open camera.');
            }
          }
        },
        {
          text: 'Choose from Photo Library 🖼️',
          onPress: async () => {
            const { status } = await ImagePicker.requestMediaLibraryPermissionsAsync();
            if (status !== 'granted') {
              Alert.alert('Permission Denied', 'Gallery permission is required to select photos.');
              return;
            }
            try {
              let result = await ImagePicker.launchImageLibraryAsync({
                allowsEditing: true,
                aspect: [1, 1],
                quality: 0.8,
              });
              if (!result.canceled && result.assets && result.assets.length > 0) {
                authState.set({
                  user: {
                    ...session.user,
                    avatar: result.assets[0].uri
                  }
                });
              }
            } catch (err) {
              Alert.alert('Error', 'Failed to open gallery.');
            }
          }
        },
        {
          text: 'Load Random Fun Avatar 🎲',
          onPress: () => {
            const randomIds = [
              'photo-1534528741775-53994a69daeb',
              'photo-1507003211169-0a1dd7228f2d',
              'photo-1494790108377-be9c29b29330',
              'photo-1500648767791-00dcc994a43e',
              'photo-1544005313-94ddf0286df2',
              'photo-1506794778202-cad84cf45f1d',
              'photo-1539571696357-5a69c17a67c6',
              'photo-1492562080023-ab3db95bfbce',
              'photo-1517841905240-472988babdf9',
              'photo-1524504388940-b1c1722653e1'
            ];
            const randomIndex = Math.floor(Math.random() * randomIds.length);
            const randomUrl = `https://images.unsplash.com/${randomIds[randomIndex]}?w=200&q=80`;
            authState.set({
              user: {
                ...session.user,
                avatar: randomUrl
              }
            });
          }
        },
        {
          text: 'Cancel',
          style: 'cancel'
        }
      ]
    );
  };

  const handleLogout = () => {
    authState.set({ isLoggedIn: false, hasAccount: false });
    router.replace('/(auth)/register');
  };

  const handleLoginRedirect = () => {
    router.push('/(auth)/login');
  };

  return (
    <SafeAreaView style={styles.container}>
      <StatusBar barStyle="dark-content" backgroundColor="#FCFCFC" />
      
      {/* Premium Account Header Row */}
      <View style={styles.header}>
        <View style={styles.headerLeft}>
          <Ionicons name="person-circle-outline" size={22} color="#D31E00" />
          <Text style={styles.headerTitle}>{languageState.t('profile', 'Profile', activeLang)}</Text>
        </View>
        <TouchableOpacity style={styles.settingsButton} onPress={() => router.push('/settings' as any)}>
          <Ionicons name="settings-outline" size={22} color="#333333" />
        </TouchableOpacity>
      </View>

      {session.isLoggedIn ? (
        // LOGGED IN STATE (Pixel-Perfect Mockup Integration)
        <ScrollView contentContainerStyle={styles.scrollContent} showsVerticalScrollIndicator={false}>
          
          {/* Circular Profile Avatar Area with Orange Pencil Overlay */}
          <View style={styles.profileHeader}>
            <TouchableOpacity 
              style={styles.avatarWrapper} 
              onPress={handleChooseAvatarImage}
              activeOpacity={0.85}
            >
              <Image 
                source={{ uri: session.user.avatar }} 
                style={styles.avatar} 
              />
              <View style={styles.editCamera}>
                <Ionicons name="camera" size={14} color="#FFFFFF" />
              </View>
            </TouchableOpacity>
            <Text style={styles.name}>{session.user.name}</Text>
            <Text style={styles.phone}>{session.user.phone}</Text>
          </View>

          {/* Metric Cards (Orders and Points) */}
          <View style={styles.metricsRow}>
            <TouchableOpacity style={styles.metricCard} onPress={() => router.push('/(tabs)/orders' as any)}>
              <Text style={[styles.metricNumber, { color: '#D31E00' }]}>12</Text>
              <Text style={styles.metricLabel}>{languageState.t('my_orders', 'Orders', activeLang)}</Text>
            </TouchableOpacity>
            <TouchableOpacity style={styles.metricCard} onPress={() => router.push('/referral' as any)}>
              <Text style={[styles.metricNumber, { color: '#8C7D50' }]}>2.4k</Text>
              <Text style={styles.metricLabel}>{languageState.t('points', 'Points', activeLang)}</Text>
            </TouchableOpacity>
          </View>

          {/* Standalone Options Card List */}
          <View style={styles.optionsList}>
            {/* Edit Account Details Option */}
            <TouchableOpacity style={styles.optionItem} onPress={() => router.push('/edit-profile' as any)}>
              <View style={[styles.optionIconContainer, { backgroundColor: '#F5F5F5' }]}>
                <Ionicons name="person" size={20} color="#555555" />
              </View>
              <Text style={styles.optionText}>{languageState.t('edit_profile', 'Edit Account Details', activeLang)}</Text>
              <Ionicons name="chevron-forward" size={18} color="#CCCCCC" style={styles.chevron} />
            </TouchableOpacity>

            {/* My Orders Option */}
            <TouchableOpacity style={styles.optionItem} onPress={() => router.push('/tracking' as any)}>
              <View style={[styles.optionIconContainer, { backgroundColor: '#FFF2F0' }]}>
                <Ionicons name="document-text" size={20} color="#D31E00" />
              </View>
              <Text style={styles.optionText}>{languageState.t('my_orders', 'My Orders', activeLang)}</Text>
              <Ionicons name="chevron-forward" size={18} color="#CCCCCC" style={styles.chevron} />
            </TouchableOpacity>

            {/* Saved Addresses Option */}
            <TouchableOpacity style={styles.optionItem} onPress={() => router.push('/welcome' as any)}>
              <View style={[styles.optionIconContainer, { backgroundColor: '#F5F5F5' }]}>
                <Ionicons name="location" size={20} color="#555555" />
              </View>
              <Text style={styles.optionText}>{languageState.t('saved_addresses', 'Saved Addresses', activeLang)}</Text>
              <Ionicons name="chevron-forward" size={18} color="#CCCCCC" style={styles.chevron} />
            </TouchableOpacity>

            {/* Payment Methods Option */}
            <TouchableOpacity style={styles.optionItem} onPress={() => router.push('/payment' as any)}>
              <View style={[styles.optionIconContainer, { backgroundColor: '#F5F5F5' }]}>
                <Ionicons name="wallet" size={20} color="#555555" />
              </View>
              <Text style={styles.optionText}>{languageState.t('payment_methods', 'Payment Methods', activeLang)}</Text>
              <Ionicons name="chevron-forward" size={18} color="#CCCCCC" style={styles.chevron} />
            </TouchableOpacity>

            {/* Favorites Option */}
            <TouchableOpacity style={styles.optionItem} onPress={() => router.push('/favorites' as any)}>
              <View style={[styles.optionIconContainer, { backgroundColor: '#F5F5F5' }]}>
                <Ionicons name="heart" size={20} color="#555555" />
              </View>
              <Text style={styles.optionText}>{languageState.t('favorites', 'Favorites', activeLang)}</Text>
              <Ionicons name="chevron-forward" size={18} color="#CCCCCC" style={styles.chevron} />
            </TouchableOpacity>

            {/* Notifications Option */}
            <TouchableOpacity style={styles.optionItem} onPress={() => router.push('/notifications' as any)}>
              <View style={[styles.optionIconContainer, { backgroundColor: '#F5F5F5' }]}>
                <Ionicons name="notifications" size={20} color="#555555" />
              </View>
              <Text style={styles.optionText}>{languageState.t('notifications', 'Notifications', activeLang)}</Text>
              <Ionicons name="chevron-forward" size={18} color="#CCCCCC" style={styles.chevron} />
            </TouchableOpacity>

            {/* Help Center Option */}
            <TouchableOpacity style={styles.optionItem} onPress={() => router.push('/help' as any)}>
              <View style={[styles.optionIconContainer, { backgroundColor: '#F5F5F5' }]}>
                <Ionicons name="help-circle" size={20} color="#555555" />
              </View>
              <Text style={styles.optionText}>{languageState.t('help_support', 'Help Center', activeLang)}</Text>
              <Ionicons name="chevron-forward" size={18} color="#CCCCCC" style={styles.chevron} />
            </TouchableOpacity>

            {/* Merchant Portal / Store Overview */}
            <TouchableOpacity style={styles.optionItem} onPress={() => router.push('/admin' as any)}>
              <View style={[styles.optionIconContainer, { backgroundColor: '#FFF2F0' }]}>
                <Ionicons name="storefront" size={20} color="#D31E00" />
              </View>
              <View style={styles.merchantTextWrapper}>
                <Text style={styles.optionText}>{languageState.t('merchant_portal', 'Merchant Portal', activeLang)}</Text>
                <Text style={styles.merchantSubtext}>Manage live orders & staff</Text>
              </View>
              <Ionicons name="chevron-forward" size={18} color="#D31E00" style={styles.chevron} />
            </TouchableOpacity>

            {/* Logout Option Card */}
            <TouchableOpacity style={styles.optionItem} onPress={handleLogout}>
              <View style={[styles.optionIconContainer, { backgroundColor: '#FFF2F0' }]}>
                <Ionicons name="log-out" size={20} color="#D31E00" />
              </View>
              <Text style={[styles.optionText, { color: '#D31E00' }]}>{languageState.t('log_out', 'Logout', activeLang)}</Text>
            </TouchableOpacity>
          </View>

          {/* Invite Friends Banner (Orange/Red Gradient Banner) */}
          <LinearGradient
            colors={['#FF522C', '#FD7B38']}
            start={{ x: 0, y: 0 }}
            end={{ x: 1, y: 1 }}
            style={styles.inviteBanner}
          >
            <View style={styles.inviteContent}>
              <Text style={styles.inviteTitle}>Invite friends</Text>
              <Text style={styles.inviteSubtitle}>
                Get $10 for every friend who{'\n'}signs up and orders.
              </Text>
              <TouchableOpacity style={styles.inviteButton} onPress={() => router.push('/referral' as any)}>
                <Text style={styles.inviteButtonText}>Invite Now</Text>
              </TouchableOpacity>
            </View>
            <View style={styles.inviteIconWrapper}>
              <Ionicons name="gift-outline" size={70} color="rgba(255, 255, 255, 0.25)" />
            </View>
          </LinearGradient>

          {/* Centered App Version */}
          <Text style={styles.appVersion}>App Version 2.4.1 (8892)</Text>
        </ScrollView>
      ) : (
        // LOGGED OUT STATE
        <View style={styles.loggedOutContent}>
          <Ionicons name="lock-closed-outline" size={80} color="#E0E0E0" style={styles.lockIcon} />
          <Text style={styles.loggedOutTitle}>Access your Profile</Text>
          <Text style={styles.loggedOutSubtitle}>Please login to see your profile details, past orders, and saved delivery addresses.</Text>
          
          <TouchableOpacity style={styles.loginButton} onPress={handleLoginRedirect}>
            <Text style={styles.loginButtonText}>Log In</Text>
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
    paddingVertical: 14,
    backgroundColor: '#FCFCFC',
  },
  headerLeft: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  headerTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#000000',
    marginLeft: 8,
    fontFamily: 'System',
  },
  settingsButton: {
    padding: 4,
  },
  scrollContent: {
    paddingTop: 15,
    paddingBottom: 40,
    alignItems: 'center',
  },
  profileHeader: {
    alignItems: 'center',
    marginBottom: 25,
  },
  avatarWrapper: {
    position: 'relative',
    marginBottom: 16,
  },
  avatar: {
    width: 106,
    height: 106,
    borderRadius: 53,
    backgroundColor: '#F5F5F5',
  },
  editCamera: {
    position: 'absolute',
    bottom: 0,
    right: 0,
    backgroundColor: '#FF522C',
    width: 32,
    height: 32,
    borderRadius: 16,
    borderWidth: 2,
    borderColor: '#FCFCFC',
    justifyContent: 'center',
    alignItems: 'center',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.15,
    shadowRadius: 4,
    elevation: 3,
  },
  name: {
    fontSize: 22,
    fontWeight: 'bold',
    color: '#000000',
    marginBottom: 6,
    fontFamily: 'System',
  },
  phone: {
    fontSize: 14,
    color: '#666666',
    fontWeight: '500',
  },
  metricsRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    width: '100%',
    paddingHorizontal: 20,
    marginBottom: 25,
  },
  metricCard: {
    flex: 1,
    backgroundColor: '#FFFFFF',
    borderRadius: 16,
    paddingVertical: 16,
    alignItems: 'center',
    marginHorizontal: 6,
    borderWidth: 1,
    borderColor: '#F2F2F2',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.03,
    shadowRadius: 6,
    elevation: 1,
  },
  metricNumber: {
    fontSize: 22,
    fontWeight: 'bold',
    marginBottom: 4,
    fontFamily: 'System',
  },
  metricLabel: {
    fontSize: 12,
    color: '#888888',
    fontWeight: '500',
  },
  optionsList: {
    width: '100%',
    paddingHorizontal: 20,
    marginBottom: 20,
  },
  optionItem: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#FFFFFF',
    borderRadius: 16,
    paddingVertical: 12,
    paddingHorizontal: 16,
    marginBottom: 12,
    borderWidth: 1,
    borderColor: '#F2F2F2',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.02,
    shadowRadius: 4,
    elevation: 1,
  },
  optionIconContainer: {
    width: 40,
    height: 40,
    borderRadius: 12,
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 15,
  },
  optionText: {
    fontSize: 15,
    fontWeight: '600',
    color: '#1A1A1A',
    fontFamily: 'System',
  },
  merchantTextWrapper: {
    flex: 1,
  },
  merchantSubtext: {
    fontSize: 11,
    color: '#888888',
    marginTop: 2,
  },
  chevron: {
    marginLeft: 'auto',
  },
  inviteBanner: {
    width: width - 40,
    borderRadius: 20,
    padding: 20,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 30,
    overflow: 'hidden',
    shadowColor: '#FF522C',
    shadowOffset: { width: 0, height: 6 },
    shadowOpacity: 0.2,
    shadowRadius: 10,
    elevation: 4,
  },
  inviteContent: {
    flex: 1,
    zIndex: 2,
  },
  inviteTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#FFFFFF',
    marginBottom: 8,
    fontFamily: 'System',
  },
  inviteSubtitle: {
    fontSize: 12,
    color: 'rgba(255, 255, 255, 0.9)',
    lineHeight: 18,
    marginBottom: 16,
    fontWeight: '500',
  },
  inviteButton: {
    backgroundColor: '#FFFFFF',
    paddingHorizontal: 20,
    paddingVertical: 10,
    borderRadius: 20,
    alignSelf: 'flex-start',
  },
  inviteButtonText: {
    color: '#FF522C',
    fontWeight: 'bold',
    fontSize: 13,
  },
  inviteIconWrapper: {
    justifyContent: 'center',
    alignItems: 'center',
    opacity: 0.9,
    marginLeft: 10,
  },
  appVersion: {
    fontSize: 11,
    color: '#BBBBBB',
    textAlign: 'center',
    fontWeight: '500',
    marginTop: 10,
  },
  loggedOutContent: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    paddingHorizontal: 30,
  },
  lockIcon: {
    marginBottom: 20,
  },
  loggedOutTitle: {
    fontSize: 22,
    fontWeight: 'bold',
    color: '#000',
    marginBottom: 10,
  },
  loggedOutSubtitle: {
    fontSize: 14,
    color: '#666',
    textAlign: 'center',
    lineHeight: 20,
    marginBottom: 30,
  },
  loginButton: {
    backgroundColor: '#D31E00',
    width: '100%',
    height: 50,
    borderRadius: 12,
    justifyContent: 'center',
    alignItems: 'center',
  },
  loginButtonText: {
    color: '#fff',
    fontSize: 16,
    fontWeight: 'bold',
  },
});
