// app/auth/_layout.tsx
import { Stack } from 'expo-router';
import React from 'react';

export default function AuthLayout() {
  return (
    <Stack>
      <Stack.Screen name="AuthLanding" options={{ headerShown: false }} />
      <Stack.Screen name="LoginScreen" options={{ headerShown: false }} />
      <Stack.Screen name="RegisterScreen" options={{ headerShown: false }} />
      <Stack.Screen name="DashboardScreen" options={{ headerShown: false }} />
      <Stack.Screen name="EditUserScreen" options={{ headerShown: false }} />
    </Stack>
  );
}