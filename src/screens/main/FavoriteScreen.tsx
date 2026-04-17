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

const FavoriteScreen = ({ navigation }: any) => {
  const nav = useNavigation<any>();
  const [tab, setTab] = useState('All Location');
  const [searchQuery, setSearchQuery] = useState('');

  const tabs = [
    'All Location',
    'Breakfast',
    'Lunch',
    'Dinner',
  ];

  const items = [
    {
      id: 1,
      name: 'Wintermelon Milk Tea',
      price: '3.50',
      category: 'Breakfast',
      liked: false,
    },
    {
      id: 2,
      name: 'Classic Coffee',
      price: '3.50',
      category: 'Breakfast',
      liked: true,
    },
    {
      id: 3,
      name: 'Lunch Combo',
      price: '3.50',
      category: 'Lunch',
      liked: true,
    },
    {
      id: 4,
      name: 'Dinner Plate',
      price: '3.50',
      category: 'Dinner',
      liked: true,
    },
    {
      id: 5,
      name: 'Wintermelon Milk Tea',
      price: '3.50',
      category: 'All Location',
      liked: true,
    },
  ];

  const filteredItems = tab === 'All Location'
    ? items
    : items.filter(item => item.category === tab);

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
          Favorite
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

      {/* Tabs */}
      <ScrollView
        horizontal
        showsHorizontalScrollIndicator={false}
        style={styles.tabsRow}
      >
        {tabs.map(item => (
          <TouchableOpacity
            key={item}
            onPress={() => setTab(item)}
          >
            <Text
              style={[
                styles.tabText,
                tab === item &&
                  styles.activeTab,
              ]}
            >
              {item}
            </Text>
          </TouchableOpacity>
        ))}
      </ScrollView>

      {/* List */}
      <ScrollView
        showsVerticalScrollIndicator={false}
      >
        {filteredItems.map(item => (
          <View
            key={item.id}
            style={styles.card}
          >
            <Text style={styles.drink}>
              🧋
            </Text>

            <View style={{ flex: 1 }}>
              <Text style={styles.name}>
                {item.name}
              </Text>

              <Text style={styles.date}>
                Feb 03, 2023
              </Text>

              <Text style={styles.price}>
                ${item.price}
              </Text>
            </View>

            <TouchableOpacity
              style={styles.heartBox}
            >
              <Text
                style={{
                  color: item.liked
                    ? '#FF5B5B'
                    : '#DDD',
                  fontSize: 18,
                }}
              >
                ♥
              </Text>
            </TouchableOpacity>
          </View>
        ))}

        <View style={{ height: 90 }} />
      </ScrollView>

      {/* Bottom Nav */}
      <View style={styles.bottomNav}>
        <TouchableOpacity
          style={styles.activeTabBtn}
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

export default FavoriteScreen;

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

  tabsRow: {
    paddingHorizontal: 15,
    marginBottom: 10,
  },

  tabText: {
    marginRight: 22,
    color: '#777',
  },

  activeTab: {
    color: Colors.secondary,
    fontWeight: '700',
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

  price: {
    color: '#F39C12',
    fontWeight: '700',
    marginTop: 4,
  },

  heartBox: {
    width: 38,
    height: 38,
    borderRadius: 19,
    backgroundColor: '#FFF5F5',
    justifyContent: 'center',
    alignItems: 'center',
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

  activeTabBtn: {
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