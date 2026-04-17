import React from 'react';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  StatusBar,
  ScrollView,
} from 'react-native';
import { useNavigation } from '@react-navigation/native';

import Colors from '../../constants/Colors';

const VoucherScreen = ({ navigation }: any) => {
  const nav = useNavigation<any>();
  const vouchers = [
    { title: 'Buy 1 Get 2', off: '50% OFF' },
    { title: 'HAPPY 12', off: '60% OFF' },
    { title: 'Buy 1 Get 1', off: '30% OFF' },
    { title: 'HOLIDAY 1', off: '20% OFF' },
    { title: '$231', off: 'FREE Voucher' },
    { title: 'Buy 1 Get 2', off: '70% OFF' },
  ];

  return (
    <View style={styles.container}>
      <StatusBar
        backgroundColor="#F3F3F3"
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
          All Offer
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

      <ScrollView
        showsVerticalScrollIndicator={false}
      >
        {/* Banner 1 */}
        <View style={styles.greenBanner}>
          <Text style={styles.smallWhite}>
            50% Off
          </Text>

          <Text style={styles.bigWhite}>
            Make Your{'\n'}
            First Order{'\n'}
            Here 23
          </Text>

          <Text style={styles.ice}>
            🍦
          </Text>
        </View>

        {/* Banner 2 */}
        <View style={styles.orangeBanner}>
          <View style={styles.freeTag}>
            <Text
              style={styles.freeText}
            >
              Free Delivery
            </Text>
          </View>

          <Text style={styles.smallWhite}>
            Discount 50
          </Text>

          <Text style={styles.bigWhite}>
            50%{'\n'}
            All Asian Foodie
          </Text>
        </View>

        {/* Title */}
        <Text style={styles.sectionTitle}>
          Vouchers
        </Text>

        {/* Grid */}
        <View style={styles.grid}>
          {vouchers.map(
            (item, index) => (
              <TouchableOpacity
                key={index}
                style={styles.card}
                onPress={() =>
                  navigation.navigate(
                    'Profile',
                  )
                }
              >
                <Text
                  style={
                    styles.cardTitle
                  }
                >
                  {item.title}
                </Text>

                <Text
                  style={
                    styles.cardOff
                  }
                >
                  {item.off}
                </Text>

                <Text
                  style={
                    styles.gift
                  }
                >
                  🎁
                </Text>

                <Text
                  style={
                    styles.terms
                  }
                >
                  *Terms and
                  Conditions Apply
                </Text>
              </TouchableOpacity>
            ),
          )}
        </View>

        <View
          style={styles.bottomBar}
        />

        <View style={{ height: 25 }} />
      </ScrollView>
    </View>
  );
};

export default VoucherScreen;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F3F3F3',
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

  greenBanner: {
    height: 130,
    backgroundColor: '#38A79C',
    borderRadius: 18,
    padding: 16,
    marginBottom: 15,
  },

  orangeBanner: {
    height: 130,
    backgroundColor: '#F39C34',
    borderRadius: 18,
    padding: 16,
    marginBottom: 15,
  },

  smallWhite: {
    color: '#FFF',
    fontSize: 14,
  },

  bigWhite: {
    color: '#FFF',
    fontSize: 34,
    fontWeight: '700',
    marginTop: 4,
    lineHeight: 36,
  },

  ice: {
    position: 'absolute',
    right: 15,
    top: 20,
    fontSize: 52,
  },

  freeTag: {
    position: 'absolute',
    top: 0,
    right: 0,
    backgroundColor: '#FFF',
    paddingHorizontal: 14,
    paddingVertical: 8,
    borderBottomLeftRadius: 18,
    borderTopRightRadius: 18,
  },

  freeText: {
    color: '#F05A28',
    fontWeight: '700',
  },

  sectionTitle: {
    fontWeight: '700',
    fontSize: 18,
    marginBottom: 12,
  },

  grid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent:
      'space-between',
  },

  card: {
    width: '48%',
    backgroundColor: '#FFF',
    borderRadius: 16,
    padding: 12,
    marginBottom: 12,
    minHeight: 105,
  },

  cardTitle: {
    fontWeight: '700',
    fontSize: 14,
  },

  cardOff: {
    color: '#AAA',
    fontSize: 12,
    marginTop: 5,
  },

  gift: {
    position: 'absolute',
    right: 12,
    top: 18,
    fontSize: 22,
  },

  terms: {
    color: '#CCC',
    fontSize: 9,
    marginTop: 18,
  },

  bottomBar: {
    width: 120,
    height: 5,
    borderRadius: 4,
    backgroundColor: '#111',
    alignSelf: 'center',
    marginTop: 10,
  },
});