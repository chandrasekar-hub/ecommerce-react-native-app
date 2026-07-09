import React, { useState, useRef } from 'react';
import {
  View, Text, ScrollView, TouchableOpacity, TextInput,
  StyleSheet, FlatList, Dimensions, StatusBar, Image,
} from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { Ionicons } from '@expo/vector-icons';
import { products, categories, banners } from '../data/products';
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

export default function HomeScreen({ navigation }) {
  const [search, setSearch] = useState('');
  const [selectedCategory, setSelectedCategory] = useState(null);
  const { getTotalItems } = useCartStore();

  const filteredProducts = products.filter((p) => {
    const matchSearch = p.name.toLowerCase().includes(search.toLowerCase());
    const matchCat = selectedCategory ? p.category === selectedCategory : true;
    return matchSearch && matchCat;
  });

  const featuredProducts = products.filter((p) => p.badge);

  return (
    <View style={styles.container}>
      <StatusBar barStyle="light-content" />
      <ScrollView showsVerticalScrollIndicator={false}>
        {/* Header */}
        <LinearGradient colors={['#1A1A2E', '#16213E']} style={styles.header}>
          <View style={styles.headerTop}>
            <View>
              <Text style={styles.greeting}>Good Morning 👋</Text>
              <Text style={styles.headerTitle}>ShopNative</Text>
            </View>
            <View style={styles.headerActions}>
              <TouchableOpacity
                style={styles.iconBtn}
                onPress={() => navigation.navigate('Wishlist')}
              >
                <Ionicons name="heart-outline" size={22} color={COLORS.text} />
              </TouchableOpacity>
              <TouchableOpacity
                style={styles.iconBtn}
                onPress={() => navigation.navigate('Cart')}
              >
                <Ionicons name="bag-outline" size={22} color={COLORS.text} />
                {getTotalItems() > 0 && (
                  <View style={styles.badge}>
                    <Text style={styles.badgeText}>{getTotalItems()}</Text>
                  </View>
                )}
              </TouchableOpacity>
            </View>
          </View>

          {/* Search Bar */}
          <View style={styles.searchBar}>
            <Ionicons name="search-outline" size={18} color={COLORS.textMuted} />
            <TextInput
              style={styles.searchInput}
              placeholder="Search products..."
              placeholderTextColor={COLORS.textMuted}
              value={search}
              onChangeText={setSearch}
            />
            {search ? (
              <TouchableOpacity onPress={() => setSearch('')}>
                <Ionicons name="close-circle" size={18} color={COLORS.textMuted} />
              </TouchableOpacity>
            ) : null}
          </View>
        </LinearGradient>

        {/* Banners */}
        {!search && (
          <ScrollView
            horizontal
            showsHorizontalScrollIndicator={false}
            style={styles.bannerContainer}
            contentContainerStyle={{ paddingHorizontal: 16 }}
          >
            {banners.map((banner) => (
              <LinearGradient
                key={banner.id}
                colors={banner.gradient}
                style={styles.bannerCard}
                start={{ x: 0, y: 0 }}
                end={{ x: 1, y: 1 }}
              >
                <Text style={styles.bannerEmoji}>{banner.emoji}</Text>
                <Text style={styles.bannerTitle}>{banner.title}</Text>
                <Text style={styles.bannerSubtitle}>{banner.subtitle}</Text>
                <TouchableOpacity style={styles.bannerBtn}>
                  <Text style={styles.bannerBtnText}>{banner.cta}</Text>
                </TouchableOpacity>
              </LinearGradient>
            ))}
          </ScrollView>
        )}

        {/* Categories */}
        {!search && (
          <View style={styles.section}>
            <Text style={styles.sectionTitle}>Categories</Text>
            <ScrollView
              horizontal
              showsHorizontalScrollIndicator={false}
              contentContainerStyle={{ paddingHorizontal: 16 }}
            >
              {categories.map((cat) => (
                <TouchableOpacity
                  key={cat.id}
                  style={[
                    styles.categoryChip,
                    selectedCategory === cat.id && {
                      backgroundColor: cat.color,
                      borderColor: cat.color,
                    },
                  ]}
                  onPress={() =>
                    setSelectedCategory(
                      selectedCategory === cat.id ? null : cat.id
                    )
                  }
                >
                  <Text style={styles.categoryIcon}>{cat.icon}</Text>
                  <Text
                    style={[
                      styles.categoryName,
                      selectedCategory === cat.id && { color: '#fff' },
                    ]}
                  >
                    {cat.name}
                  </Text>
                </TouchableOpacity>
              ))}
            </ScrollView>
          </View>
        )}

        {/* Featured / Search Results */}
        <View style={styles.section}>
          <View style={styles.sectionHeader}>
            <Text style={styles.sectionTitle}>
              {search
                ? `Results (${filteredProducts.length})`
                : selectedCategory
                ? 'In Category'
                : 'Featured Products'}
            </Text>
            {!search && !selectedCategory && (
              <TouchableOpacity onPress={() => navigation.navigate('Search')}>
                <Text style={styles.seeAll}>See All</Text>
              </TouchableOpacity>
            )}
          </View>
          <View style={styles.productsGrid}>
            {(search || selectedCategory ? filteredProducts : featuredProducts).map(
              (product) => (
                <ProductCard
                  key={product.id}
                  product={product}
                  navigation={navigation}
                />
              )
            )}
          </View>
        </View>

        {/* All Products (when no filter) */}
        {!search && !selectedCategory && (
          <View style={styles.section}>
            <View style={styles.sectionHeader}>
              <Text style={styles.sectionTitle}>All Products</Text>
            </View>
            <View style={styles.productsGrid}>
              {products
                .filter((p) => !p.badge)
                .map((product) => (
                  <ProductCard
                    key={product.id}
                    product={product}
                    navigation={navigation}
                  />
                ))}
            </View>
          </View>
        )}

        <View style={{ height: 80 }} />
      </ScrollView>
    </View>
  );
}

function ProductCard({ product, navigation }) {
  const { toggleWishlist, isInWishlist, addToCart } = useCartStore();
  const wishlisted = isInWishlist(product.id);

  return (
    <TouchableOpacity
      style={styles.productCard}
      onPress={() => navigation.navigate('ProductDetail', { product })}
      activeOpacity={0.9}
    >
      <View style={styles.productImageWrapper}>
        <Image
          source={{ uri: product.image }}
          style={styles.productImage}
          resizeMode="cover"
        />
        {product.badge && (
          <View style={[styles.badgePill, { backgroundColor: COLORS.primary }]}>
            <Text style={styles.badgePillText}>{product.badge}</Text>
          </View>
        )}
        {!product.inStock && (
          <View style={[styles.badgePill, { backgroundColor: '#666' }]}>
            <Text style={styles.badgePillText}>Out of Stock</Text>
          </View>
        )}
        <TouchableOpacity
          style={styles.wishlistBtn}
          onPress={() => toggleWishlist(product)}
        >
          <Ionicons
            name={wishlisted ? 'heart' : 'heart-outline'}
            size={16}
            color={wishlisted ? COLORS.secondary : '#fff'}
          />
        </TouchableOpacity>
      </View>
      <View style={styles.productInfo}>
        <Text style={styles.productName} numberOfLines={2}>{product.name}</Text>
        <View style={styles.ratingRow}>
          <Ionicons name="star" size={12} color={COLORS.accent} />
          <Text style={styles.ratingText}>{product.rating}</Text>
          <Text style={styles.reviewsText}>({product.reviews})</Text>
        </View>
        <View style={styles.priceRow}>
          <Text style={styles.price}>${product.price}</Text>
          <Text style={styles.originalPrice}>${product.originalPrice}</Text>
        </View>
        <TouchableOpacity
          style={[styles.addToCartBtn, !product.inStock && styles.disabledBtn]}
          onPress={() => product.inStock && addToCart(product)}
          disabled={!product.inStock}
        >
          <Ionicons name="add" size={14} color="#fff" />
          <Text style={styles.addToCartText}>Add</Text>
        </TouchableOpacity>
      </View>
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: COLORS.dark },
  header: { paddingTop: 50, paddingHorizontal: 16, paddingBottom: 20 },
  headerTop: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: 16 },
  greeting: { color: COLORS.textMuted, fontSize: 13 },
  headerTitle: { color: COLORS.text, fontSize: 26, fontWeight: '800' },
  headerActions: { flexDirection: 'row', gap: 8 },
  iconBtn: { width: 40, height: 40, borderRadius: 20, backgroundColor: 'rgba(255,255,255,0.1)', alignItems: 'center', justifyContent: 'center' },
  badge: { position: 'absolute', top: -4, right: -4, backgroundColor: COLORS.secondary, borderRadius: 8, width: 16, height: 16, alignItems: 'center', justifyContent: 'center' },
  badgeText: { color: '#fff', fontSize: 10, fontWeight: '700' },
  searchBar: { flexDirection: 'row', alignItems: 'center', backgroundColor: 'rgba(255,255,255,0.08)', borderRadius: 12, paddingHorizontal: 12, paddingVertical: 10, gap: 8 },
  searchInput: { flex: 1, color: COLORS.text, fontSize: 14 },
  bannerContainer: { marginTop: 20 },
  bannerCard: { width: width * 0.75, height: 150, borderRadius: 20, padding: 20, marginRight: 12, justifyContent: 'space-between' },
  bannerEmoji: { fontSize: 30 },
  bannerTitle: { color: '#fff', fontSize: 22, fontWeight: '800' },
  bannerSubtitle: { color: 'rgba(255,255,255,0.8)', fontSize: 12 },
  bannerBtn: { backgroundColor: 'rgba(255,255,255,0.25)', borderRadius: 8, paddingHorizontal: 14, paddingVertical: 6, alignSelf: 'flex-start' },
  bannerBtnText: { color: '#fff', fontWeight: '700', fontSize: 12 },
  section: { marginTop: 24 },
  sectionHeader: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', paddingHorizontal: 16, marginBottom: 12 },
  sectionTitle: { color: COLORS.text, fontSize: 18, fontWeight: '700' },
  seeAll: { color: COLORS.primary, fontSize: 13, fontWeight: '600' },
  categoryChip: { flexDirection: 'row', alignItems: 'center', gap: 6, paddingHorizontal: 14, paddingVertical: 8, borderRadius: 20, borderWidth: 1, borderColor: 'rgba(255,255,255,0.15)', marginRight: 8, backgroundColor: 'rgba(255,255,255,0.05)' },
  categoryIcon: { fontSize: 16 },
  categoryName: { color: COLORS.textMuted, fontSize: 13, fontWeight: '500' },
  productsGrid: { flexDirection: 'row', flexWrap: 'wrap', paddingHorizontal: 12, gap: 8 },
  productCard: { width: (width - 40) / 2, backgroundColor: COLORS.darkCard, borderRadius: 16, overflow: 'hidden' },
  productImageWrapper: { position: 'relative', height: 160 },
  productImage: { width: '100%', height: '100%' },
  badgePill: { position: 'absolute', top: 8, left: 8, borderRadius: 6, paddingHorizontal: 8, paddingVertical: 3 },
  badgePillText: { color: '#fff', fontSize: 10, fontWeight: '700' },
  wishlistBtn: { position: 'absolute', top: 8, right: 8, width: 28, height: 28, borderRadius: 14, backgroundColor: 'rgba(0,0,0,0.4)', alignItems: 'center', justifyContent: 'center' },
  productInfo: { padding: 10 },
  productName: { color: COLORS.text, fontSize: 13, fontWeight: '600', marginBottom: 4 },
  ratingRow: { flexDirection: 'row', alignItems: 'center', gap: 3, marginBottom: 6 },
  ratingText: { color: COLORS.accent, fontSize: 11, fontWeight: '700' },
  reviewsText: { color: COLORS.textMuted, fontSize: 11 },
  priceRow: { flexDirection: 'row', alignItems: 'center', gap: 6, marginBottom: 8 },
  price: { color: COLORS.primary, fontSize: 15, fontWeight: '800' },
  originalPrice: { color: COLORS.textMuted, fontSize: 11, textDecorationLine: 'line-through' },
  addToCartBtn: { flexDirection: 'row', alignItems: 'center', justifyContent: 'center', gap: 4, backgroundColor: COLORS.primary, borderRadius: 8, paddingVertical: 6 },
  disabledBtn: { backgroundColor: '#444' },
  addToCartText: { color: '#fff', fontSize: 12, fontWeight: '700' },
});
