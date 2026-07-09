import { Ionicons } from '@expo/vector-icons';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import React from 'react';
import { Platform, Text, View } from 'react-native';

import CartScreen from '../screens/CartScreen';
import HomeScreen from '../screens/HomeScreen';
import ProductDetailScreen from '../screens/ProductDetailScreen';
import ProfileScreen from '../screens/ProfileScreen';
import WishlistScreen from '../screens/WishlistScreen';
import { useCartStore } from '../store/cartStore';

const Stack = createNativeStackNavigator();
const Tab = createBottomTabNavigator();

function TabBadge({ count }) {
  if (!count) return null;
  return (
    <View style={{
      position: 'absolute', top: -4, right: -10,
      backgroundColor: '#FF6584', borderRadius: 8, minWidth: 16, height: 16,
      alignItems: 'center', justifyContent: 'center', paddingHorizontal: 3,
    }}>
      <Text style={{ color: '#fff', fontSize: 10, fontWeight: '700' }}>{count}</Text>
    </View>
  );
}

function MainTabs() {
  const { getTotalItems, wishlist } = useCartStore();
  return (
    <Tab.Navigator
      screenOptions={{
        headerShown: false,
        tabBarStyle: {
          backgroundColor: '#16213E',
          borderTopColor: 'rgba(255,255,255,0.08)',
          height: Platform.OS === 'web' ? 60 : 70,
          paddingBottom: Platform.OS === 'web' ? 8 : 10,
        },
        tabBarActiveTintColor: '#6C63FF',
        tabBarInactiveTintColor: '#9999BB',
        tabBarLabelStyle: { fontSize: 11, fontWeight: '600' },
      }}
    >
      <Tab.Screen name="Home" component={HomeScreen}
        options={{ tabBarIcon: ({ color, size }) => <Ionicons name="home-outline" size={size} color={color} /> }}
      />
      <Tab.Screen name="Wishlist" component={WishlistScreen}
        options={{ tabBarIcon: ({ color, size, focused }) => (
          <View><Ionicons name={focused ? 'heart' : 'heart-outline'} size={size} color={color} /><TabBadge count={wishlist.length} /></View>
        )}}
      />
      <Tab.Screen name="Cart" component={CartScreen}
        options={{ tabBarIcon: ({ color, size, focused }) => (
          <View><Ionicons name={focused ? 'bag' : 'bag-outline'} size={size} color={color} /><TabBadge count={getTotalItems()} /></View>
        )}}
      />
      <Tab.Screen name="Profile" component={ProfileScreen}
        options={{ tabBarIcon: ({ color, size, focused }) => (
          <Ionicons name={focused ? 'person' : 'person-outline'} size={size} color={color} />
        )}}
      />
    </Tab.Navigator>
  );
}

export default function AppNavigator() {
  return (
    <Stack.Navigator screenOptions={{ headerShown: false }}>
      <Stack.Screen name="Main" component={MainTabs} />
      <Stack.Screen name="ProductDetail" component={ProductDetailScreen} />
    </Stack.Navigator>
  );
}