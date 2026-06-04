import React from 'react';
import { Stack } from 'expo-router';

export default function DeliveryLayout() {
  return (
    <Stack screenOptions={{ headerShown: false }}>
      <Stack.Screen name="map" />
      <Stack.Screen name="order/[id]" />
      <Stack.Screen name="profile" />
    </Stack>
  );
}
