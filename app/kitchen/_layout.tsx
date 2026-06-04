import React from 'react';
import { Tabs } from 'expo-router';
import { AppTabBar, TabItem } from '../../components/AppTabBar';

const TABS: Record<string, TabItem> = {
  board: { label: 'Home', icon: 'material-symbols:home-outline-rounded', iconActive: 'material-symbols:home-rounded' },
  notifications: { label: 'Notifications', icon: 'material-symbols:notifications-outline-rounded', iconActive: 'material-symbols:notifications-rounded' },
};

export default function KitchenLayout() {
  return (
    <Tabs screenOptions={{ headerShown: false }} tabBar={(props) => <AppTabBar {...props} config={TABS} />}>
      <Tabs.Screen name="board" />
      <Tabs.Screen name="notifications" />
    </Tabs>
  );
}
