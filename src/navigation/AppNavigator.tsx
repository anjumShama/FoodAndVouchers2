import React from 'react';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import SplashScreen from '../screens/SplashScreen';
import OnboardingScreenOne from '../screens/onboarding/OnboardingScreen';
import OnboardingScreenTwo from '../screens/onboarding/OnboardingScreenTwo';
import OnboardingScreenThree from '../screens/onboarding/OnboardingScreenThree';


export type RootStackParamList = {
  Splash: undefined;
  Onboarding: undefined;
  OnboardingTwo: undefined;
  OnboardingThree: undefined;
  Login: undefined;
};

const Stack = createNativeStackNavigator<RootStackParamList>();

const AppNavigator = () => {
  return (
    <Stack.Navigator screenOptions={{ headerShown: false }}>
      <Stack.Screen name="Splash" component={SplashScreen} />
      <Stack.Screen name="Onboarding" component={OnboardingScreenOne} />
      <Stack.Screen name="OnboardingTwo" component={OnboardingScreenTwo} />
      <Stack.Screen name="OnboardingThree" component={OnboardingScreenThree} />
    </Stack.Navigator>
  );
};

export default AppNavigator;