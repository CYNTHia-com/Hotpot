import React from 'react';
import { Tabs } from 'expo-router';
import { AppTabBar, TabItem } from '../../components/AppTabBar';

const TABS: Record<string, TabItem> = {
  dashboard: { label: 'Home', icon: 'material-symbols:home-outline-rounded', iconActive: 'material-symbols:home-rounded' },
  orders: { label: 'Orders', icon: 'mdi:receipt-text-outline', iconActive: 'mdi:receipt-text' },
  profile: { label: 'Profile', icon: 'material-symbols:person-outline-rounded', iconActive: 'material-symbols:person-rounded' },
};

export default function AdminLayout() {
  return (
    <Tabs screenOptions={{ headerShown: false }} tabBar={(props) => <AppTabBar {...props} config={TABS} />}>
      <Tabs.Screen name="dashboard" />
      <Tabs.Screen name="orders" />
      <Tabs.Screen name="profile" />
    </Tabs>
  );
}
