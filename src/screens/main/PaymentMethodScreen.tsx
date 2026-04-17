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

const PaymentMethodScreen = ({ navigation }: any) => {
  const nav = useNavigation<any>();
  const [selected, setSelected] =
    useState('Apple Pay');
  const [searchQuery, setSearchQuery] = useState('');

  const methods = [
    {
      name: 'Apple Pay',
      balance: '$1,340',
      icon: '',
    },
    {
      name: 'PayPal',
      balance: '$3,340',
      icon: '💙',
    },
    {
      name: 'GCash',
      balance: '$3,340',
      icon: '🔵',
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
          Payment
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

      <ScrollView
        showsVerticalScrollIndicator={false}
      >
        {/* Credit Cards */}
        <View style={styles.sectionRow}>
          <Text style={styles.sectionTitle}>
            Credit Cards
          </Text>

          <TouchableOpacity
            style={styles.addBtn}
          >
            <Text
              style={styles.addText}
            >
              +
            </Text>
          </TouchableOpacity>
        </View>

        <ScrollView
          horizontal
          showsHorizontalScrollIndicator={false}
          style={{ marginBottom: 18 }}
        >
          {/* Card 1 */}
          <View style={styles.cardDark}>
            <Text style={styles.cardBrand}>
              VISA
            </Text>

            <Text style={styles.cardNumber}>
              7741 6588 2123 6644
            </Text>

            <View
              style={
                styles.cardBottom
              }
            >
              <Text
                style={
                  styles.cardSmall
                }
              >
                JORDAN
              </Text>

              <Text
                style={
                  styles.cardSmall
                }
              >
                12/29
              </Text>
            </View>
          </View>

          {/* Card 2 */}
          <View style={styles.cardBlue}>
            <Text style={styles.cardBrand}>
              VISA
            </Text>

            <Text style={styles.cardNumber}>
              3341 6588 2111
            </Text>

            <View
              style={
                styles.cardBottom
              }
            >
              <Text
                style={
                  styles.cardSmall
                }
              >
                BLACK
              </Text>

              <Text
                style={
                  styles.cardSmall
                }
              >
                11/28
              </Text>
            </View>
          </View>
        </ScrollView>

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

        {/* Other Option */}
        <Text style={styles.sectionTitle}>
          Other option
        </Text>

        {methods
          .filter(item =>
            item.name
              .toLowerCase()
              .includes(
                searchQuery.toLowerCase(),
              ),
          )
          .map(item => (
            <TouchableOpacity
              key={item.name}
              style={styles.methodCard}
              onPress={() => {
                setSelected(item.name);
                nav.navigate('Voucher');
              }}
            >
            <View>
              <Text
                style={
                  styles.methodTitle
                }
              >
                {item.icon}{' '}
                {item.name}
              </Text>

              <Text
                style={
                  styles.balance
                }
              >
                Balance:{' '}
                {item.balance}
              </Text>
            </View>

            <View
              style={[
                styles.radio,
                selected ===
                  item.name &&
                  styles.activeRadio,
              ]}
            />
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

export default PaymentMethodScreen;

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

  sectionRow: {
    flexDirection: 'row',
    justifyContent:
      'space-between',
    alignItems: 'center',
    margin: 15,
  },

  sectionTitle: {
    fontWeight: '700',
    fontSize: 18,
    marginHorizontal: 15,
    marginBottom: 12,
  },

  addBtn: {
    width: 34,
    height: 34,
    borderRadius: 17,
    backgroundColor: '#FFF',
    justifyContent: 'center',
    alignItems: 'center',
  },

  addText: {
    fontSize: 22,
    fontWeight: '700',
  },

  cardDark: {
    width: 250,
    height: 150,
    backgroundColor: '#172020',
    borderRadius: 18,
    padding: 18,
    marginLeft: 15,
    marginRight: 12,
    justifyContent:
      'space-between',
  },

  cardBlue: {
    width: 220,
    height: 150,
    backgroundColor: '#3E8D8F',
    borderRadius: 18,
    padding: 18,
    marginRight: 15,
    justifyContent:
      'space-between',
  },

  cardBrand: {
    color: '#FFF',
    fontWeight: '700',
    fontSize: 20,
  },

  cardNumber: {
    color: '#FFF',
    fontSize: 18,
    letterSpacing: 1,
  },

  cardBottom: {
    flexDirection: 'row',
    justifyContent:
      'space-between',
  },

  cardSmall: {
    color: '#FFF',
    fontSize: 11,
  },

  methodCard: {
    backgroundColor: '#FFF',
    marginHorizontal: 15,
    marginBottom: 12,
    borderRadius: 16,
    padding: 16,
    flexDirection: 'row',
    justifyContent:
      'space-between',
    alignItems: 'center',
  },

  methodTitle: {
    fontWeight: '700',
    fontSize: 18,
  },

  balance: {
    color: '#777',
    marginTop: 5,
  },

  searchWrap: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#FFF',
    marginHorizontal: 15,
    borderRadius: 16,
    paddingHorizontal: 16,
    marginBottom: 20,
    height: 48,
  },

  searchInput: {
    flex: 1,
    color: '#111',
    fontSize: 16,
  },

  searchIcon: {
    fontSize: 18,
    marginLeft: 12,
  },

  radio: {
    width: 18,
    height: 18,
    borderRadius: 9,
    borderWidth: 1,
    borderColor: '#CCC',
  },

  activeRadio: {
    backgroundColor:
      Colors.secondary,
    borderColor:
      Colors.secondary,
  },

  bottomNav: {
    position: 'absolute',
    bottom: 0,
    width: '100%',
    height: 72,
    backgroundColor: '#FFF',
    flexDirection: 'row',
    justifyContent:
      'space-around',
    alignItems: 'center',
    borderTopLeftRadius: 22,
    borderTopRightRadius: 22,
  },

  activeBtn: {
    backgroundColor:
      Colors.secondary,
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