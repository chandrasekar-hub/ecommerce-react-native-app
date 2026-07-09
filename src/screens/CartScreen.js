import React, { useState } from 'react';
import {
  View, Text, ScrollView, TouchableOpacity, StyleSheet,
  Image, Dimensions,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { useCartStore } from '../store/cartStore';

const { width } = Dimensions.get('window');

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

export default function CartScreen({ navigation }) {
  const { items, removeFromCart, updateQuantity, getTotalPrice, clearCart } = useCartStore();
  const [ordered, setOrdered] = useState(false);

  const handleCheckout = () => {
    setOrdered(true);
    setTimeout(() => {
      clearCart();
      setOrdered(false);
      navigation.navigate('Home');
    }, 2500);
  };

  if (ordered) {
    return (
      <View style={[styles.container, styles.centered]}>
        <Text style={{ fontSize: 80 }}>🎉</Text>
        <Text style={styles.successTitle}>Order Placed!</Text>
        <Text style={styles.successSubtitle}>
          Your order is being processed. Thank you for shopping!
        </Text>
      </View>
    );
  }

  if (items.length === 0) {
    return (
      <View style={[styles.container, styles.centered]}>
        <Ionicons name="bag-outline" size={80} color={COLORS.textMuted} />
        <Text style={styles.emptyTitle}>Your cart is empty</Text>
        <Text style={styles.emptySubtitle}>Add products to get started</Text>
        <TouchableOpacity
          style={styles.shopBtn}
          onPress={() => navigation.navigate('Home')}
        >
          <Text style={styles.shopBtnText}>Start Shopping</Text>
        </TouchableOpacity>
      </View>
    );
  }

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <TouchableOpacity onPress={() => navigation.goBack()}>
          <Ionicons name="arrow-back" size={22} color={COLORS.text} />
        </TouchableOpacity>
        <Text style={styles.headerTitle}>My Cart ({items.length})</Text>
        <TouchableOpacity onPress={clearCart}>
          <Text style={styles.clearText}>Clear</Text>
        </TouchableOpacity>
      </View>

      <ScrollView showsVerticalScrollIndicator={false} style={{ flex: 1 }}>
        {items.map((item, index) => (
          <View key={`${item.id}-${item.selectedColor}-${index}`} style={styles.cartItem}>
            <Image
              source={{ uri: item.image }}
              style={styles.itemImage}
              resizeMode="cover"
            />
            <View style={styles.itemInfo}>
              <Text style={styles.itemName} numberOfLines={2}>{item.name}</Text>
              {item.selectedColor && (
                <View style={styles.colorRow}>
                  <View style={[styles.colorDot, { backgroundColor: item.selectedColor }]} />
                  <Text style={styles.colorLabel}>Color selected</Text>
                </View>
              )}
              <Text style={styles.itemPrice}>${(item.price * item.quantity).toFixed(2)}</Text>
              <View style={styles.qtyRow}>
                <TouchableOpacity
                  style={styles.qtyBtn}
                  onPress={() => updateQuantity(item.id, item.selectedColor, item.quantity - 1)}
                >
                  <Ionicons name="remove" size={14} color="#fff" />
                </TouchableOpacity>
                <Text style={styles.qtyText}>{item.quantity}</Text>
                <TouchableOpacity
                  style={styles.qtyBtn}
                  onPress={() => updateQuantity(item.id, item.selectedColor, item.quantity + 1)}
                >
                  <Ionicons name="add" size={14} color="#fff" />
                </TouchableOpacity>
              </View>
            </View>
            <TouchableOpacity
              onPress={() => removeFromCart(item.id, item.selectedColor)}
              style={styles.removeBtn}
            >
              <Ionicons name="trash-outline" size={18} color={COLORS.secondary} />
            </TouchableOpacity>
          </View>
        ))}

        {/* Order Summary */}
        <View style={styles.summaryCard}>
          <Text style={styles.summaryTitle}>Order Summary</Text>
          <View style={styles.summaryRow}>
            <Text style={styles.summaryLabel}>Subtotal</Text>
            <Text style={styles.summaryValue}>${getTotalPrice().toFixed(2)}</Text>
          </View>
          <View style={styles.summaryRow}>
            <Text style={styles.summaryLabel}>Shipping</Text>
            <Text style={[styles.summaryValue, { color: COLORS.success }]}>
              {getTotalPrice() >= 99 ? 'FREE' : '$9.99'}
            </Text>
          </View>
          <View style={styles.summaryRow}>
            <Text style={styles.summaryLabel}>Tax (10%)</Text>
            <Text style={styles.summaryValue}>${(getTotalPrice() * 0.1).toFixed(2)}</Text>
          </View>
          <View style={styles.divider} />
          <View style={styles.summaryRow}>
            <Text style={styles.totalLabel}>Total</Text>
            <Text style={styles.totalValue}>
              ${(getTotalPrice() * 1.1 + (getTotalPrice() >= 99 ? 0 : 9.99)).toFixed(2)}
            </Text>
          </View>
          {getTotalPrice() < 99 && (
            <Text style={styles.freeShippingHint}>
              Add ${(99 - getTotalPrice()).toFixed(2)} more for free shipping!
            </Text>
          )}
        </View>

        <View style={{ height: 100 }} />
      </ScrollView>

      <View style={styles.bottomBar}>
        <TouchableOpacity style={styles.checkoutBtn} onPress={handleCheckout}>
          <Ionicons name="card-outline" size={20} color="#fff" />
          <Text style={styles.checkoutText}>
            Checkout — ${(getTotalPrice() * 1.1 + (getTotalPrice() >= 99 ? 0 : 9.99)).toFixed(2)}
          </Text>
        </TouchableOpacity>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: COLORS.dark },
  centered: { justifyContent: 'center', alignItems: 'center', padding: 30 },
  header: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', padding: 16, paddingTop: 54 },
  headerTitle: { color: COLORS.text, fontSize: 18, fontWeight: '700' },
  clearText: { color: COLORS.secondary, fontSize: 14, fontWeight: '600' },
  cartItem: { flexDirection: 'row', backgroundColor: COLORS.darkCard, margin: 16, marginBottom: 0, borderRadius: 16, padding: 12, alignItems: 'center', gap: 12 },
  itemImage: { width: 80, height: 80, borderRadius: 12 },
  itemInfo: { flex: 1 },
  itemName: { color: COLORS.text, fontSize: 14, fontWeight: '600', marginBottom: 4 },
  colorRow: { flexDirection: 'row', alignItems: 'center', gap: 4, marginBottom: 4 },
  colorDot: { width: 12, height: 12, borderRadius: 6 },
  colorLabel: { color: COLORS.textMuted, fontSize: 11 },
  itemPrice: { color: COLORS.primary, fontSize: 16, fontWeight: '800', marginBottom: 8 },
  qtyRow: { flexDirection: 'row', alignItems: 'center', gap: 10 },
  qtyBtn: { width: 26, height: 26, borderRadius: 13, backgroundColor: COLORS.primary, alignItems: 'center', justifyContent: 'center' },
  qtyText: { color: COLORS.text, fontSize: 16, fontWeight: '700' },
  removeBtn: { padding: 8 },
  summaryCard: { margin: 16, backgroundColor: COLORS.darkCard, borderRadius: 16, padding: 16 },
  summaryTitle: { color: COLORS.text, fontSize: 16, fontWeight: '700', marginBottom: 12 },
  summaryRow: { flexDirection: 'row', justifyContent: 'space-between', marginBottom: 8 },
  summaryLabel: { color: COLORS.textMuted, fontSize: 14 },
  summaryValue: { color: COLORS.text, fontSize: 14, fontWeight: '600' },
  divider: { height: 1, backgroundColor: 'rgba(255,255,255,0.1)', marginVertical: 10 },
  totalLabel: { color: COLORS.text, fontSize: 16, fontWeight: '700' },
  totalValue: { color: COLORS.primary, fontSize: 20, fontWeight: '900' },
  freeShippingHint: { color: COLORS.accent, fontSize: 12, marginTop: 8, textAlign: 'center' },
  bottomBar: { padding: 16, paddingBottom: 30, backgroundColor: COLORS.darkCard },
  checkoutBtn: { backgroundColor: COLORS.primary, borderRadius: 14, paddingVertical: 16, flexDirection: 'row', alignItems: 'center', justifyContent: 'center', gap: 10 },
  checkoutText: { color: '#fff', fontSize: 16, fontWeight: '700' },
  emptyTitle: { color: COLORS.text, fontSize: 22, fontWeight: '700', marginTop: 16 },
  emptySubtitle: { color: COLORS.textMuted, marginTop: 8, marginBottom: 24 },
  shopBtn: { backgroundColor: COLORS.primary, paddingHorizontal: 32, paddingVertical: 14, borderRadius: 14 },
  shopBtnText: { color: '#fff', fontWeight: '700', fontSize: 15 },
  successTitle: { color: COLORS.text, fontSize: 28, fontWeight: '800', marginTop: 16 },
  successSubtitle: { color: COLORS.textMuted, textAlign: 'center', marginTop: 8, fontSize: 15 },
});
