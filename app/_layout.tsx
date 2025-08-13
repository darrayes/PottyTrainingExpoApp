import React from 'react';
import { Stack } from 'expo-router';
import { StyleSheet } from 'react-native';

export default function RootLayout() {
  return (
    <Stack screenOptions={styles.header}>
      <Stack.Screen name="(tabs)" options={{ headerShown: false }} />
      <Stack.Screen 
        name="onboarding" 
        options={{ 
          title: 'Setup',
          headerShown: true,
        }} 
      />
      <Stack.Screen 
        name="log-event" 
        options={{ 
          title: 'Log Event',
          headerShown: true,
        }} 
      />
      <Stack.Screen 
        name="custom-event" 
        options={{ 
          title: 'Custom Events',
          headerShown: true,
        }} 
      />
    </Stack>
  );
}

const styles = StyleSheet.create({
  header: {
    headerStyle: {
      backgroundColor: '#4CAF50',
    },
    headerTintColor: '#fff',
    headerTitleStyle: {
      fontWeight: 'bold',
    },
  },
});