import React from 'react';
import { View, Text, ScrollView, TouchableOpacity, StyleSheet, Switch } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { LinearGradient } from 'expo-linear-gradient';
import { useCartStore } from '../store/cartStore';

const COLORS = {
  primary: '#6C63FF',
  secondary: '#FF6584',
  dark: '#1A1A2E',
  darkCard: '#16213E',
  text: '#E8E8E8',
  textMuted: '#9999BB',
  accent: '#F9A826',
  success: '#27AE60',
};

const menuItems = [
  { icon: 'person-outline', label: 'Edit Profile', color: '#6C63FF' },
  { icon: 'location-outline', label: 'Shipping Addresses', color: '#43BCCD' },
  { icon: 'card-outline', label: 'Payment Methods', color: '#F9A826' },
  { icon: 'receipt-outline', label: 'My Orders', color: '#27AE60' },
  { icon: 'notifications-outline', label: 'Notifications', color: '#FF6584' },
  { icon: 'shield-checkmark-outline', label: 'Privacy & Security', color: '#8E44AD' },
  { icon: 'help-circle-outline', label: 'Help & Support', color: '#E67E22' },
  { icon: 'star-outline', label: 'Rate the App', color: '#F1C40F' },
  { icon: 'log-out-outline', label: 'Sign Out', color: '#E74C3C' },
];

export default function ProfileScreen({ navigation }) {
  const { getTotalItems, wishlist } = useCartStore();

  return (
    <View style={styles.container}>
      <ScrollView showsVerticalScrollIndicator={false}>
        {/* Profile Header */}
        <LinearGradient colors={['#1A1A2E', '#16213E']} style={styles.header}>
          <Text style={styles.pageTitle}>Profile</Text>
          <View style={styles.avatarWrapper}>
            <LinearGradient colors={['#6C63FF', '#FF6584']} style={styles.avatar}>
              <Text style={styles.avatarText}>JD</Text>
            </LinearGradient>
            <TouchableOpacity style={styles.editAvatar}>
              <Ionicons name="camera" size={14} color="#fff" />
            </TouchableOpacity>
          </View>
          <Text style={styles.userName}>John Doe</Text>
          <Text style={styles.userEmail}>john.doe@email.com</Text>

          {/* Stats */}
          <View style={styles.statsRow}>
            <View style={styles.statItem}>
              <Text style={styles.statNumber}>12</Text>
              <Text style={styles.statLabel}>Orders</Text>
            </View>
            <View style={styles.statDivider} />
            <View style={styles.statItem}>
              <Text style={styles.statNumber}>{wishlist.length}</Text>
              <Text style={styles.statLabel}>Wishlist</Text>
            </View>
            <View style={styles.statDivider} />
            <View style={styles.statItem}>
              <Text style={styles.statNumber}>{getTotalItems()}</Text>
              <Text style={styles.statLabel}>In Cart</Text>
            </View>
          </View>
        </LinearGradient>

        {/* Menu */}
        <View style={styles.menuCard}>
          {menuItems.map((item, i) => (
            <TouchableOpacity key={i} style={[styles.menuItem, i < menuItems.length - 1 && styles.menuBorder]}>
              <View style={[styles.menuIcon, { backgroundColor: item.color + '22' }]}>
                <Ionicons name={item.icon} size={18} color={item.color} />
              </View>
              <Text style={[styles.menuLabel, item.label === 'Sign Out' && { color: '#E74C3C' }]}>
                {item.label}
              </Text>
              <Ionicons name="chevron-forward" size={16} color={COLORS.textMuted} style={{ marginLeft: 'auto' }} />
            </TouchableOpacity>
          ))}
        </View>

        <Text style={styles.version}>ShopNative v1.0.0</Text>
        <View style={{ height: 80 }} />
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#1A1A2E' },
  header: { alignItems: 'center', paddingTop: 54, paddingBottom: 30, paddingHorizontal: 16 },
  pageTitle: { color: COLORS.text, fontSize: 18, fontWeight: '700', alignSelf: 'flex-start', marginBottom: 20 },
  avatarWrapper: { position: 'relative', marginBottom: 12 },
  avatar: { width: 90, height: 90, borderRadius: 45, alignItems: 'center', justifyContent: 'center' },
  avatarText: { color: '#fff', fontSize: 32, fontWeight: '800' },
  editAvatar: { position: 'absolute', bottom: 0, right: 0, width: 28, height: 28, borderRadius: 14, backgroundColor: COLORS.primary, alignItems: 'center', justifyContent: 'center' },
  userName: { color: COLORS.text, fontSize: 22, fontWeight: '800' },
  userEmail: { color: COLORS.textMuted, fontSize: 14, marginTop: 4 },
  statsRow: { flexDirection: 'row', alignItems: 'center', marginTop: 20, backgroundColor: 'rgba(255,255,255,0.07)', borderRadius: 16, padding: 16, width: '100%' },
  statItem: { flex: 1, alignItems: 'center' },
  statNumber: { color: COLORS.primary, fontSize: 22, fontWeight: '900' },
  statLabel: { color: COLORS.textMuted, fontSize: 12, marginTop: 2 },
  statDivider: { width: 1, height: 36, backgroundColor: 'rgba(255,255,255,0.1)' },
  menuCard: { margin: 16, backgroundColor: '#16213E', borderRadius: 20, overflow: 'hidden' },
  menuItem: { flexDirection: 'row', alignItems: 'center', padding: 16, gap: 12 },
  menuBorder: { borderBottomWidth: 1, borderBottomColor: 'rgba(255,255,255,0.05)' },
  menuIcon: { width: 36, height: 36, borderRadius: 10, alignItems: 'center', justifyContent: 'center' },
  menuLabel: { color: COLORS.text, fontSize: 15, fontWeight: '500' },
  version: { color: COLORS.textMuted, textAlign: 'center', fontSize: 12 },
});
