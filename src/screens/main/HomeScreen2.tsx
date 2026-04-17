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

const HomeScreen2 = ({ navigation }: any) => {
  const nav = useNavigation();
  const [searchQuery, setSearchQuery] = useState('');

  const healthyStores = [
    'Starbucks',
    'Pizza Hut',
    'Taco Bell',
    'Domino Pizza',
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
            like there’s{'\n'}
            no tomorrow!
          </Text>

          <Text style={styles.bannerIce}>🍦</Text>
        </View>

        {/* Recommendation */}
        <Text style={styles.sectionTitle}>
          Recommendation
        </Text>

        <View style={styles.productGrid}>
          <TouchableOpacity
            style={styles.productCard}
            onPress={() => nav.navigate('ProductDetails' as any)}
          >
            <Text style={styles.productEmoji}>🥝</Text>
            <Text style={styles.productName}>
              Kiwi Shake II
            </Text>
            <Text style={styles.price}>₱98.00</Text>
          </TouchableOpacity>

          <TouchableOpacity
            style={styles.productCard}
            onPress={() => nav.navigate('ProductDetails' as any)}
          >
            <Text style={styles.productEmoji}>🍨</Text>
            <Text style={styles.productName}>
              Blueberry Maze
            </Text>
            <Text style={styles.price}>₱98.00</Text>
          </TouchableOpacity>
        </View>

        {/* Healthy */}
        <Text style={styles.sectionTitle}>
          Healthy
        </Text>

        {healthyStores.map((item, index) => (
          <TouchableOpacity
            key={index}
            style={styles.storeCard}
            onPress={() => nav.navigate('NearbyMerchant' as any)}
          >
            <Text style={styles.storeIcon}>🏪</Text>

            <View style={{ flex: 1 }}>
              <Text style={styles.storeName}>
                {item}
              </Text>

              <Text style={styles.storeSub}>
                Best Deals Available
              </Text>
            </View>

            <Text style={styles.arrow}>›</Text>
          </TouchableOpacity>
        ))}

        {/* Promo */}
        <Text style={styles.sectionTitle}>
          Special Offer
        </Text>

        <View style={styles.offerRow}>
          <View style={styles.offerBox}>
            <Text style={styles.offerDrink}>
              🥤
            </Text>
          </View>

          <View style={styles.offerBox}>
            <Text style={styles.offerDrink}>
              🧋
            </Text>
          </View>

          <View style={styles.offerBox}>
            <Text style={styles.offerDrink}>
              🍹
            </Text>
          </View>
        </View>

        <View style={styles.bottomPromo}>
          <Text style={styles.bottomPromoText}>
            Get Loco on Cocoa
          </Text>
        </View>

        <View style={{ height: 90 }} />
      </ScrollView>

      {/* Bottom Nav */}
      <View style={styles.bottomNav}>
        <TouchableOpacity
          style={styles.activeTab}
          onPress={() => nav.navigate('Home' as any)}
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

export default HomeScreen2;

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

  sectionTitle: {
    fontSize: 20,
    fontWeight: '700',
    marginHorizontal: 14,
    marginTop: 10,
    marginBottom: 10,
  },

  productGrid: {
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

  storeCard: {
    backgroundColor: '#FFF',
    marginHorizontal: 14,
    marginBottom: 10,
    borderRadius: 16,
    padding: 14,
    flexDirection: 'row',
    alignItems: 'center',
  },

  storeIcon: {
    fontSize: 30,
    marginRight: 10,
  },

  storeName: {
    fontWeight: '700',
  },

  storeSub: {
    color: '#777',
    fontSize: 12,
  },

  arrow: {
    fontSize: 22,
    color: '#999',
  },

  offerRow: {
    flexDirection: 'row',
    justifyContent: 'space-around',
  },

  offerBox: {
    width: 90,
    height: 110,
    backgroundColor: '#FFF',
    borderRadius: 18,
    justifyContent: 'center',
    alignItems: 'center',
  },

  offerDrink: {
    fontSize: 45,
  },

  bottomPromo: {
    backgroundColor: '#FFF',
    margin: 14,
    borderRadius: 18,
    padding: 18,
  },

  bottomPromoText: {
    fontWeight: '700',
    fontSize: 16,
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