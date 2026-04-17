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

const ProductDetailsScreen = ({ navigation }: any) => {
  const [qty, setQty] = useState(2);

  const sizes = [
    { oz: '32', active: true },
    { oz: '48' },
    { oz: '59' },
    { oz: '64' },
    { oz: '96' },
  ];

  const increaseQty = () => setQty(qty + 1);

  const decreaseQty = () => {
    if (qty > 1) {
      setQty(qty - 1);
    }
  };

  return (
    <View style={styles.container}>
      <StatusBar
        backgroundColor="#D9ECE8"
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
          Butter Shake 3
        </Text>

        <View style={styles.icons}>
          <Text style={styles.icon}>🛒</Text>
          <Text style={styles.icon}>👩</Text>
        </View>
      </View>

      <ScrollView
        showsVerticalScrollIndicator={false}
      >
        {/* Product Image */}
        <View style={styles.topSection}>
          <Text style={styles.bigDrink}>
            🥤
          </Text>

          <View style={styles.sideImages}>
            <View style={styles.smallBox}>
              <Text style={styles.smallDrink}>
                🥤
              </Text>
            </View>

            <View style={styles.smallBox}>
              <Text style={styles.smallDrink}>
                🧋
              </Text>
            </View>

            <View style={styles.darkBox}>
              <Text style={styles.darkText}>
                See more
              </Text>
            </View>
          </View>
        </View>

        {/* Qty */}
        <View style={styles.qtyRow}>
          <TouchableOpacity
            style={styles.qtyBtn}
            onPress={decreaseQty}
          >
            <Text style={styles.qtySign}>
              −
            </Text>
          </TouchableOpacity>

          <View style={styles.qtyCenter}>
            <Text style={styles.qtyText}>
              {qty.toString().padStart(2, '0')}
            </Text>
          </View>

          <TouchableOpacity
            style={styles.qtyBtn}
            onPress={increaseQty}
          >
            <Text style={styles.qtySign}>
              +
            </Text>
          </TouchableOpacity>
        </View>

        {/* White Card */}
        <View style={styles.card}>
          <View style={styles.titleRow}>
            <View>
              <Text style={styles.name}>
                Butter Shake 3
              </Text>

              <Text style={styles.brand}>
                StarBacxz
              </Text>
            </View>

            <Text style={styles.price}>
              ₱98.00
            </Text>
          </View>

          <Text style={styles.rating}>
            ⭐⭐⭐⭐☆ 4.2
          </Text>

          {/* Size */}
          <Text style={styles.sectionTitle}>
            Size
          </Text>

          <View style={styles.sizeRow}>
            {sizes.map((item, index) => (
              <TouchableOpacity
                key={index}
                style={[
                  styles.sizeBox,
                  item.active &&
                    styles.activeSize,
                ]}
              >
                <Text
                  style={[
                    styles.sizeText,
                    item.active &&
                      styles.activeSizeText,
                  ]}
                >
                  {item.oz}
                  {'\n'}oz
                </Text>
              </TouchableOpacity>
            ))}
          </View>

          {/* Description */}
          <Text style={styles.sectionTitle}>
            Description
          </Text>

          <Text style={styles.description}>
            Butter Shake 3 is a sweet and
            fruity blend of orange,
            pineapple, and grapefruit
            juices. It comes in a 59 oz
            bottle, which is enough to
            serve a family or a small
            gathering.
          </Text>

          {/* Button */}
          <TouchableOpacity
            style={styles.cartBtn}
            onPress={() =>
              navigation.navigate(
                'FilterBy',
              )
            }
          >
            <Text style={styles.cartText}>
              🛒 Add to cart
            </Text>
          </TouchableOpacity>
        </View>

        <View style={{ height: 30 }} />
      </ScrollView>
    </View>
  );
};

export default ProductDetailsScreen;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#D9ECE8',
  },

  header: {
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
    flexDirection: 'row',
    paddingHorizontal: 15,
    marginTop: 10,
  },

  bigDrink: {
    fontSize: 90,
    flex: 1,
    textAlign: 'center',
  },

  sideImages: {
    width: 80,
  },

  smallBox: {
    backgroundColor: '#FFF',
    borderRadius: 14,
    height: 62,
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 10,
  },

  smallDrink: {
    fontSize: 32,
  },

  darkBox: {
    backgroundColor: '#222',
    borderRadius: 14,
    height: 82,
    justifyContent: 'center',
    alignItems: 'center',
  },

  darkText: {
    color: '#FFF',
    fontSize: 12,
  },

  qtyRow: {
    flexDirection: 'row',
    justifyContent: 'center',
    marginTop: 12,
  },

  qtyBtn: {
    width: 38,
    height: 38,
    backgroundColor: Colors.primary,
    borderRadius: 8,
    justifyContent: 'center',
    alignItems: 'center',
  },

  qtyCenter: {
    width: 70,
    height: 38,
    backgroundColor: Colors.primary,
    marginHorizontal: 6,
    borderRadius: 8,
    justifyContent: 'center',
    alignItems: 'center',
  },

  qtyText: {
    color: '#FFF',
    fontWeight: '700',
    fontSize: 18,
  },

  qtySign: {
    color: '#FFF',
    fontSize: 22,
    fontWeight: '700',
  },

  card: {
    backgroundColor: '#FFF',
    marginTop: 18,
    borderTopLeftRadius: 28,
    borderTopRightRadius: 28,
    padding: 18,
  },

  titleRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
  },

  name: {
    fontSize: 28,
    fontWeight: '700',
  },

  brand: {
    color: '#777',
    marginTop: 4,
  },

  price: {
    color: '#E74C3C',
    fontSize: 24,
    fontWeight: '700',
  },

  rating: {
    marginTop: 8,
    color: '#F4B544',
    fontWeight: '700',
  },

  sectionTitle: {
    marginTop: 18,
    fontSize: 18,
    fontWeight: '700',
  },

  sizeRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginTop: 12,
  },

  sizeBox: {
    width: 58,
    height: 58,
    borderWidth: 1,
    borderColor: '#EEE',
    borderRadius: 14,
    justifyContent: 'center',
    alignItems: 'center',
  },

  activeSize: {
    backgroundColor: Colors.secondary,
    borderColor: Colors.secondary,
  },

  sizeText: {
    textAlign: 'center',
    color: '#777',
    fontSize: 12,
  },

  activeSizeText: {
    color: '#FFF',
    fontWeight: '700',
  },

  description: {
    color: '#666',
    lineHeight: 22,
    marginTop: 10,
  },

  cartBtn: {
    marginTop: 25,
    backgroundColor: Colors.primary,
    height: 58,
    borderRadius: 16,
    justifyContent: 'center',
    alignItems: 'center',
  },

  cartText: {
    color: '#FFF',
    fontWeight: '700',
    fontSize: 18,
  },
});