import React from 'react';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  StatusBar,
} from 'react-native';

import Colors from '../../constants/Colors';

const TrackOrderScreen = ({ navigation }: any) => {
  return (
    <View style={styles.container}>
      <StatusBar
        backgroundColor="#ECECEC"
        barStyle="dark-content"
      />

      {/* Fake Map Background */}
      <View style={styles.map}>
        <View style={styles.road1} />
        <View style={styles.road2} />
        <View style={styles.road3} />
        <View style={styles.road4} />

        {/* Route */}
        <View style={styles.routeLine} />
        <View style={styles.dot1} />
        <View style={styles.dot2} />
        <View style={styles.dot3} />

        {/* Main Pin */}
        <View style={styles.mainPin} />

        {/* Header */}
        <View style={styles.header}>
          <TouchableOpacity
            style={styles.backBtn}
            onPress={() => navigation.goBack()}
          >
            <Text>{'‹'}</Text>
          </TouchableOpacity>

          <Text style={styles.headerTitle}>
            Track
          </Text>

          <View style={styles.icons}>
            <Text style={styles.icon}>🛒</Text>
            <Text style={styles.icon}>👩</Text>
          </View>
        </View>
      </View>

      {/* Bottom Card */}
      <View style={styles.bottomCard}>
        {/* Address List */}
        <View style={styles.locationRow}>
          <View style={styles.orangeDot} />
          <View>
            <Text style={styles.boldText}>
              Cricket Ground Bld
            </Text>
            <Text style={styles.grayText}>
              8101 S Kenneth Ave,
              Chicago, IL 60652, USA
            </Text>
          </View>
        </View>

        <View style={styles.locationRow}>
          <View style={styles.orangeDot} />
          <View>
            <Text style={styles.boldText}>
              Courier II
            </Text>
            <Text style={styles.grayText}>
              Delivering
            </Text>
          </View>
        </View>

        <View style={styles.locationRow}>
          <View style={styles.grayDot} />
          <View>
            <Text style={styles.boldText}>
              Home
            </Text>
            <Text style={styles.grayText}>
              8000 S Kirkland Ave,
              Chicago, IL 60652, USA
            </Text>
          </View>
        </View>

        {/* Title */}
        <Text style={styles.orderTitle}>
          Order Tracking
        </Text>

        {/* Courier */}
        <View style={styles.courierRow}>
          <View style={styles.profile}>
            <Text style={styles.avatar}>
              👩🏽
            </Text>

            <View>
              <Text
                style={
                  styles.profileName
                }
              >
                Jordan Edwards
              </Text>

              <Text
                style={
                  styles.grayText
                }
              >
                Courier
              </Text>
            </View>
          </View>

          <View style={styles.actionBtns}>
            <TouchableOpacity
              style={styles.circleBtn}
            >
              <Text>💬</Text>
            </TouchableOpacity>

            <TouchableOpacity
              style={styles.circleBtn}
              onPress={() =>
                navigation.navigate(
                  'Favorite',
                )
              }
            >
              <Text>📞</Text>
            </TouchableOpacity>
          </View>
        </View>
      </View>
    </View>
  );
};

export default TrackOrderScreen;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#ECECEC',
  },

  map: {
    flex: 1,
    backgroundColor: '#ECECEC',
  },

  road1: {
    position: 'absolute',
    top: 100,
    left: -30,
    width: 420,
    height: 2,
    backgroundColor: '#D6D6D6',
    transform: [
      { rotate: '5deg' },
    ],
  },

  road2: {
    position: 'absolute',
    top: 200,
    left: -20,
    width: 420,
    height: 2,
    backgroundColor: '#D6D6D6',
    transform: [
      { rotate: '-18deg' },
    ],
  },

  road3: {
    position: 'absolute',
    top: 50,
    left: 100,
    width: 2,
    height: 300,
    backgroundColor: '#D6D6D6',
  },

  road4: {
    position: 'absolute',
    top: 0,
    left: 260,
    width: 2,
    height: 320,
    backgroundColor: '#D6D6D6',
  },

  routeLine: {
    position: 'absolute',
    top: 145,
    left: 105,
    width: 95,
    height: 2,
    backgroundColor: '#F4A21A',
    transform: [
      { rotate: '-28deg' },
    ],
  },

  dot1: {
    position: 'absolute',
    top: 177,
    left: 62,
    width: 8,
    height: 8,
    borderRadius: 4,
    backgroundColor: '#F4A21A',
  },

  dot2: {
    position: 'absolute',
    top: 150,
    left: 125,
    width: 8,
    height: 8,
    borderRadius: 4,
    backgroundColor: '#F4A21A',
  },

  dot3: {
    position: 'absolute',
    top: 120,
    left: 170,
    width: 8,
    height: 8,
    borderRadius: 4,
    backgroundColor: '#F4A21A',
  },

  mainPin: {
    position: 'absolute',
    top: 90,
    left: 160,
    width: 22,
    height: 22,
    borderRadius: 11,
    backgroundColor: '#F4A21A',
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

  bottomCard: {
    backgroundColor: '#FFF',
    borderTopLeftRadius: 28,
    borderTopRightRadius: 28,
    padding: 18,
    minHeight: 320,
  },

  locationRow: {
    flexDirection: 'row',
    marginBottom: 18,
  },

  orangeDot: {
    width: 10,
    height: 10,
    borderRadius: 5,
    backgroundColor: '#F4A21A',
    marginRight: 10,
    marginTop: 5,
  },

  grayDot: {
    width: 10,
    height: 10,
    borderRadius: 5,
    backgroundColor: '#BBB',
    marginRight: 10,
    marginTop: 5,
  },

  boldText: {
    fontWeight: '700',
  },

  grayText: {
    color: '#777',
    fontSize: 12,
    marginTop: 2,
  },

  orderTitle: {
    fontSize: 22,
    fontWeight: '700',
    marginTop: 10,
    marginBottom: 15,
  },

  courierRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },

  profile: {
    flexDirection: 'row',
    alignItems: 'center',
  },

  avatar: {
    fontSize: 34,
    marginRight: 10,
  },

  profileName: {
    fontWeight: '700',
  },

  actionBtns: {
    flexDirection: 'row',
    gap: 10,
  },

  circleBtn: {
    width: 46,
    height: 46,
    borderRadius: 23,
    backgroundColor: Colors.secondary,
    justifyContent: 'center',
    alignItems: 'center',
  },
});