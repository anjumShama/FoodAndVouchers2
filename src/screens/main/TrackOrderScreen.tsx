import React from 'react';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  StatusBar,
  ImageBackground,
} from 'react-native';
import { useNavigation } from '@react-navigation/native';

import Colors from '../../constants/Colors';

const TrackOrderScreen = ({ navigation }: any) => {
  const nav = useNavigation<any>();

  return (
    <View style={styles.container}>
      <StatusBar
        backgroundColor="#ECECEC"
        barStyle="dark-content"
      />

      {/* Real Map Background */}
      <ImageBackground
        source={require('../../assets/images/map.png')}
        style={styles.map}
        resizeMode="cover"
      >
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
            <TouchableOpacity onPress={() => nav.navigate('Profile')}>
              <Text style={styles.icon}>🛒</Text>
            </TouchableOpacity>
            <TouchableOpacity onPress={() => nav.navigate('Profile')}>
              <Text style={styles.icon}>👩</Text>
            </TouchableOpacity>
          </View>
        </View>
      </ImageBackground>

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
              onPress={() => nav.navigate('About')}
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
    justifyContent: 'flex-start',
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
    justifyContent:
      'space-between',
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