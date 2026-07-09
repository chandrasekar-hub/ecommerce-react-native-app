import React, { useState } from 'react';
import {
  View, Text, ScrollView, TouchableOpacity, StyleSheet,
  Image, Dimensions, StatusBar,
} from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { Ionicons } from '@expo/vector-icons';
import { useCartStore } from '../store/cartStore';

const { width, height } = Dimensions.get('window');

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

export default function ProductDetailScreen({ route, navigation }) {
  const { product } = route.params;
  const [selectedColor, setSelectedColor] = useState(product.colors?.[0] || null);
  const [quantity, setQuantity] = useState(1);
  const [added, setAdded] = useState(false);
  const { addToCart, toggleWishlist, isInWishlist } = useCartStore();
  const wishlisted = isInWishlist(product.id);

  const discount = Math.round(
    ((product.originalPrice - product.price) / product.originalPrice) * 100
  );

  const handleAddToCart = () => {
    for (let i = 0; i < quantity; i++) addToCart(product, selectedColor);
    setAdded(true);
    setTimeout(() => setAdded(false), 2000);
  };

  return (
    <View style={styles.container}>
      <StatusBar barStyle="light-content" />
      <ScrollView showsVerticalScrollIndicator={false}>
        {/* Image */}
        <View style={styles.imageContainer}>
          <Image
            source={{ uri: product.image }}
            style={styles.image}
            resizeMode="cover"
          />
          <LinearGradient
            colors={['transparent', COLORS.dark]}
            style={styles.imageGradient}
          />
          <TouchableOpacity style={styles.backBtn} onPress={() => navigation.goBack()}>
            <Ionicons name="arrow-back" size={22} color="#fff" />
          </TouchableOpacity>
          <TouchableOpacity
            style={styles.wishlistBtn}
            onPress={() => toggleWishlist(product)}
          >
            <Ionicons
              name={wishlisted ? 'heart' : 'heart-outline'}
              size={22}
              color={wishlisted ? COLORS.secondary : '#fff'}
            />
          </TouchableOpacity>
        </View>

        {/* Info */}
        <View style={styles.content}>
          {product.badge && (
            <View style={styles.badgePill}>
              <Text style={styles.badgePillText}>{product.badge}</Text>
            </View>
          )}
          <Text style={styles.productName}>{product.name}</Text>

          {/* Rating */}
          <View style={styles.ratingRow}>
            {[1, 2, 3, 4, 5].map((star) => (
              <Ionicons
                key={star}
                name={star <= Math.floor(product.rating) ? 'star' : 'star-outline'}
                size={16}
                color={COLORS.accent}
              />
            ))}
            <Text style={styles.ratingText}>{product.rating}</Text>
            <Text style={styles.reviewsText}>{product.reviews} reviews</Text>
          </View>

          {/* Price */}
          <View style={styles.priceRow}>
            <Text style={styles.price}>${product.price}</Text>
            <Text style={styles.originalPrice}>${product.originalPrice}</Text>
            <View style={styles.discountBadge}>
              <Text style={styles.discountText}>{discount}% OFF</Text>
            </View>
          </View>

          {/* Description */}
          <View style={styles.card}>
            <Text style={styles.sectionLabel}>Description</Text>
            <Text style={styles.description}>{product.description}</Text>
          </View>

          {/* Color Selection */}
          {product.colors && product.colors.length > 1 && (
            <View style={styles.card}>
              <Text style={styles.sectionLabel}>Color</Text>
              <View style={styles.colorsRow}>
                {product.colors.map((color) => (
                  <TouchableOpacity
                    key={color}
                    style={[
                      styles.colorSwatch,
                      { backgroundColor: color },
                      selectedColor === color && styles.colorSwatchSelected,
                    ]}
                    onPress={() => setSelectedColor(color)}
                  />
                ))}
              </View>
            </View>
          )}

          {/* Quantity */}
          <View style={styles.card}>
            <Text style={styles.sectionLabel}>Quantity</Text>
            <View style={styles.quantityRow}>
              <TouchableOpacity
                style={styles.qtyBtn}
                onPress={() => setQuantity(Math.max(1, quantity - 1))}
              >
                <Ionicons name="remove" size={18} color="#fff" />
              </TouchableOpacity>
              <Text style={styles.qtyText}>{quantity}</Text>
              <TouchableOpacity
                style={styles.qtyBtn}
                onPress={() => setQuantity(quantity + 1)}
              >
                <Ionicons name="add" size={18} color="#fff" />
              </TouchableOpacity>
              <Text style={styles.totalText}>
                = ${(product.price * quantity).toFixed(2)}
              </Text>
            </View>
          </View>

          {/* Features */}
          <View style={styles.card}>
            <Text style={styles.sectionLabel}>Features</Text>
            {['Free Shipping on orders above $99', '30-day return policy', '2-year warranty included', 'Secure payment protected'].map(
              (f, i) => (
                <View key={i} style={styles.featureRow}>
                  <Ionicons name="checkmark-circle" size={16} color={COLORS.success} />
                  <Text style={styles.featureText}>{f}</Text>
                </View>
              )
            )}
          </View>

          <View style={{ height: 100 }} />
        </View>
      </ScrollView>

      {/* Bottom Bar */}
      <View style={styles.bottomBar}>
        <TouchableOpacity
          style={styles.buyNowBtn}
          onPress={() => {
            handleAddToCart();
            navigation.navigate('Cart');
          }}
        >
          <Text style={styles.buyNowText}>Buy Now</Text>
        </TouchableOpacity>
        <TouchableOpacity
          style={[styles.addToCartBtn, added && styles.addedBtn, !product.inStock && styles.disabledBtn]}
          onPress={handleAddToCart}
          disabled={!product.inStock}
        >
          <Ionicons name={added ? 'checkmark' : 'bag-add-outline'} size={18} color="#fff" />
          <Text style={styles.addToCartText}>
            {!product.inStock ? 'Out of Stock' : added ? 'Added!' : 'Add to Cart'}
          </Text>
        </TouchableOpacity>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: COLORS.dark },
  imageContainer: { height: height * 0.45, position: 'relative' },
  image: { width: '100%', height: '100%' },
  imageGradient: { position: 'absolute', bottom: 0, left: 0, right: 0, height: 120 },
  backBtn: { position: 'absolute', top: 50, left: 16, width: 40, height: 40, borderRadius: 20, backgroundColor: 'rgba(0,0,0,0.5)', alignItems: 'center', justifyContent: 'center' },
  wishlistBtn: { position: 'absolute', top: 50, right: 16, width: 40, height: 40, borderRadius: 20, backgroundColor: 'rgba(0,0,0,0.5)', alignItems: 'center', justifyContent: 'center' },
  content: { padding: 16, marginTop: -20 },
  badgePill: { backgroundColor: COLORS.primary, borderRadius: 8, paddingHorizontal: 10, paddingVertical: 4, alignSelf: 'flex-start', marginBottom: 8 },
  badgePillText: { color: '#fff', fontSize: 11, fontWeight: '700' },
  productName: { color: COLORS.text, fontSize: 24, fontWeight: '800', marginBottom: 12 },
  ratingRow: { flexDirection: 'row', alignItems: 'center', gap: 4, marginBottom: 12 },
  ratingText: { color: COLORS.accent, fontWeight: '700', marginLeft: 4 },
  reviewsText: { color: COLORS.textMuted, fontSize: 13 },
  priceRow: { flexDirection: 'row', alignItems: 'center', gap: 10, marginBottom: 16 },
  price: { color: COLORS.primary, fontSize: 28, fontWeight: '900' },
  originalPrice: { color: COLORS.textMuted, fontSize: 16, textDecorationLine: 'line-through' },
  discountBadge: { backgroundColor: 'rgba(39,174,96,0.2)', borderRadius: 6, paddingHorizontal: 8, paddingVertical: 3 },
  discountText: { color: COLORS.success, fontSize: 12, fontWeight: '700' },
  card: { backgroundColor: COLORS.darkCard, borderRadius: 16, padding: 16, marginBottom: 12 },
  sectionLabel: { color: COLORS.textMuted, fontSize: 13, fontWeight: '600', marginBottom: 8, textTransform: 'uppercase', letterSpacing: 1 },
  description: { color: COLORS.text, fontSize: 14, lineHeight: 22 },
  colorsRow: { flexDirection: 'row', gap: 10 },
  colorSwatch: { width: 32, height: 32, borderRadius: 16 },
  colorSwatchSelected: { borderWidth: 3, borderColor: COLORS.primary },
  quantityRow: { flexDirection: 'row', alignItems: 'center', gap: 16 },
  qtyBtn: { width: 36, height: 36, borderRadius: 18, backgroundColor: COLORS.primary, alignItems: 'center', justifyContent: 'center' },
  qtyText: { color: COLORS.text, fontSize: 20, fontWeight: '800', minWidth: 30, textAlign: 'center' },
  totalText: { color: COLORS.textMuted, fontSize: 14, marginLeft: 8 },
  featureRow: { flexDirection: 'row', alignItems: 'center', gap: 8, marginBottom: 6 },
  featureText: { color: COLORS.text, fontSize: 14 },
  bottomBar: { position: 'absolute', bottom: 0, left: 0, right: 0, flexDirection: 'row', gap: 10, padding: 16, paddingBottom: 30, backgroundColor: COLORS.darkCard, borderTopLeftRadius: 20, borderTopRightRadius: 20 },
  buyNowBtn: { flex: 1, backgroundColor: 'transparent', borderWidth: 2, borderColor: COLORS.primary, borderRadius: 14, paddingVertical: 14, alignItems: 'center' },
  buyNowText: { color: COLORS.primary, fontWeight: '700', fontSize: 15 },
  addToCartBtn: { flex: 2, backgroundColor: COLORS.primary, borderRadius: 14, paddingVertical: 14, flexDirection: 'row', alignItems: 'center', justifyContent: 'center', gap: 8 },
  addedBtn: { backgroundColor: COLORS.success },
  disabledBtn: { backgroundColor: '#444' },
  addToCartText: { color: '#fff', fontWeight: '700', fontSize: 15 },
});
