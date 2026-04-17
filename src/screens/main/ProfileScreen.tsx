import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  StatusBar,
  ScrollView,
  TextInput,
} from 'react-native';
import { useNavigation } from '@react-navigation/native';

import Colors from '../../constants/Colors';

const ProfileScreen = ({ navigation }: any) => {
  const nav = useNavigation<any>();
  const [searchQuery, setSearchQuery] = useState('');

  const menu = [
    'Order History',
    'Payment Method',
    'My Address',
    'My Favorite',
    'About Us',
  ];

  const filteredMenu = menu.filter(item =>
    item.toLowerCase().includes(searchQuery.toLowerCase()),
  );

  const handleMenuPress = (item: string) => {
    switch (item) {
      case 'Order History':
        nav.navigate('OrderHistory');
        break;
      case 'Payment Method':
        nav.navigate('PaymentMethod');
        break;
      case 'My Favorite':
        nav.navigate('Favorite');
        break;
      case 'About Us':
        nav.navigate('About');
        break;
      case 'My Address':
        nav.navigate('EditProfile');
        break;
      default:
        break;
    }
  };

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
          Profile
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

      {/* Top Orange Area */}
      <View style={styles.topSection}>
        <View style={styles.userRow}>
          <View style={styles.avatar}>
            <Text style={styles.avatarText}>
              👩🏽
            </Text>
          </View>

          <View style={{ flex: 1 }}>
            <Text style={styles.name}>
              Ericsn Combs
            </Text>

            <Text style={styles.city}>
              Maple Ave, New York
            </Text>
          </View>

          <TouchableOpacity
            style={styles.editBtn}
            onPress={() =>
              navigation.navigate(
                'EditProfile',
              )
            }
          >
            <Text>✎</Text>
          </TouchableOpacity>
        </View>

        {/* Stats */}
        <View style={styles.statsCard}>
          <View style={styles.statItem}>
            <Text style={styles.statNum}>
              14
            </Text>
            <Text style={styles.statLabel}>
              Ongoing
            </Text>
          </View>

          <View style={styles.statItem}>
            <Text style={styles.statNum}>
              25
            </Text>
            <Text style={styles.statLabel}>
              Delivery
            </Text>
          </View>

          <View style={styles.statItem}>
            <Text style={styles.statNum}>
              16
            </Text>
            <Text style={styles.statLabel}>
              Complete
            </Text>
          </View>
        </View>
      </View>

      {/* Menu */}
      <ScrollView
        showsVerticalScrollIndicator={false}
        style={{ flex: 1 }}
      >
        {filteredMenu.map((item, index) => (
          <TouchableOpacity
            key={index}
            style={styles.menuRow}
            onPress={() => handleMenuPress(item)}
          >
            <Text style={styles.menuIcon}>
              ☐
            </Text>

            <Text style={styles.menuText}>
              {item}
            </Text>

            <Text
              style={styles.arrow}
            >
              ›
            </Text>
          </TouchableOpacity>
        ))}

        {/* Sign Out */}
        <TouchableOpacity
          style={styles.menuRow}
          onPress={() => nav.navigate('Login')}
        >
          <Text
            style={[
              styles.menuIcon,
              {
                color:
                  '#E74C3C',
              },
            ]}
          >
            ↪
          </Text>

          <Text
            style={[
              styles.menuText,
              {
                color:
                  '#E74C3C',
              },
            ]}
          >
            Sign Out
          </Text>
        </TouchableOpacity>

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

export default ProfileScreen;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F2F2F2',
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

  topSection: {
    backgroundColor: Colors.secondary,
    borderBottomLeftRadius: 28,
    borderBottomRightRadius: 28,
    paddingHorizontal: 18,
    paddingBottom: 18,
  },

  userRow: {
    flexDirection: 'row',
    alignItems: 'center',
  },

  avatar: {
    width: 58,
    height: 58,
    borderRadius: 29,
    backgroundColor: '#FFF',
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 12,
  },

  avatarText: {
    fontSize: 32,
  },

  name: {
    fontSize: 22,
    fontWeight: '700',
  },

  city: {
    color: '#444',
    marginTop: 4,
  },

  editBtn: {
    width: 36,
    height: 36,
    borderRadius: 18,
    backgroundColor: '#FFF',
    justifyContent: 'center',
    alignItems: 'center',
  },

  statsCard: {
    backgroundColor: '#FFF',
    marginTop: 18,
    borderRadius: 18,
    paddingVertical: 18,
    flexDirection: 'row',
    justifyContent: 'space-around',
  },

  statItem: {
    alignItems: 'center',
  },

  statNum: {
    fontSize: 26,
    fontWeight: '700',
  },

  statLabel: {
    color: '#999',
    marginTop: 4,
  },

  menuRow: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 20,
    paddingVertical: 18,
    borderBottomWidth: 1,
    borderBottomColor: '#EEE',
  },

  menuIcon: {
    width: 22,
  },

  menuText: {
    flex: 1,
    fontSize: 16,
  },

  arrow: {
    fontSize: 22,
    color: '#888',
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