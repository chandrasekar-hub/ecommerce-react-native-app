import React from 'react';
import {
  View, Text, ScrollView, TouchableOpacity, StyleSheet, Image, Dimensions,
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
};

export default function WishlistScreen({ navigation }) {
  const { wishlist, toggleWishlist, addToCart } = useCartStore();

  if (wishlist.length === 0) {
    return (
      <View style={[styles.container, styles.centered]}>
        <Ionicons name="heart-outline" size={80} color={COLORS.textMuted} />
        <Text style={styles.emptyTitle}>No Wishlist Items</Text>
        <Text style={styles.emptySubtitle}>Save items you love and come back later</Text>
        <TouchableOpacity style={styles.shopBtn} onPress={() => navigation.navigate('Home')}>
          <Text style={styles.shopBtnText}>Explore Products</Text>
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
        <Text style={styles.headerTitle}>Wishlist ({wishlist.length})</Text>
        <View style={{ width: 22 }} />
      </View>
      <ScrollView showsVerticalScrollIndicator={false}>
        <View style={styles.grid}>
          {wishlist.map((product) => (
            <TouchableOpacity
              key={product.id}
              style={styles.card}
              onPress={() => navigation.navigate('ProductDetail', { product })}
            >
              <View style={styles.imageWrapper}>
                <Image source={{ uri: product.image }} style={styles.image} resizeMode="cover" />
                <TouchableOpacity
                  style={styles.heartBtn}
                  onPress={() => toggleWishlist(product)}
                >
                  <Ionicons name="heart" size={18} color={COLORS.secondary} />
                </TouchableOpacity>
              </View>
              <View style={styles.cardInfo}>
                <Text style={styles.productName} numberOfLines={2}>{product.name}</Text>
                <View style={styles.ratingRow}>
                  <Ionicons name="star" size={12} color={COLORS.accent} />
                  <Text style={styles.ratingText}>{product.rating}</Text>
                </View>
                <Text style={styles.price}>${product.price}</Text>
                <TouchableOpacity
                  style={styles.addBtn}
                  onPress={() => {
                    addToCart(product);
                    navigation.navigate('Cart');
                  }}
                >
                  <Ionicons name="bag-add-outline" size={14} color="#fff" />
                  <Text style={styles.addBtnText}>Add to Cart</Text>
                </TouchableOpacity>
              </View>
            </TouchableOpacity>
          ))}
        </View>
        <View style={{ height: 30 }} />
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#1A1A2E' },
  centered: { justifyContent: 'center', alignItems: 'center', padding: 30 },
  header: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', padding: 16, paddingTop: 54 },
  headerTitle: { color: COLORS.text, fontSize: 18, fontWeight: '700' },
  grid: { flexDirection: 'row', flexWrap: 'wrap', padding: 12, gap: 8 },
  card: { width: (width - 40) / 2, backgroundColor: COLORS.darkCard, borderRadius: 16, overflow: 'hidden' },
  imageWrapper: { position: 'relative', height: 160 },
  image: { width: '100%', height: '100%' },
  heartBtn: { position: 'absolute', top: 8, right: 8, width: 32, height: 32, borderRadius: 16, backgroundColor: 'rgba(0,0,0,0.4)', alignItems: 'center', justifyContent: 'center' },
  cardInfo: { padding: 10 },
  productName: { color: COLORS.text, fontSize: 13, fontWeight: '600', marginBottom: 6 },
  ratingRow: { flexDirection: 'row', alignItems: 'center', gap: 4, marginBottom: 6 },
  ratingText: { color: COLORS.accent, fontSize: 12, fontWeight: '700' },
  price: { color: COLORS.primary, fontSize: 16, fontWeight: '800', marginBottom: 8 },
  addBtn: { flexDirection: 'row', alignItems: 'center', justifyContent: 'center', gap: 4, backgroundColor: COLORS.primary, borderRadius: 8, paddingVertical: 7 },
  addBtnText: { color: '#fff', fontSize: 12, fontWeight: '700' },
  emptyTitle: { color: COLORS.text, fontSize: 22, fontWeight: '700', marginTop: 16 },
  emptySubtitle: { color: COLORS.textMuted, marginTop: 8, marginBottom: 24, textAlign: 'center' },
  shopBtn: { backgroundColor: COLORS.primary, paddingHorizontal: 32, paddingVertical: 14, borderRadius: 14 },
  shopBtnText: { color: '#fff', fontWeight: '700', fontSize: 15 },
});
