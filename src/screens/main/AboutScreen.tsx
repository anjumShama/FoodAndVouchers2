import React from 'react';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  StatusBar,
  ScrollView,
} from 'react-native';

import Colors from '../../constants/Colors';

const AboutScreen = ({ navigation }: any) => {
  const menu = [
    'What’s New?',
    'Terms Of Uses',
    'Privacy',
  ];

  return (
    <View style={styles.container}>
      <StatusBar
        backgroundColor="#EFEFEF"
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
          About Us
        </Text>

        <TouchableOpacity
          style={styles.profileBtn}
        >
          <Text style={styles.profileIcon}>
            👩
          </Text>
        </TouchableOpacity>
      </View>

      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={{
          paddingBottom: 95,
        }}
      >
        {/* Logo Card */}
        <View style={styles.logoCard}>
          <Text style={styles.logoIcon}>
            🍴
          </Text>

          <Text style={styles.logoTitle}>
            MadeFork
          </Text>

          <Text style={styles.version}>
            Version 1.0.0 - Copyright
          </Text>
        </View>

        {/* About */}
        <Text style={styles.sectionTitle}>
          About Us
        </Text>

        <Text style={styles.aboutText}>
          Our restaurant app is designed
          to make it easy for customers
          to discover and order from
          their favorite restaurants.
          With our user-friendly
          interface, customers can
          browse menus, place orders,
          and track delivery in
          real-time. Our app also
          provides restaurant owners
          with powerful tools to manage
          their online presence, track
          sales, and optimize their
          menus for maximum
          profitability.
        </Text>

        {/* Menu Rows */}
        {menu.map((item, index) => (
          <TouchableOpacity
            key={index}
            style={styles.row}
            onPress={() =>
              navigation.navigate(
                'Popup',
              )
            }
          >
            <Text style={styles.rowText}>
              {item}
            </Text>

            <Text style={styles.arrow}>
              ›
            </Text>
          </TouchableOpacity>
        ))}

        <Text style={styles.copy}>
          Copyright © ericsnde.co
          2023
        </Text>
      </ScrollView>

      {/* Bottom Nav */}
      <View style={styles.bottomNav}>
        <TouchableOpacity
          style={styles.activeBtn}
          onPress={() =>
            navigation.navigate(
              'Popup',
            )
          }
        >
          <Text style={styles.activeText}>
            🏠 Home
          </Text>
        </TouchableOpacity>

        <Text style={styles.nav}>🛍️</Text>
        <Text style={styles.nav}>💬</Text>
        <Text style={styles.nav}>👤</Text>
      </View>
    </View>
  );
};

export default AboutScreen;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#EFEFEF',
  },

  header: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: 15,
    marginTop: 5,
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
    fontSize: 16,
  },

  profileBtn: {
    width: 34,
    height: 34,
    borderRadius: 17,
    backgroundColor: '#FFF',
    justifyContent: 'center',
    alignItems: 'center',
  },

  profileIcon: {
    fontSize: 18,
  },

  logoCard: {
    backgroundColor: Colors.secondary,
    marginHorizontal: 18,
    borderRadius: 18,
    paddingVertical: 22,
    alignItems: 'center',
    marginBottom: 18,
  },

  logoIcon: {
    fontSize: 42,
  },

  logoTitle: {
    fontSize: 24,
    fontWeight: '700',
    marginTop: 6,
  },

  version: {
    marginTop: 4,
    fontSize: 12,
  },

  sectionTitle: {
    fontSize: 18,
    fontWeight: '700',
    marginHorizontal: 18,
    marginBottom: 10,
  },

  aboutText: {
    marginHorizontal: 18,
    color: '#666',
    lineHeight: 22,
    marginBottom: 18,
  },

  row: {
    backgroundColor: '#FFF',
    marginHorizontal: 18,
    borderRadius: 14,
    paddingHorizontal: 16,
    paddingVertical: 15,
    marginBottom: 12,
    flexDirection: 'row',
    alignItems: 'center',
  },

  rowText: {
    flex: 1,
    fontWeight: '600',
  },

  arrow: {
    fontSize: 22,
    color: '#777',
  },

  copy: {
    textAlign: 'center',
    color: '#777',
    marginTop: 35,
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