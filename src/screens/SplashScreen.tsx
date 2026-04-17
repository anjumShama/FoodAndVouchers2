import React, { useEffect } from 'react';
import {
  View,
  Image,
  StyleSheet,
  StatusBar,
  BackHandler,
} from 'react-native';
import Colors from '../constants/Colors';

const SplashScreen = ({ navigation }: any) => {
  useEffect(() => {
    const backHandler = BackHandler.addEventListener(
      'hardwareBackPress',
      () => true // Disable back button on Splash
    );

    const timer = setTimeout(() => {
      navigation.replace('Onboarding');
    }, 2500);

    return () => {
      backHandler.remove();
      clearTimeout(timer);
    };
  }, [navigation]);

  return (
    <View style={styles.container}>
      <StatusBar
        backgroundColor={Colors.primary}
        barStyle="light-content"
      />
      <Image
        source={require('../assets/images/logo.png')}
        style={styles.logo}
        resizeMode="contain"
      />
    </View>
  );
};

export default SplashScreen;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: Colors.primary,
    justifyContent: 'center',
    alignItems: 'center',
  },
  logo: {
    width: 160,
    height: 160,
  },
});