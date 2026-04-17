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

const CategoryScreen = ({ navigation }: any) => {
  const nav = useNavigation<any>();
  const [searchQuery, setSearchQuery] = useState('');

  const categories = [
    { id: 1, title: 'Fruit', emoji: '🍓' },
    { id: 2, title: 'Burger', emoji: '🍔' },
    { id: 3, title: 'Yogurt', emoji: '🥛' },
    { id: 4, title: 'Cream', emoji: '🍦' },
  ];

  const recommend = [
    {
      id: 1,
      name: 'Butter Shake 3',
      price: '98.00',
      emoji: '🥤',
    },
    {
      id: 2,
      name: 'Peach Mango',
      price: '98.00',
      emoji: '🥫',
    },
  ];

  const popular = [
    {
      id: 1,
      name: 'Dessert Flavors',
      price: '158.00',
      emoji: '🍨',
    },
    {
      id: 2,
      name: 'Naturally Flavored',
      price: '198.00',
      emoji: '🍦',
    },
    {
      id: 3,
      name: 'Regional Flavors',
      price: '240.00',
      emoji: '🍧',
    },
    {
      id: 4,
      name: 'Hudsonville Creamery',
      price: '358.00',
      emoji: '🍨',
    },
  ];

  return (
    <View style={styles.container}>
      <StatusBar
        backgroundColor={Colors.secondary}
        barStyle="dark-content"
      />

      {/* Header */}
      <View style={styles.header}>
        <TouchableOpacity
          style={styles.backBtn}
          onPress={() => navigation.goBack()}
        >
          <Text>{'‹'}</Text>
        </TouchableOpacity>

        <Text style={styles.headerTitle}>
          Category
        </Text>

        <View style={styles.icons}>
          <TouchableOpacity onPress={() => nav.navigate('Favorite')}>
            <Text style={styles.icon}>🛒</Text>
          </TouchableOpacity>
          <TouchableOpacity onPress={() => nav.navigate('Profile')}>
            <Text style={styles.icon}>👩</Text>
          </TouchableOpacity>
        </View>
      </View>

      {/* Categories */}
      <View style={styles.categoryRow}>
        {categories.map(item => (
          <TouchableOpacity
            key={item.id}
            style={styles.categoryCard}
          >
            <Text style={styles.catEmoji}>
              {item.emoji}
            </Text>

            <Text style={styles.catText}>
              {item.title}
            </Text>
          </TouchableOpacity>
        ))}
      </View>

      {/* Search */}
      <View style={styles.searchWrap}>
        <TextInput
          placeholder="Find for food or restaurant..."
          placeholderTextColor="#999"
          style={styles.searchInput}
          value={searchQuery}
          onChangeText={setSearchQuery}
        />

        <Text style={styles.searchIcon}>🔍</Text>
      </View>

      <ScrollView
        showsVerticalScrollIndicator={false}
      >
        {/* Recommendation */}
        <View style={styles.sectionRow}>
          <Text style={styles.sectionTitle}>
            Recommendation
          </Text>

          <Text style={styles.seeAll}>
            See All
          </Text>
        </View>

        <View style={styles.recommendRow}>
          {recommend.map(item => (
            <TouchableOpacity
              key={item.id}
              style={styles.productCard}
              onPress={() => nav.navigate('ProductDetails')}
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
            </TouchableOpacity>
          ))}
        </View>

        {/* Popular */}
        <View style={styles.sectionRow}>
          <Text style={styles.sectionTitle}>
            Popular
          </Text>

          <Text style={styles.seeAll}>
            See All
          </Text>
        </View>

        {popular.map(item => (
          <TouchableOpacity
            key={item.id}
            style={styles.popularCard}
            onPress={() => nav.navigate('ProductDetails')}
          >
            <Text style={styles.popularEmoji}>
              {item.emoji}
            </Text>

            <View style={{ flex: 1 }}>
              <Text style={styles.popularName}>
                {item.name}
              </Text>

              <Text style={styles.rating}>
                ⭐⭐⭐⭐☆
              </Text>
            </View>

            <Text style={styles.price}>
              ₱{item.price}
            </Text>
          </TouchableOpacity>
        ))}

        <View style={{ height: 90 }} />
      </ScrollView>

      {/* Bottom Navigation */}
      <View style={styles.bottomNav}>
        <TouchableOpacity
          style={styles.activeTab}
          onPress={() => nav.navigate('Home')}
        >
          <Text style={styles.activeText}>
            🏠 Home
          </Text>
        </TouchableOpacity>

        <TouchableOpacity onPress={() => nav.navigate('Order')}>
          <Text style={styles.tab}>🛍️</Text>
        </TouchableOpacity>
        <TouchableOpacity onPress={() => nav.navigate('About')}>
          <Text style={styles.tab}>💬</Text>
        </TouchableOpacity>
        <TouchableOpacity onPress={() => nav.navigate('Profile')}>
          <Text style={styles.tab}>👤</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
};

export default CategoryScreen;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F5F5F5',
  },

  header: {
    backgroundColor: Colors.secondary,
    padding: 15,
    flexDirection: 'row',
    alignItems: 'center',
  },

  backBtn: {
    width: 35,
    height: 35,
    backgroundColor: '#FFF',
    borderRadius: 12,
    justifyContent: 'center',
    alignItems: 'center',
  },

  headerTitle: {
    marginLeft: 12,
    fontWeight: '700',
    flex: 1,
  },

  icons: {
    flexDirection: 'row',
    gap: 10,
  },

  icon: {
    fontSize: 22,
  },

  categoryRow: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    marginTop: -15,
    paddingHorizontal: 10,
  },

  categoryCard: {
    width: 75,
    height: 95,
    backgroundColor: '#FFF',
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

  searchWrap: {
    margin: 15,
    backgroundColor: '#FFF',
    borderRadius: 14,
    height: 48,
    justifyContent: 'center',
    paddingHorizontal: 15,
  },

  searchInput: {
    fontSize: 14,
  },

  searchIcon: {
    position: 'absolute',
    right: 15,
  },

  sectionRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginHorizontal: 15,
    marginBottom: 10,
  },

  sectionTitle: {
    fontWeight: '700',
    fontSize: 18,
  },

  seeAll: {
    color: '#777',
  },

  recommendRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    paddingHorizontal: 10,
  },

  productCard: {
    width: '48%',
    backgroundColor: '#FFF',
    borderRadius: 18,
    padding: 12,
    alignItems: 'center',
    marginBottom: 15,
  },

  productEmoji: {
    fontSize: 38,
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

  popularCard: {
    backgroundColor: '#FFF',
    marginHorizontal: 15,
    marginBottom: 10,
    borderRadius: 16,
    padding: 12,
    flexDirection: 'row',
    alignItems: 'center',
  },

  popularEmoji: {
    fontSize: 32,
    marginRight: 10,
  },

  popularName: {
    fontWeight: '700',
  },

  rating: {
    fontSize: 12,
    color: '#777',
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