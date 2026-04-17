import React from 'react';
import {
  View,
  Text,
  StyleSheet,
  Image,
  Dimensions,
  TouchableOpacity,
  StatusBar,
} from 'react-native';
import Colors from '../../constants/Colors';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { RootStackParamList } from '../../navigation/AppNavigator';

const { width, height } = Dimensions.get('window');

type Props = {
  navigation: NativeStackNavigationProp<
    RootStackParamList,
    'OnboardingThree'
  >;
};

const OnboardingScreenThree: React.FC<Props> = ({ navigation }) => {
  return (
    <View style={styles.container}>
      <StatusBar backgroundColor={Colors.secondary} barStyle="dark-content" />

      {/* Background */}
      <Image
        source={require('../../assets/images/onboarding_bg.png')}
        style={styles.background}
        resizeMode="cover"
      />

      {/* Logo */}
      <Image
        source={require('../../assets/images/logo.png')}
        style={styles.logo}
        resizeMode="contain"
      />

      {/* Drinks */}
      <Image
        source={require('../../assets/images/drink_pair_yellow.png')}
        style={styles.drink}
        resizeMode="contain"
      />

      {/* Bottom Section */}
      <View style={styles.bottomContainer}>
        <Text style={styles.title}>
          A recipe has no soul. You, as the cook,
          must bring the soul to the recipe
        </Text>

        {/* Pagination */}
        <View style={styles.dotsContainer}>
          <View style={styles.dot} />
          <View style={styles.dot} />
          <View style={[styles.dot, styles.activeDot]} />
        </View>

        {/* Button */}
        <TouchableOpacity
          style={styles.button}
          onPress={() => navigation.replace('Login')}
        >
          <Text style={styles.buttonText}>Getting Start</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
};

export default OnboardingScreenThree;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: Colors.primary,
  },
  background: {
    position: 'absolute',
    width: width,
    height: height,
  },
  logo: {
    position: 'absolute',
    top: height * 0.07,
    alignSelf: 'center',
    width: 140,
    height: 60,
  },
  drink: {
    position: 'absolute',
    top: height * 0.25,
    alignSelf: 'center',
    width: width * 0.7,
    height: width * 0.7,
  },
  bottomContainer: {
    position: 'absolute',
    bottom: 45,
    width: '100%',
    alignItems: 'center',
    paddingHorizontal: 24,
  },
  title: {
    fontSize: 18,
    fontWeight: '600',
    textAlign: 'center',
    color: Colors.black,
    marginBottom: 15,
    lineHeight: 26,
  },
  dotsContainer: {
    flexDirection: 'row',
    marginBottom: 20,
  },
  dot: {
    width: 6,
    height: 6,
    borderRadius: 3,
    backgroundColor: '#999',
    marginHorizontal: 4,
  },
  activeDot: {
    backgroundColor: '#000',
    width: 16,
  },
  button: {
    backgroundColor: '#052E2B',
    width: '85%',
    paddingVertical: 15,
    borderRadius: 30,
    alignItems: 'center',
  },
  buttonText: {
    color: '#FFF',
    fontSize: 16,
    fontWeight: '600',
  },
});