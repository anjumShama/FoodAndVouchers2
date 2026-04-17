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
import { RootStackParamList } from '../../navigation/AppNavigator';

import Colors from '../../constants/Colors';

const NearbyMerchantScreen = ({ navigation }: any) => {
  const nav = useNavigation<any>();
  const [activeTab, setActiveTab] =
    useState('All Location');
  const [searchQuery, setSearchQuery] = useState('');

  const tabs = [
    'All Location',
    'Breakfast',
    'Lunch',
    'Dinner',
  ];

  const merchants = [
    {
      id: 1,
      name: 'StarBacxz',
      address: 'Alaminos, Pang.',
      reward: 18,
      category: 'Breakfast',
      drinks: ['🥤', '🧋'],
    },
    {
      id: 2,
      name: 'OwlEnergy',
      address: 'Dagupan, Pang.',
      reward: 12,
      category: 'Lunch',
      drinks: ['🥫', '🥤'],
    },
    {
      id: 3,
      name: 'NiceeCire',
      address: 'Dagupan, Pang.',
      reward: 12,
      category: 'Dinner',
      drinks: ['☕', '🍵'],
    },
    {
      id: 4,
      name: 'Morning Brew',
      address: 'San Carlos, Pang.',
      reward: 15,
      category: 'Breakfast',
      drinks: ['☕', '🥐'],
    },
    {
      id: 5,
      name: 'Sunset Diner',
      address: 'Urdaneta, Pang.',
      reward: 20,
      category: 'Dinner',
      drinks: ['🍷', '🍽️'],
    },
  ];

  const filteredMerchants = activeTab === 'All Location'
    ? merchants
    : merchants.filter(merchant => merchant.category === activeTab);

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
          Near by Merchant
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
            onPress={() => setActiveTab(item)}
          >
            <Text
              style={[
                styles.tabText,
                activeTab === item &&
                  styles.activeTabText,
              ]}
            >
              {item}
            </Text>
          </TouchableOpacity>
        ))}
      </ScrollView>

      {/* Merchant Cards */}
      <ScrollView
        showsVerticalScrollIndicator={false}
      >
        {filteredMerchants.map(item => (
          <TouchableOpacity
            key={item.id}
            style={styles.card}
          >
            {/* Top Row */}
            <View style={styles.topRow}>
              <Text style={styles.logo}>🏪</Text>

              <View style={{ flex: 1 }}>
                <Text style={styles.name}>
                  {item.name}
                </Text>

                <Text style={styles.address}>
                  {item.address}
                </Text>
              </View>

              <View style={styles.rewardBox}>
                <Text style={styles.reward}>
                  {item.reward}
                </Text>
                <Text style={styles.rewardLabel}>
                  Rewards
                </Text>
              </View>

              <View style={styles.coin}>
                <Text>🪙</Text>
              </View>
            </View>

            {/* Preview */}
            <View style={styles.previewRow}>
              {item.drinks.map(
                (drink, index) => (
                  <View
                    key={index}
                    style={styles.previewBox}
                  >
                    <Text
                      style={
                        styles.previewDrink
                      }
                    >
                      {drink}
                    </Text>
                  </View>
                ),
              )}

              <TouchableOpacity
                style={styles.moreBox}
                onPress={() => nav.navigate('ProductDetails')}
              >
                <Text
                  style={styles.moreText}
                >
                  See more
                </Text>
              </TouchableOpacity>
            </View>
          </TouchableOpacity>
        ))}

        <View style={{ height: 90 }} />
      </ScrollView>

      {/* Bottom Navigation */}
      <View style={styles.bottomNav}>
        <TouchableOpacity
          style={styles.activeNav}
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

export default NearbyMerchantScreen;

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
    fontWeight: '500',
  },

  activeTabText: {
    color: Colors.secondary,
    fontWeight: '700',
  },

  card: {
    backgroundColor: '#FFF',
    marginHorizontal: 15,
    marginBottom: 15,
    borderRadius: 18,
    padding: 14,
  },

  topRow: {
    flexDirection: 'row',
    alignItems: 'center',
  },

  logo: {
    fontSize: 34,
    marginRight: 10,
  },

  name: {
    fontWeight: '700',
    fontSize: 16,
  },

  address: {
    color: '#888',
    fontSize: 12,
  },

  rewardBox: {
    alignItems: 'center',
    marginRight: 8,
  },

  reward: {
    fontWeight: '700',
    fontSize: 18,
  },

  rewardLabel: {
    color: '#777',
    fontSize: 11,
  },

  coin: {
    width: 34,
    height: 34,
    backgroundColor: Colors.secondary,
    borderRadius: 17,
    justifyContent: 'center',
    alignItems: 'center',
  },

  previewRow: {
    flexDirection: 'row',
    marginTop: 15,
  },

  previewBox: {
    width: 78,
    height: 78,
    backgroundColor: '#F4F4F4',
    borderRadius: 12,
    marginRight: 10,
    justifyContent: 'center',
    alignItems: 'center',
  },

  previewDrink: {
    fontSize: 28,
  },

  moreBox: {
    flex: 1,
    backgroundColor: '#1E1E1E',
    borderRadius: 12,
    justifyContent: 'center',
    alignItems: 'center',
  },

  moreText: {
    color: '#FFF',
    fontWeight: '600',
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

  activeNav: {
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