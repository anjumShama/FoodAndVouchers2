import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  ScrollView,
  TextInput,
  StatusBar,
} from 'react-native';
import { useNavigation } from '@react-navigation/native';

import Colors from '../../constants/Colors';

const HomeScreen = ({ navigation }: any) => {
  const nav = useNavigation();
  const [searchQuery, setSearchQuery] = useState('');

  const products = [
    { id: 1, name: 'Kiwi Shake II', price: '98.00', emoji: '🥝' },
    { id: 2, name: 'Blueberry Maze', price: '98.00', emoji: '🫐' },
    { id: 3, name: 'Pats Burger', price: '134.00', emoji: '🍔' },
    { id: 4, name: 'Berries Yogurt', price: '98.00', emoji: '🍧' },
  ];

  const categories = [
    { id: 1, title: 'Fruit', emoji: '🍓' },
    { id: 2, title: 'Burger', emoji: '🍔' },
    { id: 3, title: 'Yogurt', emoji: '🥛' },
    { id: 4, title: 'Cream', emoji: '🍦' },
  ];

  return (
    <View style={styles.container}>
      <StatusBar
        backgroundColor={Colors.secondary}
        barStyle="dark-content"
      />

      <ScrollView showsVerticalScrollIndicator={false}>
        {/* Header */}
        <View style={styles.header}>
          <Text style={styles.heading}>
            Explore the taste{'\n'}of Asian Food
          </Text>

          <View style={styles.icons}>
            <TouchableOpacity onPress={() => nav.navigate('Favorite' as any)}>
              <Text style={styles.icon}>🛒</Text>
            </TouchableOpacity>
            <TouchableOpacity onPress={() => nav.navigate('Profile' as any)}>
              <Text style={styles.icon}>👩</Text>
            </TouchableOpacity>
          </View>
        </View>

        {/* Search */}
        <View style={styles.searchRow}>
          <TextInput
            placeholder="Find for food or restaurant..."
            placeholderTextColor="#999"
            style={styles.searchInput}
            value={searchQuery}
            onChangeText={setSearchQuery}
          />

          <TouchableOpacity
            style={styles.filterBtn}
            onPress={() => nav.navigate('Profile' as any)}
          >
            <Text>⚙️</Text>
          </TouchableOpacity>
        </View>

        {/* Banner */}
        <View style={styles.banner}>
          <Text style={styles.bannerSmall}>
            Hello! Luke Thomp
          </Text>

          <Text style={styles.bannerTitle}>
            Eat gelato{'\n'}
            like there's{'\n'}
            no tomorrow!
          </Text>

          <Text style={styles.bannerIce}>🍦</Text>
        </View>

        {/* Categories */}
        <ScrollView
          horizontal
          showsHorizontalScrollIndicator={false}
        >
          {categories.map(item => (
            <TouchableOpacity
              key={item.id}
              style={styles.categoryCard}
              onPress={() => nav.navigate('Category' as any)}
            >
              <Text style={styles.catEmoji}>
                {item.emoji}
              </Text>
              <Text style={styles.catText}>
                {item.title}
              </Text>
            </TouchableOpacity>
          ))}
        </ScrollView>

        {/* Products */}
        <View style={styles.sectionRow}>
          <Text style={styles.sectionTitle}>
            Recommendation
          </Text>
          <Text style={styles.seeAll}>See All</Text>
        </View>

        <View style={styles.grid}>
          {products.map(item => (
            <TouchableOpacity
              key={item.id}
              style={styles.productCard}
              onPress={() => nav.navigate('ProductDetails' as any)}
            >
              <Text style={styles.productEmoji}>
                {item.emoji}
              </Text>

              <Text style={styles.productName}>
                {item.name}
              </Text>

              <Text style={styles.price}>
                ₱{item.price}
              </Text>

              <TouchableOpacity
                style={styles.cartBtn}
                onPress={() => nav.navigate('Favorite' as any)}
              >
                <Text style={styles.cartText}>
                  Add to cart
                </Text>
              </TouchableOpacity>
            </TouchableOpacity>
          ))}
        </View>

        <View style={{ height: 90 }} />
      </ScrollView>

      {/* Bottom Navigation */}
      <View style={styles.bottomNav}>
        <TouchableOpacity
          style={styles.activeTab}
          onPress={() => nav.navigate('Home2' as any)}
        >
          <Text style={styles.activeText}>
            🏠 Home
          </Text>
        </TouchableOpacity>

        <TouchableOpacity onPress={() => nav.navigate('Order' as any)}>
          <Text style={styles.tab}>🛍️</Text>
        </TouchableOpacity>
        <TouchableOpacity onPress={() => nav.navigate('About' as any)}>
          <Text style={styles.tab}>💬</Text>
        </TouchableOpacity>
        <TouchableOpacity onPress={() => nav.navigate('Profile' as any)}>
          <Text style={styles.tab}>👤</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
};

export default HomeScreen;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F7F7F7',
  },

  header: {
    backgroundColor: Colors.secondary,
    padding: 18,
    flexDirection: 'row',
    justifyContent: 'space-between',
  },

  heading: {
    fontSize: 22,
    fontWeight: '700',
  },

  icons: {
    flexDirection: 'row',
    gap: 10,
  },

  icon: {
    fontSize: 22,
  },

  searchRow: {
    flexDirection: 'row',
    paddingHorizontal: 14,
    marginTop: -18,
  },

  searchInput: {
    flex: 1,
    backgroundColor: '#FFF',
    height: 48,
    borderRadius: 14,
    paddingHorizontal: 15,
  },

  filterBtn: {
    width: 48,
    height: 48,
    marginLeft: 10,
    backgroundColor: '#FFF',
    borderRadius: 14,
    justifyContent: 'center',
    alignItems: 'center',
  },

  banner: {
    backgroundColor: '#22B4A7',
    margin: 14,
    borderRadius: 18,
    padding: 18,
  },

  bannerSmall: {
    color: '#FFF',
    fontSize: 12,
  },

  bannerTitle: {
    color: '#FFF',
    fontSize: 24,
    fontWeight: '700',
  },

  bannerIce: {
    position: 'absolute',
    right: 15,
    top: 20,
    fontSize: 55,
  },

  categoryCard: {
    width: 82,
    height: 95,
    backgroundColor: '#FFF',
    marginLeft: 14,
    borderRadius: 18,
    justifyContent: 'center',
    alignItems: 'center',
  },

  catEmoji: {
    fontSize: 28,
  },

  catText: {
    marginTop: 5,
    fontWeight: '600',
  },

  sectionRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    margin: 14,
  },

  sectionTitle: {
    fontSize: 20,
    fontWeight: '700',
  },

  seeAll: {
    color: '#777',
  },

  grid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
    paddingHorizontal: 10,
  },

  productCard: {
    width: '48%',
    backgroundColor: '#FFF',
    borderRadius: 18,
    padding: 12,
    marginBottom: 12,
    alignItems: 'center',
  },

  productEmoji: {
    fontSize: 36,
  },

  productName: {
    fontWeight: '700',
    marginTop: 8,
  },

  price: {
    color: '#E74C3C',
    fontWeight: '700',
    marginTop: 4,
  },

  cartBtn: {
    backgroundColor: Colors.primary,
    width: '100%',
    marginTop: 10,
    paddingVertical: 10,
    borderRadius: 14,
    alignItems: 'center',
  },

  cartText: {
    color: '#FFF',
    fontSize: 12,
  },

  bottomNav: {
    position: 'absolute',
    bottom: 0,
    width: '100%',
    height: 72,
    backgroundColor: '#FFF',
    flexDirection: 'row',
    justifyContent: 'space-around',
    alignItems: 'center',
    borderTopLeftRadius: 22,
    borderTopRightRadius: 22,
  },

  activeTab: {
    backgroundColor: Colors.secondary,
    paddingHorizontal: 14,
    paddingVertical: 8,
    borderRadius: 18,
  },

  activeText: {
    fontWeight: '700',
  },

  tab: {
    fontSize: 22,
  },
});