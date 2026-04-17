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
    'Onboarding'
  >;
};

const OnboardingScreenOne: React.FC<Props> = ({ navigation }) => {
  return (
    <View style={styles.container}>
      <StatusBar
        backgroundColor={Colors.secondary}
        barStyle="dark-content"
      />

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

      {/* Left Decorative Card */}
      <Image
        source={require('../../assets/images/drink_left.png')}
        style={styles.leftCard}
        resizeMode="contain"
      />

      {/* Right Decorative Card */}
      <Image
        source={require('../../assets/images/drink_right.png')}
        style={styles.rightCard}
        resizeMode="contain"
      />

      {/* Center Drink Card */}
      <Image
        source={require('../../assets/images/drink_main.png')}
        style={styles.centerCard}
        resizeMode="contain"
      />

      {/* Bottom Content */}
      <View style={styles.bottomContainer}>
        <Text style={styles.title}>
          After a good dinner one can forgive anybody,
          even one's own relatives
        </Text>

        {/* Pagination Dots */}
        <View style={styles.dotsContainer}>
          <View style={[styles.dot, styles.activeDot]} />
          <View style={styles.dot} />
        </View>

        {/* Button */}
        <TouchableOpacity
          style={styles.button}
          onPress={() => navigation.navigate('OnboardingTwo')}
          activeOpacity={0.8}
        >
          <Text style={styles.buttonText}>Getting Start</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
};

export default OnboardingScreenOne;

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
  centerCard: {
    position: 'absolute',
    top: height * 0.28,
    alignSelf: 'center',
    width: width * 0.65,
    height: width * 0.65,
  },
  leftCard: {
    position: 'absolute',
    top: height * 0.36,
    left: -20,
    width: width * 0.35,
    height: width * 0.35,
    transform: [{ rotate: '-15deg' }],
  },
  rightCard: {
    position: 'absolute',
    top: height * 0.28,
    right: -25,
    width: width * 0.35,
    height: width * 0.35,
    transform: [{ rotate: '15deg' }],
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
    backgroundColor: Colors.gray,
    marginHorizontal: 4,
  },
  activeDot: {
    backgroundColor: Colors.black,
    width: 16,
  },
  button: {
    backgroundColor: Colors.darkGreen,
    width: '85%',
    paddingVertical: 15,
    borderRadius: 30,
    alignItems: 'center',
    elevation: 3,
  },
  buttonText: {
    color: Colors.white,
    fontSize: 16,
    fontWeight: '600',
  },
});