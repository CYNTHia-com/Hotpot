import { Tabs } from 'expo-router';
import React, { useState, useEffect } from 'react';
import { Ionicons } from '@expo/vector-icons';

import { HapticTab } from '@/components/haptic-tab';
import { useColorScheme } from '@/hooks/use-color-scheme';
import { languageState, LanguageCode } from '../../utils/languageState';

export default function TabLayout() {
  const colorScheme = useColorScheme();
  const [activeLang, setActiveLang] = useState<LanguageCode>(languageState.get().language);

  useEffect(() => {
    const unsubscribe = languageState.subscribe((state) => {
      setActiveLang(state.language);
    });
    return unsubscribe;
  }, []);

  return (
    <Tabs
      screenOptions={{
        tabBarActiveTintColor: '#D31E00', // Bright red active tint
        tabBarInactiveTintColor: '#999',
        headerShown: false,
        tabBarButton: HapticTab,
        tabBarStyle: {
          height: 65,
          paddingBottom: 12,
          paddingTop: 8,
          backgroundColor: '#FFFFFF',
          borderTopWidth: 1,
          borderTopColor: '#F0F0F0',
        },
      }}>
      <Tabs.Screen
        name="index"
        options={{
          title: languageState.t('home', 'Home', activeLang),
          tabBarIcon: ({ color }) => <Ionicons size={24} name="home" color={color} />,
        }}
      />
      <Tabs.Screen
        name="search"
        options={{
          title: languageState.t('search', 'Search', activeLang),
          tabBarIcon: ({ color }) => <Ionicons size={24} name="search" color={color} />,
        }}
      />
      <Tabs.Screen
        name="cart"
        options={{
          title: languageState.t('cart', 'Cart', activeLang),
          tabBarIcon: ({ color }) => <Ionicons size={24} name="cart-outline" color={color} />,
        }}
      />
      <Tabs.Screen
        name="orders"
        options={{
          title: languageState.t('orders', 'Orders', activeLang),
          tabBarIcon: ({ color }) => <Ionicons size={24} name="receipt-outline" color={color} />,
        }}
      />
      <Tabs.Screen
        name="profile"
        options={{
          title: languageState.t('profile', 'Profile', activeLang),
          tabBarIcon: ({ color }) => <Ionicons size={24} name="person-outline" color={color} />,
        }}
      />
    </Tabs>
  );
}
