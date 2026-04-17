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

const OrderDeleteScreen = ({ navigation }: any) => {
  const [items, setItems] = useState([
    {
      id: 1,
      name: 'Dessert Flavors',
      price: 466,
      emoji: '🫐',
      qty: 2,
    },
    {
      id: 2,
      name: 'Naturally Flavored',
      price: 250,
      emoji: '🍮',
      qty: 1,
    },
    {
      id: 3,
      name: 'Regional Flavors',
      price: 298,
      emoji: '🥤',
      qty: 1,
    },
  ]);

  const removeItem = (id: number) => {
    setItems(prev =>
      prev.filter(item => item.id !== id),
    );
  };

  const subtotal = items.reduce(
    (sum, item) =>
      sum + item.price * item.qty,
    0,
  );

  return (
    <View style={styles.container}>
      <StatusBar
        backgroundColor="#F5F5F5"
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
          My Order
        </Text>

        <View style={styles.icons}>
          <Text style={styles.icon}>🛒</Text>
          <Text style={styles.icon}>👩</Text>
        </View>
      </View>

      <ScrollView
        showsVerticalScrollIndicator={false}
      >
        {/* Top Product */}
        <View style={styles.topCard}>
          <Text style={styles.topEmoji}>
            🥤
          </Text>

          <View style={{ flex: 1 }}>
            <Text style={styles.topName}>
              Butter Shake 3
            </Text>

            <Text style={styles.brand}>
              StarBacxz
            </Text>

            <Text style={styles.topPrice}>
              ₱98.00
            </Text>
          </View>

          <Text style={styles.arrow}>
            ›
          </Text>
        </View>

        {/* Items */}
        {items.map((item, index) => (
          <View
            key={item.id}
            style={styles.itemCard}
          >
            <Text style={styles.itemEmoji}>
              {item.emoji}
            </Text>

            <View style={{ flex: 1 }}>
              <Text style={styles.itemName}>
                {item.name}
              </Text>

              <Text style={styles.itemPrice}>
                ₱{item.price}.00
              </Text>
            </View>

            {index === 0 ? (
              <TouchableOpacity
                style={styles.deleteBtn}
                onPress={() =>
                  removeItem(item.id)
                }
              >
                <Text
                  style={
                    styles.deleteText
                  }
                >
                  🗑
                </Text>
              </TouchableOpacity>
            ) : (
              <View style={styles.qtyWrap}>
                <View
                  style={styles.qtyBtn}
                >
                  <Text>-</Text>
                </View>

                <Text
                  style={styles.qtyText}
                >
                  {item.qty}
                </Text>

                <View
                  style={styles.qtyBtn}
                >
                  <Text>+</Text>
                </View>
              </View>
            )}
          </View>
        ))}

        {/* Promo */}
        <View style={styles.promoWrap}>
          <Text style={styles.applyText}>
            Apply promocode
          </Text>

          <View style={styles.codeBox}>
            <Text style={styles.code}>
              CREDE2023
            </Text>

            <Text
              style={styles.check}
            >
              ✓
            </Text>
          </View>
        </View>

        {/* Summary */}
        <View style={styles.summary}>
          <View style={styles.lineRow}>
            <Text style={styles.label}>
              Subtotal
            </Text>

            <Text style={styles.value}>
              ₱{subtotal}.00
            </Text>
          </View>

          <View style={styles.lineRow}>
            <Text style={styles.label}>
              Delivery
            </Text>

            <Text style={styles.free}>
              Free
            </Text>
          </View>

          <View style={styles.lineRow}>
            <Text style={styles.total}>
              Total
            </Text>

            <Text style={styles.total}>
              ₱{subtotal}.00
            </Text>
          </View>
        </View>

        {/* Checkout */}
        <TouchableOpacity
          style={styles.checkoutBtn}
          onPress={() =>
            navigation.navigate(
              'TrackOrder',
            )
          }
        >
          <Text
            style={styles.checkoutText}
          >
            Checkout
          </Text>
        </TouchableOpacity>

        <View style={{ height: 30 }} />
      </ScrollView>
    </View>
  );
};

export default OrderDeleteScreen;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F5F5F5',
    paddingHorizontal: 15,
  },

  header: {
    flexDirection: 'row',
    alignItems: 'center',
    marginTop: 15,
    marginBottom: 15,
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

  topCard: {
    backgroundColor: '#FFF',
    borderRadius: 16,
    padding: 14,
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 15,
  },

  topEmoji: {
    fontSize: 34,
    marginRight: 12,
  },

  topName: {
    fontWeight: '700',
  },

  brand: {
    color: '#777',
    fontSize: 12,
    marginTop: 3,
  },

  topPrice: {
    marginTop: 4,
    fontWeight: '700',
  },

  arrow: {
    fontSize: 22,
    color: '#888',
  },

  itemCard: {
    backgroundColor: '#FFF',
    borderRadius: 16,
    padding: 14,
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 12,
  },

  itemEmoji: {
    fontSize: 32,
    marginRight: 12,
  },

  itemName: {
    fontWeight: '700',
  },

  itemPrice: {
    color: '#E74C3C',
    marginTop: 4,
    fontWeight: '700',
  },

  qtyWrap: {
    flexDirection: 'row',
    alignItems: 'center',
  },

  qtyBtn: {
    width: 30,
    height: 30,
    backgroundColor: '#EEE',
    borderRadius: 8,
    justifyContent: 'center',
    alignItems: 'center',
  },

  qtyText: {
    marginHorizontal: 10,
    fontWeight: '700',
  },

  deleteBtn: {
    width: 44,
    height: 44,
    backgroundColor: '#FF4C4C',
    borderRadius: 10,
    justifyContent: 'center',
    alignItems: 'center',
  },

  deleteText: {
    color: '#FFF',
    fontSize: 18,
  },

  promoWrap: {
    marginTop: 10,
  },

  applyText: {
    color: '#999',
    marginBottom: 10,
  },

  codeBox: {
    backgroundColor: '#FFF',
    borderRadius: 14,
    padding: 14,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },

  code: {
    color: Colors.primary,
    fontWeight: '700',
  },

  check: {
    color: Colors.primary,
    fontSize: 20,
    fontWeight: '700',
  },

  summary: {
    marginTop: 20,
  },

  lineRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 14,
  },

  label: {
    color: '#666',
  },

  value: {
    fontWeight: '600',
  },

  free: {
    color: 'green',
    fontWeight: '700',
  },

  total: {
    fontSize: 24,
    fontWeight: '700',
  },

  checkoutBtn: {
    marginTop: 20,
    backgroundColor: Colors.primary,
    height: 58,
    borderRadius: 16,
    justifyContent: 'center',
    alignItems: 'center',
  },

  checkoutText: {
    color: '#FFF',
    fontWeight: '700',
    fontSize: 20,
  },
});