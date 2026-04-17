import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  StatusBar,
  TextInput,
  ScrollView,
} from 'react-native';
import { useNavigation } from '@react-navigation/native';

import Colors from '../../constants/Colors';

const OrderHistoryScreen = ({ navigation }: any) => {
  const nav = useNavigation<any>();
  const [searchQuery, setSearchQuery] = useState('');

  const orders = [
    'Classic Milk Tea',
    'Wintermelon Milk Tea',
    'Brown Sugar Milk Tea',
    'Matcha Milk Tea',
    'Earl Grey Milk Tea',
    'Taro Milk Tea',
    'Thai Milk Tea',
    'Thai Milk Tea',
    'Thai Milk Tea',
    'Thai Milk Tea',
  ];

  const emojis = [
    '🥤',
    '🧋',
    '🥤',
    '☕',
    '🥤',
    '🍵',
    '🧋',
    '🧋',
    '🧋',
    '🧋',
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
          Order History
        </Text>

        <View style={styles.icons}>
          <TouchableOpacity onPress={() => nav.navigate('Profile')}>
            <Text style={styles.icon}>🛒</Text>
          </TouchableOpacity>
          <TouchableOpacity onPress={() => nav.navigate('Profile')}>
            <Text style={styles.icon}>👩</Text>
          </TouchableOpacity>
        </View>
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

      {/* Orders */}
      <ScrollView
        showsVerticalScrollIndicator={false}
      >
        {orders.map((item, index) => (
          <TouchableOpacity
            key={index}
            style={styles.card}
          >
            <Text style={styles.drink}>
              {emojis[index]}
            </Text>

            <View style={{ flex: 1 }}>
              <Text style={styles.name}>
                {item}
              </Text>

              <Text style={styles.date}>
                Feb 03, 2023
              </Text>
            </View>

            <View>
              <Text style={styles.priceLabel}>
                Price
              </Text>

              <Text style={styles.price}>
                $3.50
              </Text>
            </View>
          </TouchableOpacity>
        ))}

        <View style={{ height: 90 }} />
      </ScrollView>

      {/* Bottom Nav */}
      <View style={styles.bottomNav}>
        <TouchableOpacity
          style={styles.activeBtn}
          onPress={() => nav.navigate('Home')}
        >
          <Text style={styles.activeText}>
            🏠 Home
          </Text>
        </TouchableOpacity>

        <TouchableOpacity onPress={() => nav.navigate('Order')}>
          <Text style={styles.nav}>🛍️</Text>
        </TouchableOpacity>
        <TouchableOpacity onPress={() => nav.navigate('About')}>
          <Text style={styles.nav}>💬</Text>
        </TouchableOpacity>
        <TouchableOpacity onPress={() => nav.navigate('Profile')}>
          <Text style={styles.nav}>👤</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
};

export default OrderHistoryScreen;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F3F3F3',
  },

  header: {
    backgroundColor: Colors.secondary,
    padding: 15,
    flexDirection: 'row',
    alignItems: 'center',
  },

  backBtn: {
    width: 34,
    height: 34,
    backgroundColor: '#FFF',
    borderRadius: 12,
    justifyContent: 'center',
    alignItems: 'center',
  },

  headerTitle: {
    marginLeft: 10,
    flex: 1,
    fontWeight: '700',
  },

  icons: {
    flexDirection: 'row',
    gap: 10,
  },

  icon: {
    fontSize: 22,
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

  card: {
    backgroundColor: '#FFF',
    marginHorizontal: 15,
    marginBottom: 12,
    borderRadius: 16,
    padding: 14,
    flexDirection: 'row',
    alignItems: 'center',
  },

  drink: {
    fontSize: 32,
    marginRight: 12,
  },

  name: {
    fontWeight: '700',
  },

  date: {
    color: '#999',
    fontSize: 11,
    marginTop: 4,
  },

  priceLabel: {
    color: '#AAA',
    fontSize: 10,
    textAlign: 'right',
  },

  price: {
    color: '#F39C12',
    fontWeight: '700',
    marginTop: 4,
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

  activeBtn: {
    backgroundColor: Colors.secondary,
    paddingHorizontal: 14,
    paddingVertical: 8,
    borderRadius: 18,
  },

  activeText: {
    fontWeight: '700',
  },

  nav: {
    fontSize: 22,
  },
});