import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  StatusBar,
  ScrollView,
} from 'react-native';

import Colors from '../../constants/Colors';

const PopupScreen = ({ navigation }: any) => {
  const [showPopup, setShowPopup] =
    useState(true);

  const menu = [
    'Order History',
    'Payment Method',
    'My Address',
    'My Favorite',
    'About Us',
  ];

  return (
    <View style={styles.container}>
      <StatusBar
        backgroundColor={Colors.secondary}
        barStyle="dark-content"
      />

      {/* Background = Profile Screen */}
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
          <Text style={styles.icon}>🛒</Text>
          <Text style={styles.icon}>👩</Text>
        </View>
      </View>

      <View style={styles.topSection}>
        <View style={styles.userRow}>
          <View style={styles.avatar}>
            <Text style={styles.avatarText}>
              👤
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
          >
            <Text>✎</Text>
          </TouchableOpacity>
        </View>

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

      <ScrollView
        style={{ flex: 1 }}
        showsVerticalScrollIndicator={false}
      >
        {menu.map((item, index) => (
          <View
            key={index}
            style={styles.menuRow}
          >
            <Text style={styles.menuText}>
              {item}
            </Text>
            <Text style={styles.arrow}>
              ›
            </Text>
          </View>
        ))}

        <TouchableOpacity
          style={styles.menuRow}
        >
          <Text
            style={[
              styles.menuText,
              { color: '#E74C3C' },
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
        >
          <Text style={styles.activeText}>
            🏠 Home
          </Text>
        </TouchableOpacity>

        <Text style={styles.nav}>🛍️</Text>
        <Text style={styles.nav}>💬</Text>
        <Text style={styles.nav}>👤</Text>
      </View>

      {/* Popup */}
      {showPopup && (
        <View style={styles.overlay}>
          <View style={styles.popup}>
            <View style={styles.greenCircle}>
              <Text style={styles.check}>
                ✓
              </Text>
            </View>

            <Text style={styles.popupTitle}>
              Congratulations!!
            </Text>

            <Text style={styles.popupSub}>
              You successfully update
              {'\n'}your Profile
            </Text>
          </View>

          {/* Cancel Button */}
          <TouchableOpacity
            style={styles.closeBtn}
            onPress={() =>
              setShowPopup(false)
            }
          >
            <Text style={styles.closeX}>
              ✕
            </Text>
          </TouchableOpacity>
        </View>
      )}
    </View>
  );
};

export default PopupScreen;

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
    borderRadius: 12,
    backgroundColor: '#FFF',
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
    backgroundColor: '#F2F2F2',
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

  overlay: {
    position: 'absolute',
    width: '100%',
    height: '100%',
    backgroundColor:
      'rgba(0,0,0,0.35)',
    justifyContent: 'center',
    alignItems: 'center',
  },

  popup: {
    width: 290,
    backgroundColor: '#FFF',
    borderRadius: 22,
    paddingVertical: 28,
    paddingHorizontal: 20,
    alignItems: 'center',
  },

  greenCircle: {
    width: 90,
    height: 90,
    borderRadius: 45,
    backgroundColor: '#36C25B',
    justifyContent: 'center',
    alignItems: 'center',
  },

  check: {
    fontSize: 46,
    color: '#FFF',
    fontWeight: '700',
  },

  popupTitle: {
    fontSize: 26,
    fontWeight: '700',
    marginTop: 18,
  },

  popupSub: {
    color: '#777',
    textAlign: 'center',
    marginTop: 10,
    lineHeight: 22,
  },

  closeBtn: {
    marginTop: 18,
    width: 38,
    height: 38,
    borderRadius: 19,
    backgroundColor: '#666',
    justifyContent: 'center',
    alignItems: 'center',
  },

  closeX: {
    color: '#FFF',
    fontSize: 22,
    fontWeight: '700',
  },
});