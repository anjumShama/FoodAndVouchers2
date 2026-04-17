import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  StatusBar,
  Switch,
  ScrollView,
} from 'react-native';

import Colors from '../../constants/Colors';

const FilterByScreen = ({ navigation }: any) => {
  const [sortBy, setSortBy] = useState('Top Rated');
  const [payCard, setPayCard] = useState(true);
  const [discount, setDiscount] = useState(true);
  const [preOrder, setPreOrder] =
    useState(false);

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
          Filter
        </Text>

        <View style={styles.icons}>
          <Text style={styles.icon}>🛒</Text>
          <Text style={styles.icon}>👩</Text>
        </View>
      </View>

      <ScrollView
        showsVerticalScrollIndicator={false}
      >
        {/* Sort By */}
        <Text style={styles.sectionTitle}>
          Sort By
        </Text>

        {[
          'Top Rated',
          'Nearest Me',
          'High Price',
          'Low Price',
        ].map(item => (
          <TouchableOpacity
            key={item}
            style={styles.row}
            onPress={() => setSortBy(item)}
          >
            <Text style={styles.rowText}>
              {item}
            </Text>

            <View
              style={[
                styles.radio,
                sortBy === item &&
                  styles.activeRadio,
              ]}
            />
          </TouchableOpacity>
        ))}

        {/* Order Type */}
        <Text style={styles.sectionTitle}>
          Order type
        </Text>

        <View style={styles.orderRow}>
          <TouchableOpacity
            style={styles.activeOrderBox}
          >
            <Text style={styles.orderTitle}>
              Delivery
            </Text>

            <Text style={styles.orderSub}>
              $13
            </Text>

            <Text style={styles.orderIcon}>
              🛵
            </Text>
          </TouchableOpacity>

          <TouchableOpacity
            style={styles.orderBox}
          >
            <Text style={styles.orderTitle}>
              Pickup
            </Text>

            <Text style={styles.orderSub}>
              Free
            </Text>

            <Text style={styles.orderIcon}>
              📦
            </Text>
          </TouchableOpacity>
        </View>

        {/* Price */}
        <Text style={styles.sectionTitle}>
          Price Range
        </Text>

        <View style={styles.priceRow}>
          <Text>$0.00</Text>
          <Text>$125.00</Text>
        </View>

        <View style={styles.sliderLine}>
          <View
            style={styles.sliderFill}
          />
          <View
            style={[
              styles.dot,
              { left: 0 },
            ]}
          />
          <View
            style={[
              styles.dot,
              { left: '60%' },
            ]}
          />
        </View>

        {/* Switches */}
        <Text style={styles.sectionTitle}>
          Sort By
        </Text>

        {[
          [
            'Pay by credit card',
            payCard,
            setPayCard,
          ],
          [
            'Discount Price',
            discount,
            setDiscount,
          ],
          [
            'Pre Order',
            preOrder,
            setPreOrder,
          ],
        ].map((item: any, index) => (
          <View
            key={index}
            style={styles.switchRow}
          >
            <Text style={styles.rowText}>
              {item[0]}
            </Text>

            <Switch
              value={item[1]}
              onValueChange={item[2]}
              trackColor={{
                false: '#DDD',
                true: Colors.secondary,
              }}
              thumbColor="#FFF"
            />
          </View>
        ))}

        {/* Button */}
        <TouchableOpacity
          style={styles.searchBtn}
          onPress={() =>
            navigation.navigate(
              'Order',
            )
          }
        >
          <Text style={styles.searchText}>
            Search (23)
          </Text>
        </TouchableOpacity>

        <View style={{ height: 35 }} />
      </ScrollView>
    </View>
  );
};

export default FilterByScreen;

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
    marginBottom: 10,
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

  sectionTitle: {
    fontSize: 18,
    fontWeight: '700',
    marginTop: 18,
    marginBottom: 12,
  },

  row: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    paddingVertical: 14,
    borderBottomWidth: 1,
    borderBottomColor: '#EEE',
  },

  rowText: {
    color: '#444',
  },

  radio: {
    width: 16,
    height: 16,
    borderRadius: 8,
    borderWidth: 1,
    borderColor: '#DDD',
  },

  activeRadio: {
    backgroundColor: Colors.secondary,
    borderColor: Colors.secondary,
  },

  orderRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
  },

  activeOrderBox: {
    width: '48%',
    backgroundColor: '#FFF',
    borderWidth: 1,
    borderColor: Colors.secondary,
    borderRadius: 14,
    padding: 14,
  },

  orderBox: {
    width: '48%',
    backgroundColor: '#FFF',
    borderRadius: 14,
    padding: 14,
  },

  orderTitle: {
    fontWeight: '700',
  },

  orderSub: {
    color: '#777',
    marginTop: 4,
  },

  orderIcon: {
    fontSize: 28,
    marginTop: 10,
  },

  priceRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
  },

  sliderLine: {
    height: 4,
    backgroundColor: '#DDD',
    borderRadius: 10,
    marginTop: 18,
    marginBottom: 10,
  },

  sliderFill: {
    width: '60%',
    height: 4,
    backgroundColor: Colors.secondary,
  },

  dot: {
    position: 'absolute',
    top: -6,
    width: 16,
    height: 16,
    borderRadius: 8,
    backgroundColor: Colors.secondary,
  },

  switchRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 15,
  },

  searchBtn: {
    marginTop: 25,
    backgroundColor: Colors.secondary,
    height: 56,
    borderRadius: 28,
    justifyContent: 'center',
    alignItems: 'center',
  },

  searchText: {
    color: '#FFF',
    fontWeight: '700',
    fontSize: 18,
  },
});